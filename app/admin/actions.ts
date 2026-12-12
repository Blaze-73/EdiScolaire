"use server";

import { revalidatePath } from "next/cache";
import type { SubscriptionState } from "@/components/admin/subscription-controls";
import { getServerSupabase } from "@/lib/supabase/server";
import { getAccount } from "@/lib/supabase/session";

/**
 * Ouvre ou ferme l'accès d'un compte. Le contrôle réel est dans la fonction
 * SQL `admin_set_subscription` ; on vérifie aussi ici pour éviter un appel
 * inutile.
 *
 * La fonction renvoie toujours un message : l'administrateur voit ce qui s'est
 * passé, au lieu d'un clic sans effet.
 */
export async function setSubscription(
  _state: SubscriptionState,
  formData: FormData,
): Promise<SubscriptionState> {
  const account = await getAccount();
  if (account?.profile.role !== "admin") {
    return { ok: false, message: "Action réservée à l’administration." };
  }

  const userId = String(formData.get("user_id") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim();
  const days = Number(formData.get("days") ?? 30);

  if (!userId) return { ok: false, message: "Compte inconnu." };
  if (status !== "actif" && status !== "inactif") {
    return { ok: false, message: "Statut inconnu." };
  }

  const supabase = await getServerSupabase();
  if (!supabase) return { ok: false, message: "Espace membre non configuré." };

  const { error } = await supabase.rpc("admin_set_subscription", {
    p_user: userId,
    p_status: status,
    p_days: Number.isFinite(days) && days > 0 ? days : 30,
  });

  if (error) {
    console.error("admin_set_subscription:", error.message);
    return { ok: false, message: `Changement impossible : ${error.message}` };
  }

  revalidatePath("/admin");
  return {
    ok: true,
    message:
      status === "actif"
        ? "Accès ouvert pour 30 jours."
        : "Accès fermé. La bibliothèque est bloquée pour ce compte.",
  };
}
