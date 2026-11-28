import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CataloguePage } from "@/components/catalogue-page";
import { ButtonLink } from "@/components/ui/button";
import { cycles } from "@/content/taxonomy";
import type { Cycle, Matiere } from "@/content/types";
import { uniqueMatieres } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Formation — développer les compétences pédagogiques",
  description:
    "Parcours de formation courts pour enseignants : différenciation, évaluation formative, gestion de classe. Des outils applicables dès la semaine suivante.",
  alternates: { canonical: "/formation" },
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function FormationPage({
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
  const matiere = uniqueMatieres("formation").includes(matiereParam as Matiere)
    ? (matiereParam as Matiere)
    : undefined;

  return (
    <CataloguePage
      kind="formation"
      eyebrow="Formation"
      title="Des formations qui changent le lundi matin."
      lead="Pas de théorie hors sol : des ateliers courts, des grilles réutilisables, des gestes professionnels que vous pouvez essayer dès la séance suivante."
      basePath="/formation"
      cycle={cycle}
      matiere={matiere}
      footer={
        <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink px-6 py-8 text-paper md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-micro uppercase text-paper/50">Écoles</p>
            <p className="mt-2 font-display text-[1.5rem] leading-tight tracking-[-0.02em]">
              Formez toute votre équipe, pas seulement un enseignant.
            </p>
            <p className="mt-2 max-w-lg text-[0.9rem] text-paper/65">
              L&apos;abonnement école inclut les formations et une réunion pédagogique annuelle.
            </p>
          </div>
          <ButtonLink href="/ecoles" variant="light" size="lg" className="shrink-0">
            Offre établissement
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      }
    />
  );
}
