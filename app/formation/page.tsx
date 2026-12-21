import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CataloguePage } from "@/components/catalogue-page";
import { ButtonLink } from "@/components/ui/button";
import { ProgrammeFormation } from "@/components/programme-formation";
import { cycles } from "@/content/taxonomy";
import type { Cycle, Domaine } from "@/content/types";
import { uniqueDomaines } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Formation : actualiser et enrichir vos pratiques",
  description:
    "Des parcours à lire seul ou à animer en équipe : actualiser ses connaissances et affiner ses gestes professionnels, du préscolaire au collège.",
  alternates: { canonical: "/formation" },
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

/** La formation ne couvre pas le lycée (voir les pastilles du pôle). */
const FORMATION_CYCLES: Cycle[] = ["prescolaire", "primaire", "college"];

export default async function FormationPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const cycleParam = first(params.cycle);
  const domaineParam = first(params.domaine);
  const niveauParam = first(params.niveau);

  const cycle = FORMATION_CYCLES.includes(cycleParam as Cycle)
    ? (cycleParam as Cycle)
    : undefined;
  const domaine = (await uniqueDomaines("formation")).includes(domaineParam as Domaine)
    ? (domaineParam as Domaine)
    : undefined;

  return (
    <CataloguePage
      kind="formation"
      eyebrow="Formation"
      title="Des leçons pour la pratique, pas pour la théorie."
      lead="Des leçons qui se lisent seules et s’animent aussi en groupe, du préscolaire au collège."
      basePath="/formation"
      cycle={cycle}
      domaine={domaine}
      niveau={niveauParam}
      recherche={first(params.q)}
      allowedCycles={FORMATION_CYCLES}
      footer={
        <>
          <ProgrammeFormation />
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink px-6 py-8 text-paper md:flex-row md:items-center md:px-10">
            <div>
              <p className="text-micro uppercase text-paper/50">Écoles</p>
              <p className="mt-2 font-display text-[1.5rem] leading-tight tracking-[-0.02em]">
                Formez toute votre équipe, pas seulement un enseignant.
              </p>
              <p className="mt-2 max-w-lg text-[0.9rem] text-paper/65">
                L’abonnement école inclut les formations et une réunion pédagogique
                annuelle.
              </p>
            </div>
            <ButtonLink href="/ecoles" variant="light" size="lg" className="shrink-0">
              Offre établissement
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </>
      }
    />
  );
}
