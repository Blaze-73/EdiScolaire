import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { AccountForm } from "@/components/member/account-form";
import { site } from "@/lib/site";
import { formatDateFr, getAccount, planLabel } from "@/lib/supabase/session";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Mon compte",
  robots: { index: false, follow: false },
};

export default async function ComptePage() {
  const account = await getAccount();
  if (!account) return null;

  const subscription = account.subscription;
  const deletionSubject = "Suppression de mon compte Ecolic";
  const deletionBody = `Bonjour, je souhaite supprimer mon compte Ecolic (${account.user.email}).`;

  const statusText = account.active
    ? account.renewalDue
      ? "Actif — à renouveler"
      : "Actif"
    : subscription?.status === "expire"
      ? "Expiré"
      : "En attente";

  return (
    <div className="max-w-2xl">
      <header className="rise">
        <p className="text-micro font-semibold uppercase text-ink-2">Mon compte</p>
        <h1 className="mt-3 text-h2 text-ink">Vos informations.</h1>
      </header>

      <section className="rise rise-2 member-halo mt-8 overflow-hidden rounded-card border border-line bg-paper shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft px-6 py-5">
          <div className="min-w-0">
            <p className="text-micro uppercase text-ink-3">Offre</p>
            <p className="mt-1 font-display text-[1.15rem] leading-tight tracking-[-0.02em] text-ink">
              {planLabel(subscription?.plan)}
            </p>
          </div>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.7rem] font-medium",
              account.active
                ? account.renewalDue
                  ? "bg-clay/15 text-ink"
                  : "bg-sage/20 text-ink"
                : "bg-saffron-3 text-ink",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                account.active ? (account.renewalDue ? "bg-clay" : "bg-sage") : "bg-ochre",
              )}
            />
            {statusText}
          </span>
        </div>

        <dl className="grid gap-5 px-6 py-6 sm:grid-cols-2">
          <div className="min-w-0">
            <dt className="text-micro uppercase text-ink-3">E-mail</dt>
            <dd className="mt-1 break-all text-[0.9rem] text-ink">{account.user.email}</dd>
          </div>
          <div>
            <dt className="text-micro uppercase text-ink-3">Échéance</dt>
            <dd className="mt-1 text-[0.9rem] text-ink">
              {formatDateFr(subscription?.current_period_end ?? null)}
            </dd>
          </div>
          {account.profile.school_name ? (
            <div className="sm:col-span-2">
              <dt className="text-micro uppercase text-ink-3">Établissement</dt>
              <dd className="mt-1 text-[0.9rem] text-ink">{account.profile.school_name}</dd>
            </div>
          ) : null}
        </dl>

        <div className="border-t border-line-soft px-6 py-4">
          <Link
            href="/espace/bibliotheque"
            className="text-[0.85rem] text-ink-2 underline-offset-4 hover:text-ink hover:underline"
          >
            Voir la bibliothèque
          </Link>
        </div>
      </section>

      <div className="rise rise-3 mt-8">
        <AccountForm fullName={account.profile.full_name} />
      </div>

      <section className="rise rise-4 mt-10 rounded-card border border-clay/30 bg-clay/5 p-6">
        <h2 className="text-h3 text-ink">Supprimer mon compte</h2>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-2">
          Écrivez-nous : nous supprimons votre compte, vos données de profil et l’accès à
          la bibliothèque. Les fichiers déjà téléchargés restent utilisables dans le
          cadre de la licence.
        </p>
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent(deletionSubject)}&body=${encodeURIComponent(deletionBody)}`}
          className="mt-4 inline-flex rounded-full border border-clay/40 bg-paper px-5 py-2.5 text-[0.85rem] text-ink transition-colors hover:border-clay/60 hover:bg-paper-2"
        >
          Demander la suppression
        </a>
      </section>
    </div>
  );
}
