-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic · fiches des lettres i, u, o, e et des syllabes de la lettre m
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Nettoie les cinq fiches créées le 21 décembre : titre sans « .pdf », domaine
-- « lecture » et résumé rédigé. Les adresses (slug) ne changent pas.
-- ════════════════════════════════════════════════════════════════════════════

update public.documents as d
   set title = v.title,
       domaine = 'lecture',
       summary = v.summary,
       updated_at = now()
  from (values
    (
      'lettre-son-i-niveau-1-pdf',
      'La lettre i : lecture du code · Niveau 1',
      'Une fiche de leçons de 2 pages pour découvrir la lettre et le son i\u00A0: la lettre en majuscule et en minuscule, le repérage dans des mots illustrés, puis la lecture de syllabes et de mots.'
    ),
    (
      'lettre-son-u-niveau-1-pdf',
      'La lettre u : lecture du code · Niveau 1',
      'Une fiche de leçons de 2 pages pour découvrir la lettre et le son u\u00A0: la lettre en majuscule et en minuscule, le repérage dans des mots illustrés, puis la lecture de syllabes et de mots.'
    ),
    (
      'lettre-son-o-niveau-1-pdf',
      'La lettre o : lecture du code · Niveau 1',
      'Une fiche de leçons de 2 pages pour découvrir la lettre et le son o\u00A0: la lettre en majuscule et en minuscule, le repérage dans des mots illustrés, puis la lecture de syllabes et de mots.'
    ),
    (
      'lettre-son-e-niveau-1-pdf',
      'La lettre e : lecture du code · Niveau 1',
      'Une fiche de leçons de 2 pages pour découvrir la lettre et le son e\u00A0: la lettre en majuscule et en minuscule, le repérage dans des mots illustrés, puis la lecture de syllabes et de mots.'
    ),
    (
      'syllable-m-niveau-2',
      'La lettre m : les syllabes · Niveau 2',
      'Une fiche de leçons de 2 pages pour travailler la lettre m et ses syllabes\u00A0: reconnaissance dans des mots illustrés, lecture de syllabes, de mots et de phrases courtes.'
    )
  ) as v(slug, title, summary)
 where d.slug = v.slug;

-- Contrôle : les cinq fiches ont un titre propre, un domaine et un résumé.
select slug, title, domaine, summary
  from public.documents
 where slug in (
   'lettre-son-i-niveau-1-pdf',
   'lettre-son-u-niveau-1-pdf',
   'lettre-son-o-niveau-1-pdf',
   'lettre-son-e-niveau-1-pdf',
   'syllable-m-niveau-2'
 )
 order by slug;
