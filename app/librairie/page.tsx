import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CatalogueFilters } from "@/components/catalogue-filters";
import { PageHeader } from "@/components/page-header";
import { ResourceCard } from "@/components/resource-card";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cycles, domaines } from "@/content/taxonomy";
import type { Cycle, Domaine } from "@/content/types";
import { byKind, filterResources, levelsFor, uniqueDomaines } from "@/lib/catalogue";
import { plural } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Librairie : livrets de soutien scolaire en français",
  description:
    "Des livrets de soutien en français, du préscolaire au collège : une notion par livret, une progression claire, des exercices et leurs corrigés, en PDF.",
  alternates: { canonical: "/librairie" },
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function LibrairiePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const cycleParam = first(params.cycle);
  const domaineParam = first(params.domaine);
  const niveauParam = first(params.niveau);

  const cycle = cycles.some((item) => item.id === cycleParam)
    ? (cycleParam as Cycle)
    : undefined;
  const availableDomaines = await uniqueDomaines("livret");
  const domaine = availableDomaines.includes(domaineParam as Domaine)
    ? (domaineParam as Domaine)
    : undefined;

  const availableNiveaux = await levelsFor({ kind: "livret", cycle });
  const niveau = availableNiveaux.includes(niveauParam ?? "") ? niveauParam : undefined;

  const items = await filterResources({ kind: "livret", cycle, domaine, niveau });
  const total = (await byKind("livret")).length;

  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Librairie"
        title="Des livrets de soutien scolaire, prêts à imprimer."
        lead="Une notion par livret : objectifs, activités, prolongements, corrigés. Vous imprimez, vous enseignez."
      >
        <CatalogueFilters
          basePath="/librairie"
          cycle={cycle}
          niveau={niveau}
          availableNiveaux={availableNiveaux}
        />
      </PageHeader>

      <section className="shell py-10 md:py-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-[0.8rem] font-normal text-ink-3">
            {items.length} {plural(items.length, "livret")}
            {cycle ? ` · ${cycles.find((item) => item.id === cycle)?.label}` : ""}
            {niveau ? ` · ${niveau}` : ""}
            {domaine ? ` · ${domaines[domaine]}` : ""}
          </h2>
          <Link
            href="/fiches"
            className="group inline-flex items-center gap-2 text-[0.82rem] font-medium text-ink underline decoration-ochre/70 underline-offset-4 hover:decoration-ochre"
          >
            Essayer une fiche gratuite
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 ease-out-quart group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {items.length ? (
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {items.map((resource, index) => (
              <Reveal key={resource.slug} delay={(index % 4) * 0.05}>
                <ResourceCard resource={resource} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-card border border-line bg-paper-2/50 px-6 py-14 text-center">
            <p className="font-display text-[1.3rem] text-ink">
              {cycle || domaine || niveau
                ? "Aucun livret ne correspond à ce filtre."
                : "Les livrets arrivent bientôt."}
            </p>
            <p className="mx-auto mt-2 max-w-md text-[0.9rem] text-ink-2">
              Dites-nous la notion qui manque : elle est peut-être déjà en préparation.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {cycle || domaine || niveau ? (
                <ButtonLink href="/librairie" variant="outline">
                  Voir tous les livrets
                </ButtonLink>
              ) : null}
              <ButtonLink href="/demande">Demander un support</ButtonLink>
            </div>
          </div>
        )}

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink px-6 py-8 text-paper md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-micro uppercase text-paper/50">Abonnement</p>
            <p className="mt-2 font-display text-[1.5rem] leading-tight tracking-[-0.02em]">
              Tous les livrets, toutes les fiches, tous les documents d’exploitation, et les
              nouveautés, chaque mois.
            </p>
            <p className="mt-2 text-[0.85rem] text-paper/65">
              {total} {plural(total, "livret déjà disponible", "livrets déjà disponibles")}, du
              préscolaire au collège.
            </p>
          </div>
          <ButtonLink href="/abonnement" variant="light" size="lg" className="shrink-0">
            Voir l’abonnement
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
