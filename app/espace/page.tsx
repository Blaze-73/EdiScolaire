import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Library,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { StatTile } from "@/components/member/stat-tile";
import { getAllResources } from "@/lib/catalogue";
import { isGated } from "@/lib/content-access";
import { site, whatsappLink } from "@/lib/site";
import { getServerSupabase } from "@/lib/supabase/server";
import { formatDateFr, getAccount, planLabel } from "@/lib/supabase/session";
import { cn } from "@/lib/utils";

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

  const catalogue = await getAllResources();
  const libraryCount = catalogue.filter((resource) => isGated(resource)).length;
  const firstName = (account.profile.full_name || account.user.email || "").split(" ")[0];
  const subscription = account.subscription;
  const waiting = !account.active;
  const echeance = formatDateFr(subscription?.current_period_end ?? null);
  const planName = planLabel(subscription?.plan);
  const planShort = subscription?.plan === "ecole" ? "École" : "Enseignant";
  const monthlyPrice =
    site.pricing[subscription?.plan === "ecole" ? "school" : "teacher"];
  const message = `Bonjour Ecolic, je viens de créer mon compte (${account.user.email}). Je souhaite activer mon ${planName.toLowerCase()} (${monthlyPrice} DH / mois).`;
  const isAdmin = account.profile.role === "admin";

  return (
    <div className="max-w-3xl">
      <header className="rise">
        <p className="text-micro font-semibold uppercase text-ink-2">Mon espace</p>
        <h1 className="mt-3 text-h2 text-ink">Bonjour {firstName}.</h1>
      </header>

      {acces === "inactif" && waiting ? (
        <p
          role="status"
          className="mt-6 rounded-card border border-clay/40 bg-clay/10 px-4 py-3 text-[0.85rem] text-ink"
        >
          Cette page demande un abonnement actif. Votre compte est bien créé : il reste
          à confirmer le paiement.
        </p>
      ) : null}

      {account.renewalDue ? (
        <p
          role="status"
          className="mt-6 rounded-card border border-clay/40 bg-clay/10 px-4 py-3 text-[0.85rem] text-ink"
        >
          Votre abonnement est arrivé à échéance le {echeance}. Votre accès reste ouvert :
          il suffit de régler le renouvellement pour remettre la date à jour.
        </p>
      ) : null}

      <section
        aria-labelledby="acces-titre"
        className="rise rise-2 member-halo relative mt-8 overflow-hidden rounded-card border border-line bg-paper p-6 shadow-card md:p-8"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.7rem] font-medium",
              account.active ? "bg-sage/20 text-ink" : "bg-saffron-3 text-ink",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                account.active ? "bg-sage" : "bg-ochre",
              )}
            />
            {account.active ? "Accès ouvert" : "En attente"}
          </span>
          <span className="rounded-full border border-line bg-paper/70 px-3 py-1 text-[0.66rem] uppercase tracking-[0.12em] text-ink-2">
            {planName}
          </span>
        </div>

        <h2
          id="acces-titre"
          className="mt-4 font-display text-[1.45rem] leading-tight tracking-[-0.02em] text-ink md:text-[1.7rem]"
        >
          {account.active ? "Votre accès est ouvert." : "Votre accès attend le paiement."}
        </h2>

        {account.active ? (
          <p className="mt-3 max-w-xl text-[0.9rem] leading-relaxed text-ink-2">
            Toute la bibliothèque est accessible{"\u00a0: "}
            {libraryCount} documents à lire en ligne ou à télécharger.
          </p>
        ) : (
          <p className="mt-3 max-w-xl text-[0.9rem] leading-relaxed text-ink-2">
            Votre compte est créé et votre {planName.toLowerCase()} est enregistré comme
            « en attente ». Dès que le règlement est confirmé, nous ouvrons l’accès à la
            bibliothèque, en général dans la journée.
          </p>
        )}

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          {account.active ? (
            <>
              <ButtonLink href="/espace/bibliotheque" size="lg">
                Ouvrir la bibliothèque
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/espace/compte" variant="outline" size="lg">
                Gérer mon compte
              </ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink href={whatsappLink(message)} external size="lg">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Confirmer sur WhatsApp
              </ButtonLink>
              <ButtonLink href="/abonnement" variant="outline" size="lg">
                Revoir les offres
              </ButtonLink>
            </>
          )}
        </div>

        <p className="mt-6 flex items-center gap-2 text-[0.8rem] text-ink-3">
          <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
          {account.renewalDue
            ? `Échéance dépassée le ${echeance} · accès maintenu le temps du renouvellement.`
            : `Échéance : ${echeance}. Sans reconduction automatique : nous vous prévenons avant la date.`}
        </p>
      </section>

      <div className="rise rise-3 mt-6 grid gap-3 sm:grid-cols-3">
        <StatTile
          label="Documents"
          value={libraryCount}
          hint="dans la bibliothèque"
          icon={Library}
        />
        <StatTile label="Offre" value={planShort} hint={`${monthlyPrice} DH / mois`} icon={Sparkles} accent="sage" />
        <StatTile
          label="Échéance"
          value={account.active ? echeance : "aucune"}
          hint={account.renewalDue ? "à renouveler" : "accès maintenu"}
          icon={CalendarDays}
          accent={account.renewalDue ? "clay" : "saffron"}
        />
      </div>

      {!account.active ? (
        <p className="mt-4 rounded-card border border-line bg-paper-2/50 px-4 py-3 text-[0.82rem] leading-relaxed text-ink-2">
          Comment régler : virement bancaire ou espèces. Une facture est remise sur
          demande, au nom de l’enseignant ou de l’établissement.
        </p>
      ) : null}

      {isAdmin ? (
        <Link
          href="/admin"
          className="card-hover mt-6 flex items-center justify-between gap-4 rounded-card border border-line bg-ink px-5 py-4 text-paper shadow-card"
        >
          <span className="min-w-0">
            <span className="block text-[0.95rem] font-medium">Administration</span>
            <span className="mt-0.5 block text-[0.78rem] text-paper/70">
              Comptes, accès et documents.
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      ) : null}

      <section aria-labelledby="recents-titre" className="rise rise-4 mt-10">
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
          <h2 id="recents-titre" className="text-h3 text-ink">
            Derniers téléchargements
          </h2>
          <Link
            href="/espace/bibliotheque"
            className="shrink-0 text-[0.8rem] text-ink-2 underline-offset-4 hover:text-ink hover:underline"
          >
            Tout voir
          </Link>
        </div>

        {recent.length ? (
          <ul className="mt-3 space-y-2">
            {recent.map((row) => {
              const resource = catalogue.find((item) => item.slug === row.resource_slug);
              return (
                <li key={`${row.resource_slug}-${row.created_at}`}>
                  <Link
                    href={
                      resource ? `/espace/lire/${resource.slug}` : "/espace/bibliotheque"
                    }
                    className="group flex items-center justify-between gap-4 rounded-card border border-line-soft bg-paper/60 px-4 py-3 text-[0.88rem] transition-colors duration-200 hover:border-line hover:bg-paper"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 text-ink">
                      <FileText
                        className="h-4 w-4 shrink-0 text-ink-3"
                        aria-hidden="true"
                      />
                      <span className="truncate">{resource?.title ?? row.resource_slug}</span>
                    </span>
                    <span className="shrink-0 text-[0.78rem] text-ink-3">
                      {formatDateFr(row.created_at.slice(0, 10))}
                    </span>
                  </Link>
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
