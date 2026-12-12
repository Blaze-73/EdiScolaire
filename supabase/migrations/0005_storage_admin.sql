-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic — dépôt des PDF depuis /admin/documents
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Le site n'utilise que la clé publique : ce sont ces policies qui autorisent
-- un compte « admin » à envoyer, remplacer ou supprimer un PDF dans le bucket
-- privé « ressources ». Un abonné garde la lecture seule.
-- ════════════════════════════════════════════════════════════════════════════

-- Envoi d'un nouveau fichier (et remplacement, avec upsert).
drop policy if exists "depot des pdf par l'administration" on storage.objects;
create policy "depot des pdf par l'administration"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'ressources'
    and public.is_admin(auth.uid())
  );

-- Remplacement d'un fichier existant (l'upload en mode upsert passe par ici).
drop policy if exists "remplacement des pdf par l'administration" on storage.objects;
create policy "remplacement des pdf par l'administration"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'ressources'
    and public.is_admin(auth.uid())
  )
  with check (
    bucket_id = 'ressources'
    and public.is_admin(auth.uid())
  );

-- Suppression d'un fichier.
drop policy if exists "suppression des pdf par l'administration" on storage.objects;
create policy "suppression des pdf par l'administration"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'ressources'
    and public.is_admin(auth.uid())
  );

-- Contrôle : la liste doit montrer quatre policies « ressources ».
select policyname, cmd
  from pg_policies
 where schemaname = 'storage'
   and tablename = 'objects'
   and policyname like '%pdf%'
 order by policyname;
