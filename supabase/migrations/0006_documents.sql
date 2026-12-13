-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic · les documents du catalogue vivent en base (page /admin/documents)
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Cette migration crée la table `documents`, ouvre la lecture à tous (titre,
-- résumé, couverture : ce sont les pages publiques) et réserve l'écriture aux
-- administrateurs. Seuls les documents dont le PDF existe sont recopiés : les
-- autres s'ajoutent depuis /admin/documents.
--
-- Dépend de 0003_admin.sql (fonction public.is_admin).
-- ════════════════════════════════════════════════════════════════════════════

create table if not exists public.documents (
  slug text primary key,
  title text not null,
  kind text not null check (kind in ('livret', 'fiche', 'cours', 'formation')),
  cycle text not null check (cycle in ('prescolaire', 'primaire', 'college', 'lycee')),
  domaine text check (domaine in ('lecture', 'ecriture', 'langue', 'oral', 'litterature')),
  niveau text not null,
  summary text not null default '',
  pages integer not null default 0 check (pages >= 0),
  price integer check (price >= 0),
  free boolean not null default false,
  visibility text check (visibility in ('public', 'abonnes')),
  storage_path text,
  image text,
  featured boolean not null default false,
  tone text not null default 'paper' check (tone in ('paper', 'sage', 'saffron', 'clay', 'ink')),
  published_at date not null default current_date,
  objectifs text[],
  sommaire text[],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists documents_kind_idx on public.documents (kind, published_at desc);

comment on table public.documents is
  'Catalogue des documents : une ligne par support, le PDF vit dans le bucket ressources.';

-- ── Accès ───────────────────────────────────────────────────────────────────
alter table public.documents enable row level security;

-- Lecture : les pages du site affichent les titres à tous les visiteurs.
drop policy if exists "documents_lecture" on public.documents;
create policy "documents_lecture" on public.documents
  for select using (true);

-- Écriture : administrateurs seulement (fonction de 0003_admin.sql).
drop policy if exists "documents_admin_insert" on public.documents;
create policy "documents_admin_insert" on public.documents
  for insert with check (public.is_admin(auth.uid()));

drop policy if exists "documents_admin_update" on public.documents;
create policy "documents_admin_update" on public.documents
  for update using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

drop policy if exists "documents_admin_delete" on public.documents;
create policy "documents_admin_delete" on public.documents
  for delete using (public.is_admin(auth.uid()));

-- ── Les deux documents déjà envoyés ─────────────────────────────────────────
-- Aucune couverture d'image : le site dessine la couverture à partir du titre.
insert into public.documents (
  slug, title, kind, cycle, domaine, niveau, summary, pages, price, free,
  visibility, storage_path, image, featured, tone, published_at, objectifs, sommaire
) values
  ('sujet-plan-developpement-1re-bac', 'Sujet et plan du développement · 1re Bac', 'fiche', 'lycee', 'ecriture', '1re année Bac', 'Une fiche de leçons de 2 pages sur le sujet de production écrite : reconnaître le type de sujet, lire la consigne, puis poser le plan du développement : causes, conséquences, solutions.', 2, null, false, null, null, null, false, 'paper', '2026-12-12', null, null),
  ('lettre-a-lecture-du-code-niveau-1', 'La lettre a : lecture du code · Niveau 1', 'fiche', 'primaire', 'lecture', '1re année primaire', 'Une fiche de leçons de 2 pages pour découvrir la lettre et le son a : la lettre en majuscule et en minuscule, le repérage dans des mots illustrés, puis la lecture de syllabes et de mots.', 2, null, false, null, null, null, false, 'clay', '2026-12-12', null, null)
on conflict (slug) do update set tone = excluded.tone;

-- Contrôle : doit renvoyer 2.
select count(*) as documents from public.documents;
