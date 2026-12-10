"use server";

import { revalidatePath } from "next/cache";
import { getServerSupabase } from "@/lib/supabase/server";
import { getAccount } from "@/lib/supabase/session";

/**
 * Le contrôle réel est dans la fonction SQL : elle refuse tout appelant qui
 * n'a pas le rôle 'admin'. On vérifie ici aussi pour éviter un aller-retour.
 */
export async function setSubscription(formData: FormData) {
  const account = await getAccount();
  if (account?.profile.role !== "admin") return;

  const userId = String(formData.get("user_id") ?? "");
  const status = String(formData.get("status") ?? "");
  const days = Number(formData.get("days") ?? 30);
  if (!userId) return;

  const supabase = await getServerSupabase();
  if (!supabase) return;

  const { error } = await supabase.rpc("admin_set_subscription", {
    p_user: userId,
    p_status: status,
    p_days: Number.isFinite(days) && days > 0 ? days : 30,
  });
  if (error) console.error("admin_set_subscription:", error.message);

  revalidatePath("/admin");
}
