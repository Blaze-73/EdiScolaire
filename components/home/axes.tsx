import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";

const axes = [
  {
    number: "01",
    title: "Enrichissement du dispositif didactique",
    text: "Mettre à la disposition de l'enseignant(e) des supports et des outils didactiques ciblés, adaptés à ses besoins et à ses pratiques de classe.",
    items: [
      "Livrets de soutien par cycle et par matière",
      "Fiches méthode, évaluations et corrigés",
      "Séquences de découverte et de conceptualisation",
    ],
  },
  {
    number: "02",
    title: "Accompagnement pédagogique et formation",
    text: "Proposer des documents et des ressources de formation ciblés pour développer, renforcer et enrichir les compétences pédagogiques de l'enseignant(e).",
    items: [
      "Parcours de formation courts, applicables le lundi matin",
      "Grilles d'évaluation et outils de suivi",
      "Accompagnement de l'équipe pédagogique sur demande",
    ],
  },
];

export function Axes() {
  return (
    <section aria-labelledby="axes-titre" className="py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Comment nous vous accompagnons"
            title={
              <>
                Deux axes, un même objectif :{" "}
                <span className="italic">votre classe</span>.
              </>
            }
            lead="Nous n'ajoutons pas une charge de travail. Nous retirons une partie de la préparation, pour vous laisser l'essentiel : enseigner."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-0">
          {axes.map((axis, index) => (
            <Reveal
              key={axis.number}
              delay={index * 0.1}
              className={cn(
                "md:px-10",
                index === 0
                  ? "md:ps-0 md:border-e md:border-line"
                  : "md:pe-0 md:ps-10",
              )}
            >
              <div className="flex items-start gap-5">
                <span
                  aria-hidden="true"
                  className="font-display text-[2.6rem] leading-none font-medium tracking-[-0.04em] text-saffron-3"
                >
                  {axis.number}
                </span>
                <h3 className="mt-2 text-h3 text-ink" id={index === 0 ? "axes-titre" : undefined}>
                  {axis.title}
                </h3>
              </div>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-2">{axis.text}</p>
              <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                {axis.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.875rem] text-ink-2">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-saffron-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
