import { cache } from "react";
import type { User } from "@supabase/supabase-js";
import { getServerSupabase } from "./server";

export type Role = "enseignant" | "ecole" | "admin";
export type SubscriptionStatus = "actif" | "inactif" | "expire";

export type Profile = {
  id: string;
  full_name: string;
  role: Role;
  school_name: string | null;
  phone: string | null;
};

export type Subscription = {
  plan: string;
  status: SubscriptionStatus;
  current_period_end: string | null;
  note: string | null;
};

export type Account = {
  user: User;
  profile: Profile;
  subscription: Subscription | null;
  /** Vrai dès que le statut est actif. L'échéance ne ferme pas l'accès. */
  active: boolean;
  /** Vrai quand l'échéance est passée : à renouveler, accès maintenu. */
  renewalDue: boolean;
};

/**
 * Décision d'accès : le statut seul compte. Une échéance passée n'enlève pas
 * l'accès : c'est un signal de renouvellement affiché dans le tableau de bord.
 */
export function isSubscriptionActive(
  subscription: Pick<Subscription, "status"> | null,
): boolean {
  return subscription?.status === "actif";
}

/** L'échéance est une date : on compare au jour courant, pas à l'heure. */
export function isRenewalDue(
  subscription: Pick<Subscription, "status" | "current_period_end"> | null,
): boolean {
  if (!subscription || subscription.status !== "actif") return false;
  if (!subscription.current_period_end) return false;
  const today = new Date().toISOString().slice(0, 10);
  return subscription.current_period_end < today;
}

/**
 * Une seule requête par rendu, partagée entre le layout et la page.
 */
export const getAccount = cache(async (): Promise<Account | null> => {
  const supabase = await getServerSupabase();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const [{ data: profileRow }, { data: subscriptionRow }] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, full_name, role, school_name, phone")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("subscriptions")
      .select("plan, status, current_period_end, note")
      .eq("user_id", user.id)
      .maybeSingle(),
  ]);

  const profile = (profileRow as Profile | null) ?? null;
  const subscription = (subscriptionRow as Subscription | null) ?? null;

  const fallback: Profile = {
    id: user.id,
    full_name: (user.user_metadata?.full_name as string | undefined) ?? user.email ?? "",
    role: "enseignant",
    school_name: null,
    phone: null,
  };

  const resolved = profile ?? fallback;
  // Un administrateur gère les comptes : il n'a pas d'abonnement à payer et
  // garde l'accès à la bibliothèque (la policy Storage le permet aussi).
  const isAdmin = resolved.role === "admin";

  return {
    user,
    profile: resolved,
    subscription: subscription ?? null,
    active: isAdmin || isSubscriptionActive(subscription ?? null),
    renewalDue: isAdmin ? false : isRenewalDue(subscription ?? null),
  };
});

/**
 * N'accepte qu'un chemin interne : pas de redirection ouverte via `?suite=`.
 */
export function safeNext(value: string | null | undefined, fallback = "/espace"): string {
  if (!value) return fallback;
  // Un seul slash au début : « //hôte » et « /\hôte » sortiraient du site.
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }
  try {
    const url = new URL(value, "https://ecolic.local");
    // Toute forme qui change d’origine (espaces, tabulations, encodages) est refusée.
    if (url.origin !== "https://ecolic.local") return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

export function planLabel(plan: string | undefined): string {
  return plan === "ecole" ? "Abonnement école" : "Abonnement enseignant";
}

export function formatDateFr(value: string | null): string {
  if (!value) return "aucune";
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}
