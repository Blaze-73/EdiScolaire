-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic — les documents du catalogue vivent en base (page /admin/documents)
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Cette migration crée la table `documents`, ouvre la lecture à tous (titre,
-- résumé, couverture : ce sont les pages publiques) et réserve l'écriture aux
-- administrateurs. Les 28 documents déjà écrits dans le code sont
-- recopiés ici : rien ne disparaît du site.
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

-- ── Documents déjà présents dans le code ────────────────────────────────────
insert into public.documents (
  slug, title, kind, cycle, domaine, niveau, summary, pages, price, free,
  visibility, storage_path, image, featured, tone, published_at, objectifs, sommaire
) values
  ('lecture-comprehension-ce1', 'Lecture et compréhension · CE1', 'livret', 'primaire', 'lecture', 'CE1', 'Un livret progressif de 48 pages pour installer la fluidité de lecture et vérifier la compréhension, séance après séance.', 48, 30, false, null, null, '/images/covers/lecture-comprehension-ce1.png', true, 'clay', '2026-09-12', array['Lire à voix haute avec une prosodie correcte', 'Repérer les informations explicites d’un texte court', 'Justifier une réponse en s’appuyant sur le texte']::text[], array['Évaluation diagnostique', '8 séances de fluence (30 à 60 mots/minute)', 'Textes narratifs et documentaires', 'Grilles d’observation pour l’enseignant', 'Corrigés détachables']::text[]),
  ('fluence-ce2', 'Fluence et lecture à voix haute · CE2', 'livret', 'primaire', 'lecture', 'CE2', 'Des textes calibrés et des grilles de chronométrage pour faire progresser la vitesse de lecture sans perdre le sens.', 40, 30, false, null, null, '/images/covers/fluence-ce2.png', true, 'sage', '2026-09-18', array['Atteindre 90 mots par minute en fin d’année', 'Respecter la ponctuation et les groupes de souffle', 'Comprendre un texte lu à voix haute']::text[], null),
  ('conjugaison-temps-simples-cm1', 'Conjugaison et temps simples · CM1', 'livret', 'primaire', 'langue', 'CM1', 'Un parcours en 6 séquences pour stabiliser le présent, l’imparfait et le futur, avec des exercices de transfert en production d’écrit.', 44, 30, false, null, null, '/images/covers/conjugaison-temps-simples-cm1.png', false, 'saffron', '2026-09-25', null, null),
  ('orthographe-accords-cm2', 'Orthographe : les accords · CM2', 'livret', 'primaire', 'langue', 'CM2', 'Accord du verbe, du nom, de l’adjectif : un livret de remédiation construit autour des erreurs les plus fréquentes.', 46, 30, false, null, null, '/images/covers/orthographe-accords-cm2.png', false, 'ink', '2026-10-01', null, null),
  ('redaction-recit-6e', 'Rédaction : écrire un récit · 6e', 'livret', 'college', 'ecriture', '6e', 'De l’idée au texte final : plans guidés, banques de mots, grilles de relecture et exemples annotés pour débloquer l’écriture.', 52, 35, false, null, null, '/images/covers/redaction-recit-6e.png', true, 'clay', '2026-10-06', array['Structurer un récit en respectant le schéma narratif', 'Employer les temps du récit à bon escient', 'Relire et améliorer son texte avec une grille']::text[], null),
  ('grammaire-phrase-5e', 'Grammaire de la phrase · 5e', 'livret', 'college', 'langue', '5e année collège', 'Phrase simple, phrase complexe, fonctions : des tableaux clairs, des exercices gradués et des corrigés commentés.', 48, 35, false, null, null, '/images/covers/grammaire-phrase-5e.png', false, 'sage', '2026-10-09', null, null),
  ('expression-ecrite-3e', 'Expression écrite · 3e collège', 'livret', 'college', 'ecriture', '3e année collège', 'Préparer l’épreuve de production écrite : construire un plan, enrichir le lexique, réviser sa copie avec une grille critériée.', 56, 40, false, null, null, '/images/covers/expression-ecrite-3e.png', false, 'clay', '2026-10-14', null, null),
  ('analyse-de-texte-tronc-commun', 'Analyse de texte · Tronc commun', 'livret', 'lycee', 'litterature', 'Tronc commun', 'Méthode complète du commentaire : lecture analytique, repérage des procédés, rédaction du développement en trois temps.', 64, 45, false, null, null, '/images/covers/analyse-de-texte-tronc-commun.png', true, 'ink', '2026-10-18', array['Construire une problématique pertinente', 'Identifier et nommer les procédés littéraires', 'Organiser un commentaire en deux ou trois axes']::text[], array['Ce que l’examinateur attend', 'Grille d’analyse réutilisable', '6 textes analysés pas à pas', 'Sujets d’entraînement corrigés']::text[]),
  ('dissertation-commentaire-1re-bac', 'Dissertation et commentaire · 1re Bac', 'livret', 'lycee', 'ecriture', '1re année Bac', 'Les deux épreuves d’écriture traitées en parallèle : méthode, sujets guidés et copies annotées.', 72, 45, false, null, null, '/images/covers/dissertation-commentaire-1re-bac.png', false, 'sage', '2026-10-22', null, null),
  ('pre-lecture-graphisme-gs', 'Pré-lecture et graphisme · Grande section', 'livret', 'prescolaire', 'lecture', 'Grande section', 'Un cahier de 36 planches pour travailler le geste, le sens du tracé et la conscience phonologique avant l’entrée au primaire.', 36, 25, false, null, null, '/images/covers/pre-lecture-graphisme-gs.png', false, 'saffron', '2026-09-05', null, null),
  ('entrainement-la-phrase-cp', 'Entraînement : la phrase · CP', 'cours', 'primaire', 'langue', 'CP', 'Un document d’exploitation en 4 séries d’exercices : de la suite de mots à la phrase qui a un sens, avec le matériel à photocopier et les corrigés.', 16, null, false, null, null, '/images/covers/entrainement-la-phrase-cp.png', true, 'sage', '2026-10-02', array['Distinguer une phrase d’une suite de mots', 'Repérer la majuscule et le point', 'Produire une phrase oralement puis par écrit']::text[], array['Série 1 — Observer et trier', 'Série 2 — La phrase a un sens', 'Série 3 — Majuscule et point', 'Série 4 — Évaluation et remédiation']::text[]),
  ('projet-ecriture-recit-6e', 'Projet d’écriture : mon récit · 6e', 'cours', 'college', 'ecriture', '6e', 'Un projet d’écriture mené sur trois semaines : entrer dans le récit par la lecture, puis produire un épisode complet, du plan à la relecture.', 18, null, false, null, null, '/images/covers/projet-ecriture-recit-6e.png', false, 'clay', '2026-10-11', null, null),
  ('atelier-figures-de-style-4e', 'Atelier d’écriture : les figures de style · 4e', 'cours', 'college', 'litterature', '4e année collège', 'Des supports d’entraînement pour reconnaître, nommer et réutiliser les figures : extraits à annoter, consignes d’écriture, grille de relecture.', 16, null, false, null, null, '/images/covers/atelier-figures-de-style-4e.png', false, 'saffron', '2026-10-16', null, null),
  ('projet-debat-argumente-tronc-commun', 'Projet : le débat argumenté · Tronc commun', 'cours', 'lycee', 'ecriture', 'Tronc commun', 'Thèse, arguments, exemples : un projet complet pour construire un raisonnement écrit et le défendre à l’oral, à partir de textes courts et de sujets d’actualité.', 22, null, false, null, null, '/images/covers/projet-debat-argumente-tronc-commun.png', false, 'ink', '2026-10-24', null, null),
  ('atelier-oral-prendre-la-parole-cm1', 'Atelier oral : prendre la parole · CM1', 'cours', 'primaire', 'oral', 'CM1', 'Des rituels courts et des situations d’entraînement pour oser parler devant le groupe, écouter, reformuler et défendre une idée.', 14, null, false, null, null, '/images/covers/atelier-oral-prendre-la-parole-cm1.png', false, 'paper', '2026-09-29', null, null),
  ('projet-langage-emotions-maternelle', 'Projet langage : les émotions · Maternelle', 'cours', 'prescolaire', 'oral', 'Moyenne et grande section', 'Des albums supports, des jeux de rôle et des traces collectives pour nommer ce que l’on ressent et apprendre à le dire.', 12, null, false, null, null, '/images/covers/projet-langage-emotions-maternelle.png', false, 'paper', '2026-09-15', null, null),
  ('confusions-bdpq', 'Confusions b / d / p / q', 'fiche', 'primaire', 'lecture', 'CP – CE1', 'Une fiche de 4 pages pour lever les confusions de lettres miroir, avec un jeu de cartes à découper.', 4, null, true, null, null, '/images/covers/confusions-bdpq.png', true, 'clay', '2026-09-20', null, null),
  ('schema-narratif-fiche', 'Le schéma narratif — fiche méthode', 'fiche', 'college', 'litterature', '6e – 5e', 'Une fiche méthode recto-verso : les cinq étapes du récit, un texte modèle annoté et une grille de relecture.', 2, null, true, null, null, '/images/covers/schema-narratif-fiche.png', false, 'paper', '2026-09-28', null, null),
  ('methode-dissertation', 'Méthode de la dissertation', 'fiche', 'lycee', 'ecriture', '1re – 2e Bac', 'De l’analyse du sujet à la conclusion : la fiche que les élèves gardent jusqu’à l’examen.', 4, null, true, null, null, '/images/covers/methode-dissertation.png', true, 'ink', '2026-10-16', null, null),
  ('accords-participe-passe', 'Les accords du participe passé', 'fiche', 'primaire', 'langue', 'CM2 – 6e', 'Les trois cas à connaître, avec les questions à se poser et quinze phrases d’entraînement corrigées.', 2, null, true, null, null, '/images/covers/accords-participe-passe.png', false, 'paper', '2026-10-04', null, null),
  ('poster-classes-grammaticales', 'Poster : les classes grammaticales', 'fiche', 'college', 'langue', 'Cycle 3 – collège', 'Un poster A2 à imprimer pour la classe : nature et fonction, avec un code couleur unique du primaire au collège.', 2, null, true, null, null, '/images/covers/poster-classes-grammaticales.png', false, 'saffron', '2026-10-07', null, null),
  ('cartes-vocabulaire-classe', 'Cartes : le vocabulaire de la classe', 'fiche', 'prescolaire', 'oral', 'MS – GS', '24 cartes illustrées à découper pour installer le lexique de la classe en atelier langage.', 6, null, true, null, null, '/images/covers/cartes-vocabulaire-classe.png', false, 'sage', '2026-09-17', null, null),
  ('sujet-plan-developpement-1re-bac', 'Sujet et plan du développement · 1re Bac', 'fiche', 'lycee', 'ecriture', '1re année Bac', 'Une fiche de leçons de 2 pages sur le sujet de production écrite : reconnaître le type de sujet, lire la consigne, puis poser le plan du développement — causes, conséquences, solutions.', 2, null, false, null, null, '/images/covers/sujet-plan-developpement-1re-bac.png', false, 'ink', '2026-12-12', null, null),
  ('lettre-a-lecture-du-code-niveau-1', 'La lettre a — lecture du code · Niveau 1', 'fiche', 'primaire', 'lecture', '1re année primaire', 'Une fiche de leçons de 2 pages pour découvrir la lettre et le son a : la lettre en majuscule et en minuscule, le repérage dans des mots illustrés, puis la lecture de syllabes et de mots.', 2, null, false, null, null, '/images/covers/lettre-a-lecture-du-code-niveau-1.png', false, 'saffron', '2026-12-12', null, null),
  ('parcours-accompagner-l-enfant', 'Parcours 1 — Accompagner l’enfant', 'formation', 'prescolaire', null, 'Préscolaire · 9 modules', 'Neuf modules pour comprendre l’enfant, ses besoins et ses moteurs, et ajuster sa posture d’éducatrice au quotidien.', 32, null, false, null, null, '/images/covers/parcours-accompagner-l-enfant.png', true, 'ink', '2026-10-20', array['Identifier les besoins et les profils des enfants accueillis', 'Comprendre les trois moteurs de l’enfant et les activités associées', 'Ajuster ses comportements professionnels en situation']::text[], array['Environnement enfant', 'Besoins enfant', 'Rôles de l’adulte : parents, éducatrice', 'Profils enfant', 'Les 3 moteurs enfant', 'Activités // moteurs enfant', 'Animation activités', 'Bons comportements éducatrice', 'Comportements à éviter']::text[]),
  ('parcours-animer-la-lecon', 'Parcours 2 — Animer la leçon', 'formation', 'primaire', null, 'Tous niveaux · 5 modules', 'Cinq modules pour structurer une leçon, animer une activité et vérifier que l’apprentissage a réellement eu lieu.', 20, null, false, null, null, '/images/covers/parcours-animer-la-lecon.png', false, 'sage', '2026-10-26', array['Construire une leçon en trois étapes', 'Choisir des tâches en fonction de leur valeur pédagogique', 'Distinguer acquisition d’un savoir et d’une compétence']::text[], array['Les 3 étapes leçon', 'Techniques animation activité', 'Les tâches : leurs valeurs', 'Types de tâches : leurs valeurs', 'Acquisition savoir / compétence']::text[]),
  ('differenciation-pedagogique', 'Différenciation pédagogique en classe hétérogène', 'formation', 'primaire', null, 'Tous niveaux', 'Trois ateliers pour concevoir des tâches à plusieurs niveaux sans multiplier votre travail de préparation.', 24, null, false, null, null, '/images/covers/differenciation-pedagogique.png', false, 'clay', '2026-11-02', null, null),
  ('evaluation-formative', 'Évaluation formative : construire des critères', 'formation', 'college', null, 'Tous niveaux', 'Passer de la note à la régulation : des grilles critériées prêtes à adapter à vos séquences.', 20, null, false, null, null, '/images/covers/evaluation-formative.png', false, 'saffron', '2026-11-06', null, null)
on conflict (slug) do nothing;

-- Contrôle : doit renvoyer 28.
select count(*) as documents from public.documents;
