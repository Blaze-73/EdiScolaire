-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic · titres sans tiret cadratin
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Le catalogue écrit dans le navigateur n'avait plus de tiret cadratin, mais
-- les deux lignes déjà en base en gardaient un. Ce script les aligne.
-- ════════════════════════════════════════════════════════════════════════════

update public.documents
   set title = 'La lettre a : lecture du code · Niveau 1'
 where slug = 'lettre-a-lecture-du-code-niveau-1';

update public.documents
   set summary = 'Une fiche de leçons de 2 pages sur le sujet de production écrite : reconnaître le type de sujet, lire la consigne, puis poser le plan du développement : causes, conséquences, solutions.'
 where slug = 'sujet-plan-developpement-1re-bac';

-- Contrôle : aucune ligne ne doit contenir de tiret cadratin.
select slug, title
  from public.documents
 where title like '%—%' or summary like '%—%';
