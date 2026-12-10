import type { Metadata } from "next";
import { AccountForm } from "@/components/member/account-form";
import { site } from "@/lib/site";
import { formatDateFr, getAccount, planLabel } from "@/lib/supabase/session";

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

  return (
    <div className="max-w-2xl">
      <p className="text-micro font-semibold uppercase text-ink-2">Mon compte</p>
      <h1 className="mt-3 text-h2 text-ink">Vos informations.</h1>

      <dl className="mt-8 grid gap-4 rounded-card border border-line bg-paper-2/50 p-6 sm:grid-cols-2">
        <div>
          <dt className="text-micro uppercase text-ink-3">E-mail</dt>
          <dd className="mt-1 break-all text-[0.9rem] text-ink">{account.user.email}</dd>
        </div>
        <div>
          <dt className="text-micro uppercase text-ink-3">Offre</dt>
          <dd className="mt-1 text-[0.9rem] text-ink">{planLabel(subscription?.plan)}</dd>
        </div>
        <div>
          <dt className="text-micro uppercase text-ink-3">Statut</dt>
          <dd className="mt-1 text-[0.9rem] text-ink">
            {account.active
              ? account.renewalDue
                ? "Actif — à renouveler"
                : "Actif"
              : subscription?.status === "expire"
                ? "Expiré"
                : "En attente"}
          </dd>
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

      <div className="mt-8">
        <AccountForm fullName={account.profile.full_name} />
      </div>

      <section className="mt-10 border-t border-line pt-6">
        <h2 className="text-h3 text-ink">Supprimer mon compte</h2>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-2">
          Écrivez-nous : nous supprimons votre compte, vos données de profil et l’accès à
          la bibliothèque. Les fichiers déjà téléchargés restent utilisables dans le
          cadre de la licence.
        </p>
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent(deletionSubject)}&body=${encodeURIComponent(deletionBody)}`}
          className="mt-4 inline-flex rounded-full border border-line px-5 py-2.5 text-[0.85rem] text-ink transition-colors hover:bg-paper-2"
        >
          Demander la suppression
        </a>
      </section>
    </div>
  );
}
