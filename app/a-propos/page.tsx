import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Qui sommes-nous : une structure éditoriale installée à Asilah, qui écrit pour les enseignants de français et les établissements marocains, du préscolaire au lycée.",
  alternates: { canonical: "/a-propos" },
};

const facts = [
  { label: "Implantation", value: "Asilah, Maroc" },
  { label: "Cycles couverts", value: "Préscolaire → Lycée" },
  { label: "Formats", value: "PDF, un fichier par support" },
  { label: "Public", value: "Enseignants & écoles" },
];

export default function AProposPage() {
  return (
    <main id="contenu">
      <PageHeader
        eyebrow="À propos"
        title="Une maison d’édition pédagogique, à taille humaine."
        lead="EdiScolaire conçoit des supports pour la classe — et accompagne ceux qui les utilisent."
      />

      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <Eyebrow>Notre histoire</Eyebrow>
              <p className="mt-4 font-display text-[1.5rem] leading-tight tracking-[-0.02em] text-ink">
                « Partenaire de l’enseignant(e) et de l’école » n’est pas un
                slogan. C’est une définition du métier.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal delay={0.08}>
              <p className="text-lead text-ink-2">
                Nous sommes installés à {site.city}, et nous écrivons pour la classe
                marocaine. Notre catalogue tient en quatre objets : le livret, la fiche, le
                document d’exploitation, la formation. Aucun ne sort sans avoir été relu, ni
                sans avoir été testé sur le terrain.
              </p>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-2">
                Notre travail part toujours de la même question : qu’est-ce qui manque
                réellement à l’enseignant, lundi matin, devant sa classe{"\u00A0"}? C’est cette
                question qui détermine ce que nous écrivons — et ce que nous refusons
                d’écrire.
              </p>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-2">
                Nous écrivons avec des enseignants en exercice et ajustons le catalogue à
                partir de leurs retours. Un livret n’est jamais terminé : il s’améliore à
                chaque utilisation.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-micro uppercase text-ink-3">{fact.label}</dt>
                    <dd className="mt-1.5 font-display text-[1.05rem] tracking-[-0.01em] text-ink">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-12 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/notre-approche" size="lg">
                  Notre approche
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline" size="lg">
                  Nous écrire
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
