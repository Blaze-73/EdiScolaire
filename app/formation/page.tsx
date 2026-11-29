import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CataloguePage } from "@/components/catalogue-page";
import { ButtonLink } from "@/components/ui/button";
import { ProgrammeFormation } from "@/components/programme-formation";

export const metadata: Metadata = {
  title: "Formation — actualiser et enrichir vos pratiques",
  description:
    "Des leçons pour actualiser, consolider et enrichir vos connaissances théoriques et pratiques. Exploitables individuellement ou comme supports de formation en groupe.",
  alternates: { canonical: "/formation" },
};

export default function FormationPage() {
  return (
    <CataloguePage
      kind="formation"
      eyebrow="Formation"
      title="Des leçons pour actualiser, consolider et enrichir vos pratiques."
      lead="Des leçons exploitables individuellement, ou utilisables comme supports de formation en groupe. Deux parcours structurés, pensés pour l’enseignant(e) et l’école."
      basePath="/formation"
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
