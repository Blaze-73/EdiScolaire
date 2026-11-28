import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CatalogueFilters } from "@/components/catalogue-filters";
import { PageHeader } from "@/components/page-header";
import { ResourceCard } from "@/components/resource-card";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cycles } from "@/content/taxonomy";
import type { Cycle, Matiere } from "@/content/types";
import { byKind, filterResources, uniqueMatieres } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Librairie — livrets de soutien scolaire",
  description:
    "Livrets de soutien scolaire en PDF, à l'unité, du préscolaire au lycée : lecture, calcul, expression écrite, méthodes. Prêts à imprimer.",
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
  const matiereParam = first(params.matiere);

  const cycle = cycles.some((item) => item.id === cycleParam)
    ? (cycleParam as Cycle)
    : undefined;
  const matiere = uniqueMatieres("livret").includes(matiereParam as Matiere)
    ? (matiereParam as Matiere)
    : undefined;

  const items = filterResources({ kind: "livret", cycle, matiere });
  const total = byKind("livret").length;

  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Librairie"
        title="Des livrets à l'unité, prêts à imprimer."
        lead="Chaque livret est une séquence complète : objectifs, activités, corrigés. Achetez celui dont vous avez besoin, ou accédez à tout avec l'abonnement."
      >
        <CatalogueFilters
          basePath="/librairie"
          cycle={cycle}
          matiere={matiere}
          availableMatieres={uniqueMatieres("livret")}
        />
      </PageHeader>

      <section className="shell py-10 md:py-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="text-[0.8rem] text-ink-3">
            {items.length} livret{items.length > 1 ? "s" : ""}
            {cycle ? ` · ${cycles.find((item) => item.id === cycle)?.label}` : ""}
            {matiere ? ` · ${matiere}` : ""}
          </p>
          <Link
            href="/fiches"
            className="group inline-flex items-center gap-2 text-[0.82rem] font-medium text-ink"
          >
            Essayer un extrait gratuit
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
              Aucun livret pour ce filtre, pour le moment.
            </p>
            <p className="mx-auto mt-2 max-w-md text-[0.9rem] text-ink-2">
              Nous publions de nouveaux supports chaque mois. Dites-nous ce qu&apos;il vous
              manque : c&apos;est peut-être le prochain.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/librairie" variant="outline">
                Voir tous les livrets
              </ButtonLink>
              <ButtonLink href="/demande">Demander un support</ButtonLink>
            </div>
          </div>
        )}

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink px-6 py-8 text-paper md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-micro uppercase text-paper/50">Abonnement</p>
            <p className="mt-2 font-display text-[1.5rem] leading-tight tracking-[-0.02em]">
              Tous les livrets, toutes les fiches, {total} supports et les nouveautés.
            </p>
          </div>
          <ButtonLink href="/abonnement" variant="light" size="lg" className="shrink-0">
            Voir l&apos;abonnement
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
