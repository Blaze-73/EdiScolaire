-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic — donner le rôle admin à un compte existant
-- Supabase → SQL Editor → changer l'e-mail → Run. Une seule fois.
--
-- Pourquoi : si la ligne de profil manque, un simple UPDATE ne change rien
-- (0 ligne) et le site continue d'afficher « enseignant ». Ce bloc crée la
-- ligne si besoin, puis met role = 'admin'.
-- ════════════════════════════════════════════════════════════════════════════

do $$
declare
  cible text := 'kachkachmouataz@gmail.com';  -- ← votre e-mail
  uid uuid;
begin
  select u.id into uid from auth.users u where lower(u.email) = lower(cible);

  if uid is null then
    raise exception 'Aucun compte avec l''adresse %. Créez-le d''abord sur /inscription, puis relancez ce bloc.', cible;
  end if;

  insert into public.profiles (id, full_name, role)
  select u.id,
         coalesce(nullif(trim(u.raw_user_meta_data ->> 'full_name'), ''),
                  split_part(u.email, '@', 1)),
         'admin'::public.role_t
    from auth.users u
   where u.id = uid
  on conflict (id) do update set role = 'admin'::public.role_t;

  -- La ligne d'abonnement évite une page /admin vide de données.
  insert into public.subscriptions (user_id, plan, status)
  values (uid, 'enseignant', 'inactif')
  on conflict (user_id) do nothing;

  raise notice 'Rôle admin posé pour % (id %).', cible, uid;
end $$;

-- Contrôle : doit afficher une ligne avec role = admin.
select u.email, p.role, p.full_name
  from public.profiles p
  join auth.users u on u.id = p.id
 where lower(u.email) = 'kachkachmouataz@gmail.com';
