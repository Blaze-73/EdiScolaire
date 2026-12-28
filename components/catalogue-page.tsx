import type { ReactNode } from "react";
import { Search } from "lucide-react";
import { CatalogueFilters } from "@/components/catalogue-filters";
import { PageHeader } from "@/components/page-header";
import { ResourceCard } from "@/components/resource-card";
import { ResourceRow } from "@/components/resource-row";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import {
  cycles,
  domaines,
  ficheCategorie,
  ficheCategories,
  kinds,
} from "@/content/taxonomy";
import type { Cycle, Domaine, ResourceKind } from "@/content/types";
import { filterResources, levelsFor } from "@/lib/catalogue";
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
  recherche,
  allowedCycles,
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
  /** Valeur brute de l’URL : recherche libre sur le titre, le résumé, le niveau. */
  recherche?: string;
  /** Cycles proposés dans le filtre ; tous par défaut. */
  allowedCycles?: Cycle[];
  footer?: ReactNode;
}) {
  const availableNiveaux = await levelsFor({ kind, cycle });
  const selectedNiveau = availableNiveaux.includes(niveau ?? "") ? niveau : undefined;

  const all = await filterResources({ kind, cycle, domaine, niveau: selectedNiveau });
  const query = (recherche ?? "").trim();
  const needle = query.toLowerCase();
  const items = needle
    ? all.filter((resource) =>
        [
          resource.title,
          resource.summary,
          resource.niveau,
          resource.domaine ? domaines[resource.domaine] : "",
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle),
      )
    : all;

  const label = plural(items.length, kinds[kind].label.toLowerCase(), kinds[kind].plural.toLowerCase());
  const showFicheCategories = kind === "fiche" && cycle === "prescolaire";

  return (
    <main id="contenu">
      <PageHeader eyebrow={eyebrow} title={title} lead={lead}>
        <CatalogueFilters
          basePath={basePath}
          cycle={cycle}
          niveau={selectedNiveau}
          availableNiveaux={availableNiveaux}
          allowedCycles={allowedCycles}
        />

        <form
          action={basePath}
          method="get"
          role="search"
          className="mt-5 flex max-w-md items-center gap-2"
        >
          {cycle ? <input type="hidden" name="cycle" value={cycle} /> : null}
          {selectedNiveau ? <input type="hidden" name="niveau" value={selectedNiveau} /> : null}
          {domaine ? <input type="hidden" name="domaine" value={domaine} /> : null}
          <label htmlFor="catalogue-recherche" className="sr-only">
            Rechercher dans le catalogue
          </label>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-ink/25 bg-paper px-3.5 py-2 transition-colors focus-within:border-ochre dark:border-ink/35">
            <Search className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
            <input
              id="catalogue-recherche"
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Titre, niveau, mot-clé…"
              className="min-w-0 flex-1 bg-transparent text-[0.88rem] text-ink outline-none placeholder:text-ink-3"
            />
          </div>
          <button
            type="submit"
            className="shrink-0 rounded-full border border-ink/15 bg-ink px-4 py-2 text-[0.8rem] font-medium text-paper transition-colors hover:bg-ink/90"
          >
            Chercher
          </button>
        </form>
      </PageHeader>

      <section className="shell py-10 md:py-14">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h2 className="text-[0.8rem] font-normal text-ink-3">
            {items.length} {label}
            {cycle ? ` · ${cycles.find((item) => item.id === cycle)?.label}` : ""}
            {selectedNiveau ? ` · ${selectedNiveau}` : ""}
            {domaine ? ` · ${domaines[domaine]}` : ""}
            {query ? ` · « ${query} »` : ""}
          </h2>
          {query ? (
            <a
              href={basePath}
              className="text-[0.8rem] text-ink-2 underline decoration-line underline-offset-4 transition-colors hover:text-ink"
            >
              Effacer la recherche
            </a>
          ) : null}
        </div>

        {items.length ? (
          kind === "fiche" ? (
            showFicheCategories ? (
              <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-6">
                {ficheCategories.map((category) => {
                  const group = items.filter(
                    (resource) => ficheCategorie(resource) === category.id,
                  );
                  return (
                    <section
                      key={category.id}
                      aria-labelledby={`fiche-categorie-${category.id}`}
                    >
                      <div className="flex items-baseline justify-between gap-3 border-b border-line pb-2">
                        <h3
                          id={`fiche-categorie-${category.id}`}
                          className="font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-ink"
                        >
                          {category.label}
                        </h3>
                        <span className="shrink-0 text-[0.78rem] text-ink-3">
                          {group.length} {plural(group.length, "fiche", "fiches")}
                        </span>
                      </div>
                      {group.length ? (
                        <ul className="mt-4 grid gap-3">
                          {group.map((resource, index) => (
                            <li key={resource.slug}>
                              <Reveal delay={Math.min(index, 6) * 0.04}>
                                <ResourceRow resource={resource} />
                              </Reveal>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-4 text-[0.88rem] text-ink-2">
                          Aucune fiche pour l’instant.
                        </p>
                      )}
                    </section>
                  );
                })}
              </div>
            ) : (
              <ul className="mt-8 grid gap-3">
                {items.map((resource, index) => (
                  <li key={resource.slug}>
                    <Reveal delay={Math.min(index, 6) * 0.04}>
                      <ResourceRow resource={resource} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {items.map((resource, index) => (
                <Reveal key={resource.slug} delay={(index % 4) * 0.05}>
                  <ResourceCard resource={resource} />
                </Reveal>
              ))}
            </div>
          )
        ) : (
          <div className="mt-10 rounded-card border border-line bg-paper-2/50 px-6 py-14 text-center">
            <p className="font-display text-[1.3rem] text-ink">
              {query
                ? `Rien ne correspond à « ${query} ».`
                : cycle || domaine || selectedNiveau
                  ? "Rien ici pour ce filtre, pour le moment."
                  : "Rien n’est encore en ligne ici."}
            </p>
            <p className="mx-auto mt-2 max-w-md text-[0.9rem] text-ink-2">
              Nous publions de nouveaux supports chaque mois. Dites-nous ce qu’il vous
              manque : c’est peut-être le prochain.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {query || cycle || domaine || selectedNiveau ? (
                <ButtonLink href={basePath} variant="outline">
                  Tout afficher
                </ButtonLink>
              ) : null}
              <ButtonLink href="/demande">Demander un support</ButtonLink>
            </div>
          </div>
        )}

        {footer ? <div className="mt-16">{footer}</div> : null}
      </section>
    </main>
  );
}
