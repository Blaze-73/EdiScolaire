-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic · retire l'ancienne fiche « La lettre m : les syllabes · Niveau 2 »
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Cette fiche du 15 décembre n'a pas de PDF dans le bucket « ressources » :
-- /admin/documents ne la montrait donc pas, mais la page publique /fiches
-- lisait toutes les lignes de la table et l'affichait encore (15 fiches au
-- Niveau 2 au lieu de 14). Elle est remplacée par « Lettre - Syllabe M »
-- (slug lettre-syllabe-m), envoyée avec son PDF.
--
-- La suppression n'a lieu que si aucun PDF n'existe dans le bucket pour cette
-- fiche : un document envoyé n'est jamais touché.
-- ════════════════════════════════════════════════════════════════════════════

delete from public.documents d
 where d.slug = 'syllable-m-niveau-2'
   and not exists (
     select 1
       from storage.objects o
      where o.bucket_id = 'ressources'
        and o.name = coalesce(d.storage_path, 'fiches/' || d.slug || '.pdf')
   );

-- Contrôle 1 : la fiche ne doit plus figurer (0 ligne).
select count(*) as restantes
  from public.documents
 where slug = 'syllable-m-niveau-2';

-- Contrôle 2 : fiches du préscolaire par niveau (Niveau 2 doit être à 14).
select niveau, count(*) as fiches
  from public.documents
 where kind = 'fiche'
   and cycle = 'prescolaire'
 group by niveau
 order by niveau;
