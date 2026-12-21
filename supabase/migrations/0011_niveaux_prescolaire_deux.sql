-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic · le préscolaire n’a que deux niveaux : Niveau 1 et Niveau 2
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Les lignes encore saisies avec « Niveau 3 » ou un ancien libellé sont
-- ramenées sur les deux niveaux officiels.
-- ════════════════════════════════════════════════════════════════════════════

update public.documents
   set niveau = case lower(trim(niveau))
     when 'petite section' then 'Niveau 1'
     when 'moyenne section' then 'Niveau 2'
     when 'grande section' then 'Niveau 2'
     when 'niveau 3' then 'Niveau 2'
   end,
   updated_at = now()
 where cycle = 'prescolaire'
   and lower(trim(niveau)) in ('petite section', 'moyenne section', 'grande section', 'niveau 3');

-- Contrôle : uniquement Niveau 1 et Niveau 2.
select slug, niveau
  from public.documents
 where cycle = 'prescolaire';
