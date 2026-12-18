import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CataloguePage } from "@/components/catalogue-page";
import { ButtonLink } from "@/components/ui/button";
import { cycles } from "@/content/taxonomy";
import type { Cycle, Domaine } from "@/content/types";
import { uniqueDomaines } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Documents d’exploitation : supports pour la classe",
  description:
    "Entraînement, projets, ateliers : des documents prêts à photocopier pour faire travailler le français autrement, en classe ou en autonomie.",
  alternates: { canonical: "/cours" },
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function CoursPage({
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
  const domaine = (await uniqueDomaines("cours")).includes(domaineParam as Domaine)
    ? (domaineParam as Domaine)
    : undefined;

  return (
    <CataloguePage
      kind="cours"
      eyebrow="Documents d’exploitation"
      title="Faire travailler le français autrement."
      lead="Situations de départ, exercices gradués, grilles de relecture : vous adaptez à votre classe sans repartir de zéro."
      basePath="/cours"
      cycle={cycle}
      domaine={domaine}
      niveau={niveauParam}
      recherche={first(params.q)}
      footer={
        <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink px-6 py-8 text-paper md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-micro uppercase text-paper/50">Abonnement</p>
            <p className="mt-2 font-display text-[1.5rem] leading-tight tracking-[-0.02em]">
              Tous les documents d’exploitation sont inclus dans l’abonnement.
            </p>
          </div>
          <ButtonLink href="/abonnement" variant="light" size="lg" className="shrink-0">
            Voir l’abonnement
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      }
    />
  );
}
