import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CataloguePage } from "@/components/catalogue-page";
import { ButtonLink } from "@/components/ui/button";
import { cycles } from "@/content/taxonomy";
import type { Cycle, Matiere } from "@/content/types";
import { uniqueMatieres } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Cours — séquences de découverte et de conceptualisation",
  description:
    "Séquences complètes de découverte et de conceptualisation, du préscolaire au lycée : objectifs, déroulé, matériel, évaluation.",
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
  const matiereParam = first(params.matiere);

  const cycle = cycles.some((item) => item.id === cycleParam)
    ? (cycleParam as Cycle)
    : undefined;
  const matiere = uniqueMatieres("cours").includes(matiereParam as Matiere)
    ? (matiereParam as Matiere)
    : undefined;

  return (
    <CataloguePage
      kind="cours"
      eyebrow="Cours"
      title="Des séquences de découverte et de conceptualisation."
      lead="Le déroulé complet, séance par séance : situation de départ, manipulation, institutionnalisation, évaluation. Vous adaptez à votre classe, sans repartir de zéro."
      basePath="/cours"
      cycle={cycle}
      matiere={matiere}
      footer={
        <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink px-6 py-8 text-paper md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-micro uppercase text-paper/50">Abonnement</p>
            <p className="mt-2 font-display text-[1.5rem] leading-tight tracking-[-0.02em]">
              Toutes les séquences sont incluses dans l&apos;abonnement.
            </p>
          </div>
          <ButtonLink href="/abonnement" variant="light" size="lg" className="shrink-0">
            Voir l&apos;abonnement
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      }
    />
  );
}
