-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic · niveaux du préscolaire alignés sur Niveau 1, 2 et 3
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Les anciennes lignes saisies avec « Petite section », « Moyenne section » ou
-- « Grande section » ne correspondaient plus aux filtres du site. Ce script
-- les renomme sans toucher au reste.
-- ════════════════════════════════════════════════════════════════════════════

update public.documents
   set niveau = case lower(trim(niveau))
     when 'petite section' then 'Niveau 1'
     when 'moyenne section' then 'Niveau 2'
     when 'grande section' then 'Niveau 3'
   end,
   updated_at = now()
 where cycle = 'prescolaire'
   and lower(trim(niveau)) in ('petite section', 'moyenne section', 'grande section');

-- Contrôle : plus aucune ligne du préscolaire avec un ancien libellé.
select slug, niveau
  from public.documents
 where cycle = 'prescolaire';
