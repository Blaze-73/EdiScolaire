import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FolderOpen } from "lucide-react";
import { setSubscription } from "./actions";
import { SubscriptionControls } from "@/components/admin/subscription-controls";
import { StatTile } from "@/components/member/stat-tile";
import { ButtonLink } from "@/components/ui/button";
import { getServerSupabase } from "@/lib/supabase/server";
import { formatDateFr, getAccount } from "@/lib/supabase/session";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false },
};

type AdminAccount = {
  user_id: string;
  email: string;
  full_name: string;
  role: string;
  school_name: string | null;
  plan: string | null;
  status: string | null;
  current_period_end: string | null;
  created_at: string;
};

const roleLabel = (role: string) =>
  role === "ecole" ? "École" : role === "admin" ? "Admin" : "Enseignant";

const statusLabel = (status: string | null) =>
  status === "actif" ? "Actif" : status === "expire" ? "Expiré" : "En attente";

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default async function AdminPage() {
  const account = await getAccount();
  if (!account) redirect("/connexion?suite=/admin");

  if (account.profile.role !== "admin") {
    return (
      <main className="shell max-w-2xl py-16">
        <p className="text-micro font-semibold uppercase text-ink-2">Administration</p>
        <h1 className="mt-3 text-h2 text-ink">Cette page est réservée aux administrateurs.</h1>
        <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-2">
          Votre compte ({account.user.email}) est un compte{" "}
          {roleLabel(account.profile.role).toLowerCase()}. Retournez à votre espace.
        </p>
        <div className="mt-6">
          <ButtonLink href="/espace" size="lg">
            Mon espace
          </ButtonLink>
        </div>
      </main>
    );
  }

  const supabase = await getServerSupabase();
  let rows: AdminAccount[] = [];
  let failed = false;

  if (supabase) {
    const { data, error } = await supabase.rpc("admin_list_accounts");
    if (error) {
      failed = true;
      console.error("admin_list_accounts:", error.message);
    } else {
      rows = (data as AdminAccount[] | null) ?? [];
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const openCount = rows.filter(
    (row) =>
      row.status === "actif" &&
      (!row.current_period_end || row.current_period_end >= today),
  ).length;
  const waitingCount = rows.length - openCount;
  const lateCount = rows.filter(
    (row) =>
      row.status === "actif" &&
      row.current_period_end !== null &&
      row.current_period_end < today,
  ).length;

  return (
    <main className="shell max-w-4xl py-10 md:py-14">
      <header className="rise flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-micro font-semibold uppercase text-ink-2">Administration</p>
          <h1 className="mt-3 text-h2 text-ink">Les comptes.</h1>
        </div>
        <ButtonLink href="/admin/documents" variant="saffron" size="md" className="group">
          <FolderOpen
            className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
          Gérer les documents
        </ButtonLink>
      </header>

      <p className="mt-3 max-w-2xl text-[0.92rem] leading-relaxed text-ink-2">
        « Activer 30 jours » ouvre la bibliothèque et pose la date. « Désactiver » ferme
        l’accès tout de suite.
      </p>

      <div className="rise rise-2 mt-6 grid gap-3 sm:grid-cols-3">
        <StatTile
          label="Comptes"
          value={rows.length}
          hint={failed ? "liste indisponible" : "inscrits"}
        />
        <StatTile label="Accès ouverts" value={openCount} hint={`${lateCount} à renouveler`} accent="sage" />
        <StatTile label="En attente" value={waitingCount} hint="paiement à confirmer" accent="clay" />
      </div>

      {failed ? (
        <p className="mt-6 rounded-card border border-clay/40 bg-clay/10 px-4 py-3 text-[0.85rem] text-ink">
          La liste n’a pas pu être chargée. Vérifiez que le fichier{" "}
          <code>supabase/migrations/0003_admin.sql</code> a bien été exécuté.
        </p>
      ) : null}

      {!failed && rows.length === 0 ? (
        <p className="mt-6 text-[0.9rem] text-ink-2">Aucun compte pour l’instant.</p>
      ) : null}

      <ul className="mt-8 grid gap-3">
        {rows.map((row) => {
          const late =
            row.status === "actif" &&
            row.current_period_end !== null &&
            row.current_period_end < today;

          return (
            <li
              key={row.user_id}
              className={cn(
                "card-hover rounded-card border border-l-4 border-line bg-paper p-5 shadow-card",
                row.status === "actif"
                  ? late
                    ? "border-l-clay"
                    : "border-l-sage"
                  : "border-l-saffron-2",
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper-2 text-[0.78rem] font-medium text-ink"
                  >
                    {initialsOf(row.full_name || row.email)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[0.98rem] font-medium text-ink">
                      {row.full_name || row.email}
                    </p>
                    <p className="mt-0.5 break-all text-[0.8rem] text-ink-3">{row.email}</p>
                    <p className="mt-1 text-[0.8rem] text-ink-3">
                      {roleLabel(row.role)}
                      {row.school_name ? ` · ${row.school_name}` : ""} ·{" "}
                      {row.plan === "ecole" ? "Offre école" : "Offre enseignant"}
                    </p>
                  </div>
                </div>

                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.08em]",
                    row.status === "actif"
                      ? late
                        ? "bg-clay/15 text-ink"
                        : "bg-sage/20 text-ink"
                      : "bg-saffron-3 text-ink",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      row.status === "actif" ? (late ? "bg-clay" : "bg-sage") : "bg-ochre",
                    )}
                  />
                  {statusLabel(row.status)}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-4">
                <p className="text-[0.82rem] text-ink-3">
                  Échéance{"\u00a0: "}
                  {formatDateFr(row.current_period_end)}
                  {late ? " · dépassée, accès encore ouvert" : ""}
                  {" · inscrit le "}
                  {formatDateFr(row.created_at.slice(0, 10))}
                </p>

                <SubscriptionControls
                  userId={row.user_id}
                  status={row.status}
                  action={setSubscription}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] text-ink-3">
        <Link href="/admin/documents" className="underline underline-offset-4">
          Gérer les documents
        </Link>
        <Link href="/espace" className="underline underline-offset-4">
          Retour à mon espace
        </Link>
      </p>
    </main>
  );
}
