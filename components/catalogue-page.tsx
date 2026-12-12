import type { ReactNode } from "react";
import { CatalogueFilters } from "@/components/catalogue-filters";
import { PageHeader } from "@/components/page-header";
import { ResourceCard } from "@/components/resource-card";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cycles, domaines, kinds } from "@/content/taxonomy";
import type { Cycle, Domaine, ResourceKind } from "@/content/types";
import { filterResources, levelsFor, uniqueDomaines } from "@/lib/catalogue";
import { plural } from "@/lib/utils";

export async function CataloguePage({
  kind,
  eyebrow,
  title,
  lead,
  basePath,
  cycle,
  domaine,
  niveau,
  footer,
}: {
  kind: ResourceKind;
  eyebrow: string;
  title: string;
  lead: string;
  basePath: string;
  cycle?: Cycle;
  domaine?: Domaine;
  /** Valeur brute de l’URL : ignorée si elle n’existe pas dans le cycle. */
  niveau?: string;
  footer?: ReactNode;
}) {
  const availableNiveaux = await levelsFor({ kind, cycle });
  const selectedNiveau = availableNiveaux.includes(niveau ?? "") ? niveau : undefined;

  const items = await filterResources({ kind, cycle, domaine, niveau: selectedNiveau });
  const label = plural(items.length, kinds[kind].label.toLowerCase(), kinds[kind].plural.toLowerCase());
  const available = await uniqueDomaines(kind);

  return (
    <main id="contenu">
      <PageHeader eyebrow={eyebrow} title={title} lead={lead}>
        <CatalogueFilters
          basePath={basePath}
          cycle={cycle}
          domaine={domaine}
          niveau={selectedNiveau}
          availableDomaines={available}
          availableNiveaux={availableNiveaux}
          showDomaines={available.length > 0}
        />
      </PageHeader>

      <section className="shell py-10 md:py-14">
        <p className="text-[0.8rem] text-ink-3">
          {items.length} {label}
          {cycle ? ` · ${cycles.find((item) => item.id === cycle)?.label}` : ""}
          {selectedNiveau ? ` · ${selectedNiveau}` : ""}
          {domaine ? ` · ${domaines[domaine]}` : ""}
        </p>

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
              Rien ici pour ce filtre, pour le moment.
            </p>
            <p className="mx-auto mt-2 max-w-md text-[0.9rem] text-ink-2">
              Nous publions de nouveaux supports chaque mois. Dites-nous ce qu’il vous
              manque : c’est peut-être le prochain.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href={basePath} variant="outline">
                Tout afficher
              </ButtonLink>
              <ButtonLink href="/demande">Demander un support</ButtonLink>
            </div>
          </div>
        )}

        {footer ? <div className="mt-16">{footer}</div> : null}
      </section>
    </main>
  );
}
