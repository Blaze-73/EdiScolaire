-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic · bucket public « couvertures » pour les images tirées des PDF
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Chaque document peut avoir une couverture JPEG (`<slug>.jpg`), dessinée
-- depuis la page choisie dans son PDF. Le bucket est public en lecture pour
-- que les pages du site affichent l'image sans session. Seuls les
-- administrateurs peuvent envoyer, remplacer ou supprimer un fichier.
-- Dépend de 0003_admin.sql (fonction public.is_admin).
-- ════════════════════════════════════════════════════════════════════════════

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('couvertures', 'couvertures', true, 5242880, array['image/jpeg'])
on conflict (id) do update
  set public = true,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "lecture des couvertures" on storage.objects;
create policy "lecture des couvertures"
  on storage.objects for select to public
  using (bucket_id = 'couvertures');

drop policy if exists "depot des couvertures par l'administration" on storage.objects;
create policy "depot des couvertures par l'administration"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'couvertures'
    and public.is_admin(auth.uid())
  );

drop policy if exists "remplacement des couvertures par l'administration" on storage.objects;
create policy "remplacement des couvertures par l'administration"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'couvertures'
    and public.is_admin(auth.uid())
  )
  with check (
    bucket_id = 'couvertures'
    and public.is_admin(auth.uid())
  );

drop policy if exists "suppression des couvertures par l'administration" on storage.objects;
create policy "suppression des couvertures par l'administration"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'couvertures'
    and public.is_admin(auth.uid())
  );

-- Contrôle : le bucket doit apparaître avec public = true.
select id, public, file_size_limit
  from storage.buckets
 where id = 'couvertures';
