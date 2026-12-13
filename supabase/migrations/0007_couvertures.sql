-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic · nouvelles couvertures des deux documents déjà en base
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Les couvertures vertes et jaunes sont remplacées : le sujet de 1re Bac passe
-- en papier (crème) et la lettre a en terre cuite. Aucune autre donnée ne bouge.
-- ════════════════════════════════════════════════════════════════════════════

update public.documents
set tone = 'paper', updated_at = now()
where slug = 'sujet-plan-developpement-1re-bac';

update public.documents
set tone = 'clay', updated_at = now()
where slug = 'lettre-a-lecture-du-code-niveau-1';

-- Contrôle : paper et clay.
select slug, tone from public.documents order by slug;
