-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic — page /admin : lister les comptes et ouvrir/fermer l'accès
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Aucune clé service_role n'est nécessaire : les fonctions ci-dessous vérifient
-- elles-mêmes que l'appelant a le rôle 'admin'.
-- ════════════════════════════════════════════════════════════════════════════

-- ── Qui est administrateur ? ────────────────────────────────────────────────
create or replace function public.is_admin(uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = uid and p.role = 'admin'
  );
$$;

revoke all on function public.is_admin(uuid) from public;

-- ── Liste des comptes (e-mail inclus, donc security definer) ────────────────
create or replace function public.admin_list_accounts()
returns table (
  user_id uuid,
  email text,
  full_name text,
  role public.role_t,
  school_name text,
  plan text,
  status public.sub_status_t,
  current_period_end date,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_admin(auth.uid()) then
    raise exception 'Accès réservé à l''administration.' using errcode = '42501';
  end if;

  return query
    select u.id,
           u.email::text,
           p.full_name,
           p.role,
           p.school_name,
           s.plan,
           s.status,
           s.current_period_end,
           p.created_at
    from auth.users u
    join public.profiles p on p.id = u.id
    left join public.subscriptions s on s.user_id = u.id
    order by p.created_at desc;
end;
$$;

revoke all on function public.admin_list_accounts() from public;
grant execute on function public.admin_list_accounts() to authenticated;

-- ── Ouvrir ou fermer l'accès d'un compte ────────────────────────────────────
-- p_days : nombre de jours ajoutés à partir d'aujourd'hui (ou de la date déjà
-- en cours si elle est encore dans le futur).
create or replace function public.admin_set_subscription(
  p_user uuid,
  p_status text,
  p_days int default 30
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  nouvelle_date date;
begin
  if not public.is_admin(auth.uid()) then
    raise exception 'Accès réservé à l''administration.' using errcode = '42501';
  end if;

  if p_status not in ('actif', 'inactif', 'expire') then
    raise exception 'Statut inconnu : %', p_status;
  end if;

  -- Crée la ligne si elle manque (compte ancien, ligne supprimée).
  insert into public.subscriptions (user_id, plan, status)
  values (
    p_user,
    coalesce(
      (select case when p.role = 'ecole' then 'ecole' else 'enseignant' end
         from public.profiles p where p.id = p_user),
      'enseignant'
    ),
    'inactif'
  )
  on conflict (user_id) do nothing;

  if p_status = 'actif' then
    select greatest(coalesce(current_period_end, current_date), current_date)
             + coalesce(p_days, 30)
      into nouvelle_date
      from public.subscriptions
     where user_id = p_user;
  end if;

  update public.subscriptions
     set status = p_status::public.sub_status_t,
         current_period_end = case
           when p_status = 'actif' then nouvelle_date
           else current_period_end
         end
   where user_id = p_user;
end;
$$;

revoke all on function public.admin_set_subscription(uuid, text, int) from public;
grant execute on function public.admin_set_subscription(uuid, text, int) to authenticated;
