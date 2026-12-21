import { getResource } from "@/lib/catalogue";
import { getAccount, type Account } from "@/lib/supabase/session";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type Guard =
  | { ok: true; account: Account }
  | { ok: false; reason: "unconfigured" | "signin" | "inactive" };

/**
 * Contrôle d'accès serveur. C'est le seul juge : un utilisateur inactif qui
 * appelle /api/telecharger directement reçoit le même refus que dans l'UI.
 */
export async function requireSubscriber(): Promise<Guard> {
  if (!isSupabaseConfigured) return { ok: false, reason: "unconfigured" };

  const account = await getAccount();
  if (!account) return { ok: false, reason: "signin" };
  if (!account.active) return { ok: false, reason: "inactive" };

  return { ok: true, account };
}

/**
 * Vérifie qu'une ressource existe. Le fichier complet demande toujours un
 * abonnement actif, y compris pour une fiche dont la première page est ouverte
 * en aperçu sur le site public.
 */
export async function requireResource(slug: string) {
  const resource = await getResource(slug);
  if (!resource) {
    return { ok: false as const, reason: "unknown" as const };
  }

  const guard = await requireSubscriber();
  if (!guard.ok) return guard;

  return { ok: true as const, resource, account: guard.account };
}
