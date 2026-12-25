-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic · droits d'exécution de public.is_admin pour les policies RLS
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Pourquoi : 0003_admin.sql crée cette fonction puis retire le droit PUBLIC.
-- Or les policies de 0005 (stockage), 0006 (documents) et 0009 (couvertures)
-- l'appellent avec la session du visiteur : sans ce grant, chaque écriture
-- faite depuis /admin par un administrateur échoue sur
-- « permission denied for function is_admin ».
--
-- La fonction ne renvoie qu'un booléen (cet identifiant est-il admin ?) : la
-- donner à anon et authenticated ne révèle rien d'autre et permet aux
-- policies de refuser proprement les autres comptes.
-- ════════════════════════════════════════════════════════════════════════════

grant execute on function public.is_admin(uuid) to anon, authenticated;

-- Contrôle : les deux rôles doivent apparaître.
select grantee, privilege_type
  from information_schema.routine_privileges
 where routine_schema = 'public'
   and routine_name = 'is_admin'
 order by grantee;
