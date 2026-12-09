-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic — espace membre : comptes, abonnements, accès aux PDF
-- À exécuter une seule fois : Supabase → SQL Editor → coller → Run.
-- ════════════════════════════════════════════════════════════════════════════

create extension if not exists pgcrypto;

do $$ begin
  create type public.role_t as enum ('enseignant', 'ecole', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.sub_status_t as enum ('actif', 'inactif', 'expire');
exception when duplicate_object then null; end $$;

-- ── Tables ──────────────────────────────────────────────────────────────────

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  role public.role_t not null default 'enseignant',
  school_name text,
  school_id uuid references public.schools (id) on delete set null,
  phone text,
  created_at timestamptz not null default now(),
  constraint ecole_avec_etablissement check (role <> 'ecole' or school_name is not null)
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles (id) on delete cascade,
  plan text not null default 'enseignant' check (plan in ('enseignant', 'ecole')),
  status public.sub_status_t not null default 'inactif',
  current_period_end date,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.downloads_log (
  id bigint generated always as identity primary key,
  user_id uuid references public.profiles (id) on delete set null,
  resource_slug text not null,
  created_at timestamptz not null default now()
);

create index if not exists downloads_log_user_idx
  on public.downloads_log (user_id, created_at desc);

-- ── Profil + abonnement à l'inscription ─────────────────────────────────────

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  declared_role public.role_t;
  declared_school text;
begin
  -- Seuls « enseignant » et « ecole » peuvent être choisis à l'inscription.
  declared_role := case new.raw_user_meta_data ->> 'role'
    when 'ecole' then 'ecole'::public.role_t
    else 'enseignant'::public.role_t
  end;

  declared_school := nullif(trim(new.raw_user_meta_data ->> 'school_name'), '');

  if declared_role = 'ecole' and declared_school is null then
    declared_school := 'Établissement à préciser';
  end if;

  insert into public.profiles (id, full_name, role, school_name, phone)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    declared_role,
    declared_school,
    nullif(trim(new.raw_user_meta_data ->> 'phone'), '')
  )
  on conflict (id) do nothing;

  insert into public.subscriptions (user_id, plan, status)
  values (new.id, case when declared_role = 'ecole' then 'ecole' else 'enseignant' end, 'inactif')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.touch_subscriptions()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists subscriptions_touch on public.subscriptions;
create trigger subscriptions_touch
  before update on public.subscriptions
  for each row execute function public.touch_subscriptions();

-- ── Vérification d'accès (utilisée par le serveur et par Storage) ───────────

create or replace function public.is_active_subscriber(uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.subscriptions s
    where s.user_id = uid
      and s.status = 'actif'
      and (s.current_period_end is null or s.current_period_end >= current_date)
  );
$$;

revoke all on function public.is_active_subscriber(uuid) from public;
grant execute on function public.is_active_subscriber(uuid) to authenticated;

-- ── RLS : chacun lit ses lignes, seul le service_role écrit les droits ─────

alter table public.schools enable row level security;
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.downloads_log enable row level security;

-- profiles
drop policy if exists "profil lisible par son titulaire" on public.profiles;
create policy "profil lisible par son titulaire"
  on public.profiles for select to authenticated
  using (id = auth.uid());

drop policy if exists "profil modifiable par son titulaire" on public.profiles;
create policy "profil modifiable par son titulaire"
  on public.profiles for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

revoke insert, update, delete on public.profiles from authenticated;
grant select on public.profiles to authenticated;
-- Seules ces colonnes sont modifiables : ni le rôle ni le rattachement.
grant update (full_name, phone, school_name) on public.profiles to authenticated;

-- subscriptions : lecture seule côté client. Aucune policy d'écriture :
-- l'activation se fait dans le tableau de bord Supabase (service_role).
drop policy if exists "abonnement lisible par son titulaire" on public.subscriptions;
create policy "abonnement lisible par son titulaire"
  on public.subscriptions for select to authenticated
  using (user_id = auth.uid());

revoke insert, update, delete on public.subscriptions from authenticated;
grant select on public.subscriptions to authenticated;

-- downloads_log : on écrit ses propres lignes, on relit son historique.
drop policy if exists "telechargement enregistre par son auteur" on public.downloads_log;
create policy "telechargement enregistre par son auteur"
  on public.downloads_log for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists "historique lisible par son auteur" on public.downloads_log;
create policy "historique lisible par son auteur"
  on public.downloads_log for select to authenticated
  using (user_id = auth.uid());

revoke update, delete on public.downloads_log from authenticated;
grant select, insert on public.downloads_log to authenticated;

-- ── Bucket privé ────────────────────────────────────────────────────────────

insert into storage.buckets (id, name, public)
values ('ressources', 'ressources', false)
on conflict (id) do update set public = false;

drop policy if exists "pdf ouverts aux abonnes" on storage.objects;
create policy "pdf ouverts aux abonnes"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'ressources'
    and (
      public.is_active_subscriber(auth.uid())
      or exists (
        select 1 from public.profiles p
        where p.id = auth.uid() and p.role = 'admin'
      )
    )
  );

-- Aucune policy d'écriture sur storage.objects : les fichiers sont déposés
-- depuis le tableau de bord Supabase (service_role), jamais depuis le site.
