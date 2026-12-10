-- ════════════════════════════════════════════════════════════════════════════
-- Ecolic — l'échéance n'enlève plus l'accès
-- Supabase → SQL Editor → coller → Run. Une seule fois.
--
-- Avant : l'accès tombait tout seul le jour après `current_period_end`.
-- Après : seul le statut compte. Une date dépassée s'affiche dans le tableau de
-- bord de l'abonné ; c'est vous qui fermez l'accès en passant le statut à
-- 'inactif' ou 'expire'.
-- ════════════════════════════════════════════════════════════════════════════

create or replace function public.is_active_subscriber(uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.subscriptions s
    where s.user_id = uid
      and s.status = 'actif'
  );
$$;

revoke all on function public.is_active_subscriber(uuid) from public;
grant execute on function public.is_active_subscriber(uuid) to authenticated;
