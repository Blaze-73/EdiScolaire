import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow, SectionHeading } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Notre approche",
  description:
    "Accompagner l'enseignant, pas le remplacer : enrichir le dispositif didactique et développer les compétences pédagogiques, deux axes complémentaires.",
  alternates: { canonical: "/notre-approche" },
};

const principles = [
  {
    title: "La classe d'abord",
    text: "Un support qui ne tient pas dans une séance de 45 minutes ne sert à rien. Chaque document est calibré pour le temps réel dont vous disposez.",
  },
  {
    title: "Rien d'inutile",
    text: "Pas de page de remplissage, pas de théorie décorative. Si une activité ne fait pas apprendre, elle ne reste pas dans le livret.",
  },
  {
    title: "Le langage des enseignants",
    text: "Nous écrivons comme on parle en salle des profs : objectifs clairs, consignes directes, corrigés exploitables.",
  },
  {
    title: "Un partenariat, pas une vente",
    text: "Vos retours orientent ce que nous produisons le mois suivant. C'est ainsi qu'un catalogue reste utile.",
  },
];

export default function NotreApprochePage() {
  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Notre approche"
        title="Accompagner l'enseignant, pas le remplacer."
        lead="Nous croyons qu'une prestation de qualité en classe repose sur deux choses : des supports ciblés, et des enseignants dont les compétences sont continuellement développées."
      />

      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <Eyebrow>Notre objectif</Eyebrow>
              <p className="mt-4 font-display text-[1.6rem] leading-tight tracking-[-0.02em] text-ink">
                Optimiser vos prestations en classe, sans alourdir votre travail.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <Reveal delay={0.08}>
              <p className="dropcap text-lead text-ink-2">
                EdiScolaire est né d&apos;un constat simple : les enseignants n&apos;ont pas
                besoin de plus de ressources. Ils ont besoin des bonnes ressources, au bon
                moment, dans un format qu&apos;ils peuvent utiliser immédiatement. Nous
                accompagnons les enseignants et les écoles dans leur engagement pour la
                réussite des apprentissages — avec des livrets, des fiches, des séquences et
                des formations qui s&apos;insèrent dans la réalité de la classe marocaine.
              </p>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-2">
                Notre travail se situe au carrefour du parascolaire et de la formation continue.
                Le parascolaire consolide, remédie, réajuste. La formation continue outille
                l&apos;enseignant pour qu&apos;il fasse mieux, avec moins d&apos;effort de
                préparation. Les deux ensemble, c&apos;est ce qui fait bouger les résultats.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="grain bg-ink py-16 text-paper md:py-24">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow inverted>Deux axes</Eyebrow>
            <h2 className="mt-4 text-h2 text-paper">Ce que nous faisons, concrètement.</h2>
          </div>

          <div className="md:col-span-7 md:col-start-6 md:space-y-12">
            <div>
              <p className="font-display text-[2.4rem] leading-none text-saffron/50">01</p>
              <h3 className="mt-3 font-display text-[1.4rem] tracking-[-0.02em] text-paper">
                Enrichissement du dispositif didactique
              </h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-paper/70">
                Mettre à la disposition de l&apos;enseignant(e) des supports et des outils
                didactiques ciblés, adaptés à ses besoins et à ses pratiques de classe. Livrets
                de soutien, fiches méthode, évaluations, séquences de découverte et de
                conceptualisation.
              </p>
            </div>
            <div>
              <p className="font-display text-[2.4rem] leading-none text-saffron/50">02</p>
              <h3 className="mt-3 font-display text-[1.4rem] tracking-[-0.02em] text-paper">
                Accompagnement pédagogique et formation
              </h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-paper/70">
                Proposer des documents et des ressources de formation ciblés pour développer,
                renforcer et enrichir les compétences pédagogiques de l&apos;enseignant(e) :
                différenciation, évaluation formative, gestion de classe.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Nos principes"
              title="Quatre règles que nous ne négocions pas."
            />
          </Reveal>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.06}>
                <div className="border-t border-line pt-5">
                  <h3 className="text-h3 text-ink">{principle.title}</h3>
                  <p className="mt-2.5 max-w-md text-[0.9rem] leading-relaxed text-ink-2">
                    {principle.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell pb-20">
        <Reveal>
          <figure className="border-s-2 border-saffron ps-6 md:ps-10">
            <blockquote className="font-display text-[1.5rem] leading-snug tracking-[-0.02em] text-ink md:text-[2rem]">
              « Un enseignant bien outillé ne travaille pas plus. Il travaille mieux — et ses
              élèves le sentent dès la première séance. »
            </blockquote>
            <figcaption className="mt-4 text-[0.8rem] uppercase tracking-[0.12em] text-ink-3">
              La direction pédagogique — EdiScolaire
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-14 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/abonnement" size="lg">
              Voir l&apos;abonnement
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/fiches" variant="outline" size="lg">
              Télécharger un extrait
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
