import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { allResources, getResource } from "@/lib/catalogue";
import { isGated } from "@/lib/content-access";
import { site, whatsappLink } from "@/lib/site";
import { getServerSupabase } from "@/lib/supabase/server";
import { formatDateFr, getAccount, planLabel } from "@/lib/supabase/session";

export const metadata: Metadata = {
  title: "Tableau de bord",
  robots: { index: false, follow: false },
};

type DownloadRow = { resource_slug: string; created_at: string };

export default async function EspaceDashboard({
  searchParams,
}: {
  searchParams: Promise<{ acces?: string }>;
}) {
  const { acces } = await searchParams;
  const account = await getAccount();
  if (!account) return null;

  const supabase = await getServerSupabase();
  let recent: DownloadRow[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("downloads_log")
      .select("resource_slug, created_at")
      .order("created_at", { ascending: false })
      .limit(5);
    recent = (data as DownloadRow[] | null) ?? [];
  }

  const libraryCount = allResources.filter((resource) => isGated(resource)).length;
  const firstName = (account.profile.full_name || account.user.email || "").split(" ")[0];
  const subscription = account.subscription;
  const waiting = !account.active;
  const echeance = formatDateFr(subscription?.current_period_end ?? null);
  const planName = planLabel(subscription?.plan);
  const monthlyPrice =
    site.pricing[subscription?.plan === "ecole" ? "school" : "teacher"];
  const message = `Bonjour Ecolic, je viens de créer mon compte (${account.user.email}). Je souhaite activer mon ${planName.toLowerCase()} (${monthlyPrice} DH / mois).`;

  return (
    <div className="max-w-3xl">
      <p className="text-micro font-semibold uppercase text-ink-2">Mon espace</p>
      <h1 className="mt-3 text-h2 text-ink">Bonjour {firstName}.</h1>

      {acces === "inactif" && waiting ? (
        <p
          role="status"
          className="mt-6 rounded-lg border border-clay/40 bg-clay/10 px-4 py-3 text-[0.85rem] text-ink"
        >
          Cette page demande un abonnement actif. Votre compte est bien créé : il reste
          à confirmer le paiement.
        </p>
      ) : null}

      {account.renewalDue ? (
        <p
          role="status"
          className="mt-6 rounded-lg border border-clay/40 bg-clay/10 px-4 py-3 text-[0.85rem] text-ink"
        >
          Votre abonnement est arrivé à échéance le {echeance}. Votre accès reste ouvert :
          il suffit de régler le renouvellement pour remettre la date à jour.
        </p>
      ) : null}

      <div className="mt-8 rounded-card border border-line bg-paper p-6 md:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-[1.3rem] leading-tight tracking-[-0.02em] text-ink">
            {account.active ? "Votre accès est ouvert." : "Votre accès attend le paiement."}
          </h2>
          <span className="rounded-full border border-line px-3 py-1 text-[0.68rem] uppercase tracking-[0.1em] text-ink-2">
            {planName}
          </span>
        </div>

        {account.active ? (
          <>
            <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-2">
              Toute la bibliothèque est accessible{"\u00a0: "}{libraryCount} documents à lire en
              ligne ou à télécharger.
            </p>
            <p className="mt-2 text-[0.85rem] text-ink-3">
              {account.renewalDue
                ? `Échéance dépassée le ${echeance} — accès maintenu le temps du renouvellement.`
                : `Échéance : ${echeance}. Sans reconduction automatique : nous vous prévenons avant la date.`}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <ButtonLink href="/espace/bibliotheque" size="lg">
                Ouvrir la bibliothèque
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/espace/compte" variant="outline" size="lg">
                Gérer mon compte
              </ButtonLink>
            </div>
          </>
        ) : (
          <>
            <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-2">
              Votre compte est créé et votre {planName.toLowerCase()} est enregistré comme
              « en attente ». Dès que le règlement est confirmé, nous ouvrons l’accès à la
              bibliothèque — en général dans la journée.
            </p>
            <p className="mt-2 text-[0.85rem] text-ink-3">
              Comment régler : virement bancaire ou espèces. Une facture est remise sur
              demande, au nom de l’enseignant ou de l’établissement.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <ButtonLink href={whatsappLink(message)} external size="lg">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Confirmer sur WhatsApp
              </ButtonLink>
              <ButtonLink href="/abonnement" variant="outline" size="lg">
                Revoir les offres
              </ButtonLink>
            </div>
          </>
        )}
      </div>

      <section className="mt-10">
        <h2 className="text-h3 text-ink">Derniers téléchargements</h2>
        {recent.length ? (
          <ul className="mt-4 border-t border-line">
            {recent.map((row) => {
              const resource = getResource(row.resource_slug);
              return (
                <li
                  key={`${row.resource_slug}-${row.created_at}`}
                  className="flex items-center justify-between gap-4 border-b border-line-soft py-3 text-[0.88rem]"
                >
                  <span className="flex min-w-0 items-center gap-2.5 text-ink">
                    <FileText className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
                    <span className="truncate">{resource?.title ?? row.resource_slug}</span>
                  </span>
                  <span className="shrink-0 text-[0.78rem] text-ink-3">
                    {formatDateFr(row.created_at.slice(0, 10))}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 text-[0.88rem] text-ink-2">
            Aucun téléchargement pour l’instant.{" "}
            <Link href="/espace/bibliotheque" className="underline underline-offset-4">
              Parcourir la bibliothèque
            </Link>
            .
          </p>
        )}
      </section>
    </div>
  );
}
