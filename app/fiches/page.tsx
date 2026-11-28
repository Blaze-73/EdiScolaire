import type { Metadata } from "next";
import { ArrowRight, Download } from "lucide-react";
import { CataloguePage } from "@/components/catalogue-page";
import { ButtonLink } from "@/components/ui/button";
import { cycles } from "@/content/taxonomy";
import type { Cycle, Matiere } from "@/content/types";
import { uniqueMatieres } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Fiches — extraits gratuits et fiches méthode",
  description:
    "Fiches pédagogiques prêtes à imprimer : méthode, évaluations, jeux de révision. Des extraits gratuits pour juger la qualité avant de s'abonner.",
  alternates: { canonical: "/fiches" },
};

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function FichesPage({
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
  const matiere = uniqueMatieres("fiche").includes(matiereParam as Matiere)
    ? (matiereParam as Matiere)
    : undefined;

  return (
    <CataloguePage
      kind="fiche"
      eyebrow="Fiches"
      title="Des fiches gratuites, vraiment utilisables en classe."
      lead="Pas un aperçu publicitaire : une fiche complète, avec ses exercices et ses corrigés. Prenez-en trois, testez-les avec vos élèves, puis décidez."
      basePath="/fiches"
      cycle={cycle}
      matiere={matiere}
      footer={
        <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-saffron-3 px-6 py-8 md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-micro uppercase text-ink-3">Extraits gratuits</p>
            <p className="mt-2 font-display text-[1.5rem] leading-tight tracking-[-0.02em] text-ink">
              Envie de la bibliothèque complète ?
            </p>
            <p className="mt-2 max-w-lg text-[0.9rem] text-ink-2">
              L&apos;abonnement ouvre les livrets complets, les séquences et les formations.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href="/abonnement" size="lg">
              S&apos;abonner
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/librairie" variant="outline" size="lg">
              <Download className="h-4 w-4" aria-hidden="true" />
              Librairie
            </ButtonLink>
          </div>
        </div>
      }
    />
  );
}
