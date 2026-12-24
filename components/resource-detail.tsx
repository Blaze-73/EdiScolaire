import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  FileText,
  Layers,
  Lock,
} from "lucide-react";
import { BookCover } from "@/components/book-cover";
import { JsonLd } from "@/components/json-ld";
import { PdfFlipbook } from "@/components/pdf-flipbook";
import { ResourceCard } from "@/components/resource-card";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cycles, domaines, kinds } from "@/content/taxonomy";
import type { Resource } from "@/content/types";
import { formatDate, priceLabel, related, resourceHref } from "@/lib/catalogue";
import { isGated } from "@/lib/content-access";
import { breadcrumbJsonLd, resourceJsonLd } from "@/lib/seo";
import { getAccount } from "@/lib/supabase/session";
import { whatsappLink } from "@/lib/site";
import { titleText } from "@/lib/utils";

export async function ResourceDetail({
  resource,
  backHref,
  backLabel,
  showCover = true,
  previewSrc,
}: {
  resource: Resource;
  backHref: string;
  backLabel: string;
  /** Une fiche se lit sans couverture : le titre et le fichier suffisent. */
  showCover?: boolean;
  /** Première page publique d’une fiche, affichée aux visiteurs sans accès. */
  previewSrc?: string;
}) {
  const cycleLabel = cycles.find((cycle) => cycle.id === resource.cycle)?.label ?? "";
  const kindLabel = kinds[resource.kind].label;
  const gated = isGated(resource);
  const account = await getAccount();
  const canRead = Boolean(account?.active);
  const isFiche = resource.kind === "fiche";
  const showPreview = Boolean(previewSrc) && !canRead;
  const previewPages = isFiche ? 1 : 4;
  const signinHref = `/connexion?suite=${encodeURIComponent(`/espace/lire/${resource.slug}`)}`;
  const subscribeHref = account ? "/espace" : signinHref;
  const isPurchasable = typeof resource.price === "number";
  const isIncluded = typeof resource.price !== "number";
  const suggestions = await related(resource, 3);

  const orderMessage = `Bonjour Ecolic, je souhaite commander « ${resource.title} »${resource.niveau ? ` (${resource.niveau})` : ""}.`;

  return (
    <main id="contenu">
      <JsonLd
        data={[
          resourceJsonLd(resource),
          breadcrumbJsonLd([
            { name: "Accueil", path: "/" },
            { name: backLabel, path: backHref },
            { name: resource.title, path: resourceHref(resource) },
          ]),
        ]}
      />
      <div className="shell pt-6">
        <nav aria-label="Fil d’Ariane" className="text-[0.78rem] text-ink-3">
          <Link href="/" className="hover:text-ink">
            Accueil
          </Link>
          <span aria-hidden="true" className="px-2">
            /
          </span>
          <Link href={backHref} className="hover:text-ink">
            {backLabel}
          </Link>
          <span aria-hidden="true" className="px-2">
            /
          </span>
          <span className="text-ink-2">{resource.title}</span>
        </nav>
      </div>

      <section
        className={
          showCover
            ? "shell grid gap-10 py-8 lg:grid-cols-12 lg:gap-14 lg:py-12"
            : "shell max-w-3xl py-8 lg:py-12"
        }
      >
        {showCover ? (
          <div className="lg:col-span-5">
            <div className="mx-auto w-full max-w-[21rem] lg:sticky lg:top-28">
              <Reveal>
                <BookCover resource={resource} size="lg" />
                <p className="mt-4 text-center text-[0.72rem] text-ink-3">
                  PDF · {resource.pages} pages · prêt à imprimer
                </p>
              </Reveal>
            </div>
          </div>
        ) : null}

        <div className={showCover ? "lg:col-span-7" : undefined}>
          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-ink px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-paper">
                {kindLabel}
              </span>
              <span className="rounded-full border border-line px-3 py-1 text-[0.68rem] uppercase tracking-[0.1em] text-ink-2">
                {cycleLabel}
              </span>
              {resource.niveau ? (
                <span className="rounded-full border border-line px-3 py-1 text-[0.68rem] uppercase tracking-[0.1em] text-ink-2">
                  {resource.niveau}
                </span>
              ) : null}
            </div>

            <h1 className="mt-6 text-h1 text-ink">{titleText(resource.title)}</h1>
            <p className="mt-5 max-w-2xl text-lead text-ink-2">{resource.summary}</p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
              <div>
                <dt className="text-micro uppercase text-ink-3">Domaine</dt>
                <dd className="mt-1.5 text-[0.9rem] text-ink">
                  {resource.domaine ? domaines[resource.domaine] : "Français"}
                </dd>
              </div>
              <div>
                <dt className="text-micro uppercase text-ink-3">Niveau</dt>
                <dd className="mt-1.5 text-[0.9rem] text-ink">
                  {resource.niveau || "Tous niveaux"}
                </dd>
              </div>
              <div>
                <dt className="text-micro uppercase text-ink-3">Pages</dt>
                <dd className="mt-1.5 text-[0.9rem] text-ink">{resource.pages}</dd>
              </div>
              <div>
                <dt className="text-micro uppercase text-ink-3">Parution</dt>
                <dd className="mt-1.5 text-[0.9rem] text-ink">{formatDate(resource.publishedAt)}</dd>
              </div>
            </dl>

            <div className="mt-8 rounded-card border border-line bg-paper-2/60 p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-display text-[2.1rem] leading-none tracking-[-0.03em] text-ink">
                  {priceLabel(resource)}
                </p>
                <p className="text-[0.75rem] text-ink-3">
                  {isIncluded ? "Avec un abonnement actif" : "TVA incluse"}
                </p>
              </div>

              {gated ? (
                <>
                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                    {canRead ? (
                      <ButtonLink
                        href={`/espace/lire/${resource.slug}`}
                        size="lg"
                        className="w-full sm:w-auto"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        Lire le document
                      </ButtonLink>
                    ) : account ? (
                      <ButtonLink
                        href="/espace"
                        size="lg"
                        className="w-full sm:w-auto"
                      >
                        <Lock className="h-4 w-4" aria-hidden="true" />
                        Activer mon accès
                      </ButtonLink>
                    ) : (
                      <ButtonLink
                        href={`/connexion?suite=${encodeURIComponent(`/espace/lire/${resource.slug}`)}`}
                        size="lg"
                        className="w-full sm:w-auto"
                      >
                        <Lock className="h-4 w-4" aria-hidden="true" />
                        Se connecter
                      </ButtonLink>
                    )}
                    {!canRead ? (
                      <ButtonLink
                        href="/abonnement"
                        variant="outline"
                        size="lg"
                        className="w-full sm:w-auto"
                      >
                        Voir l’abonnement
                      </ButtonLink>
                    ) : null}
                  </div>

                  <p className="mt-4 flex items-center gap-2 text-[0.75rem] text-ink-3">
                    <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {canRead
                      ? "Votre accès est ouvert : lecture en ligne et téléchargement immédiat."
                      : "Document réservé aux abonnés : lecture en ligne et téléchargement immédiat dès l’accès ouvert."}
                  </p>

                  {isPurchasable && !canRead ? (
                    <Link
                      href={whatsappLink(orderMessage)}
                      className="mt-4 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-ink underline decoration-saffron-2/60 underline-offset-4 hover:decoration-saffron-2"
                    >
                      Commander ce livret à l’unité
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                </>
              ) : (
                <>
                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                    {canRead ? (
                      <ButtonLink
                        href={`/espace/lire/${resource.slug}`}
                        size="lg"
                        className="w-full sm:w-auto"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        Lire le document
                      </ButtonLink>
                    ) : (
                      <>
                        <ButtonLink
                          href={subscribeHref}
                          size="lg"
                          className="w-full sm:w-auto"
                        >
                          <Lock className="h-4 w-4" aria-hidden="true" />
                          {account ? "Activer mon accès" : "Se connecter"}
                        </ButtonLink>
                        <ButtonLink
                          href="/abonnement"
                          variant="outline"
                          size="lg"
                          className="w-full sm:w-auto"
                        >
                          Voir l’abonnement
                        </ButtonLink>
                      </>
                    )}
                  </div>

                  <p className="mt-4 flex items-center gap-2 text-[0.75rem] text-ink-3">
                    <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {canRead
                      ? "Votre accès est ouvert : lecture en ligne et téléchargement immédiat."
                      : "Aperçu : la première page est ouverte à tous. La fiche complète est dans l’espace enseignant."}
                  </p>

                  {!canRead ? (
                    <Link
                      href={`/contact?ressource=${resource.slug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-[0.82rem] font-medium text-ink underline decoration-saffron-2/60 underline-offset-4 hover:decoration-saffron-2"
                    >
                      Poser une question
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {showPreview && previewSrc ? (
        <section
          aria-labelledby="apercu-fiche-titre"
          className="border-t border-line py-12 md:py-14"
        >
          <div className="shell max-w-3xl">
            <h2
              id="apercu-fiche-titre"
              className="text-center font-display text-h3 text-ink"
            >
              {isFiche ? "Aperçu de la fiche." : "Aperçu du livret."}
            </h2>
            <p className="mt-3 text-center text-[0.9rem] leading-relaxed text-ink-2">
              {isFiche
                ? `La première page est ouverte à tous. La fiche complète (${resource.pages} pages) s’ouvre dans l’espace enseignant.`
                : `Les quatre premières pages sont ouvertes à tous. Le livret complet (${resource.pages} pages) s’ouvre dans l’espace enseignant.`}
            </p>
            <div className="mt-6">
              <PdfFlipbook
                src={previewSrc}
                title={resource.title}
                previewPages={previewPages}
                totalPages={resource.pages}
                lockedNotice={
                  <div className="rounded-card border border-line bg-paper p-5 shadow-card sm:p-6">
                    <p className="text-center font-display text-[1.2rem] leading-tight tracking-[-0.01em] text-ink">
                      {isFiche
                        ? "La fiche complète s’ouvre dans l’espace enseignant."
                        : "La suite du livret s’ouvre dans l’espace enseignant."}
                    </p>
                    <p className="mt-2 text-center text-[0.86rem] leading-relaxed text-ink-2">
                      Connectez-vous avec un accès actif pour lire les {resource.pages} pages et
                      télécharger le PDF.
                    </p>
                    <div className="mt-4 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center">
                      <ButtonLink href={subscribeHref} size="lg" className="w-full sm:w-auto">
                        <Lock className="h-4 w-4" aria-hidden="true" />
                        {account ? "Activer mon accès" : "Se connecter"}
                      </ButtonLink>
                      {!account ? (
                        <ButtonLink
                          href="/abonnement"
                          variant="outline"
                          size="lg"
                          className="w-full sm:w-auto"
                        >
                          Voir l’abonnement
                        </ButtonLink>
                      ) : null}
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        </section>
      ) : null}

      {resource.objectifs || resource.sommaire ? (
        <section className="border-t border-line">
          <div className="shell grid gap-12 py-14 md:grid-cols-12 md:py-20">
            {resource.objectifs ? (
              <div className="md:col-span-5">
                <h2 className="text-h3 text-ink">Objectifs d’apprentissage</h2>
                <ul className="mt-5 space-y-3">
                  {resource.objectifs.map((objectif) => (
                    <li key={objectif} className="flex items-start gap-3 text-[0.9rem] text-ink-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
                      {objectif}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {resource.sommaire ? (
              <div className={resource.objectifs ? "md:col-span-6 md:col-start-7" : "md:col-span-6"}>
                <h2 className="text-h3 text-ink">Ce que contient le document</h2>
                <ol className="mt-5 border-t border-line">
                  {resource.sommaire.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-4 border-b border-line py-3 text-[0.9rem] text-ink-2"
                    >
                      <span className="font-sans text-micro text-ink-3 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="border-t border-line">
        <div className="shell grid gap-4 py-10 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
            <p className="text-[0.85rem] text-ink-2">
              Un support conçu par cycle, domaine et niveau, utilisable tel quel.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
            <p className="text-[0.85rem] text-ink-2">
              De nouveaux supports sont publiés chaque mois, sans supplément.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
            <p className="text-[0.85rem] text-ink-2">
              Fichiers PDF haute définition, pensés pour l’impression noir et blanc.
            </p>
          </div>
        </div>
      </section>

      {suggestions.length ? (
        <section className="shell py-14 md:py-20">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-h2 text-ink">À découvrir aussi</h2>
            <Link
              href={backHref}
              className="group inline-flex items-center gap-2 text-[0.85rem] font-medium text-ink"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:-translate-x-1"
                aria-hidden="true"
              />
              {backLabel}
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-6">
            {suggestions.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06}>
                <ResourceCard resource={item} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
