import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";

const axes = [
  {
    number: "01",
    title: "L’enrichissement du dispositif didactique",
    text: "Pour une prestation de qualité en classe : mettre à la disposition de l’enseignant(e) des supports et des outils didactiques ciblés, adaptés à ses besoins et à ses pratiques.",
    items: [
      "Livrets de soutien par cycle et par domaine du français",
      "Fiches de leçons, posters éducatifs et cartes",
      "Documents d’exploitation pour l’entraînement et les projets",
    ],
  },
  {
    number: "02",
    title: "L’accompagnement pédagogique et la formation",
    text: "Pour des enseignants aux compétences continuellement développées et renforcées : des documents et des ressources de formation ciblés.",
    items: [
      "Parcours de formation structurés, applicables dès la semaine suivante",
      "Grilles d’évaluation et outils de suivi",
      "Conseil et accompagnement de l’équipe pédagogique",
    ],
  },
];

export function Axes() {
  return (
    <section aria-labelledby="axes-titre" className="py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Notre action d’accompagnement"
            title={
              <span id="axes-titre">
                Deux axes, un même objectif :{" "}
                <span className="italic">votre classe</span>.
              </span>
            }
            lead="Notre objectif : accompagner l’enseignant pour optimiser ses prestations en classe. Nous n’ajoutons pas une charge de travail — nous retirons une partie de la préparation."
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
                  className="font-display text-[2.6rem] leading-none font-medium tracking-[-0.04em] text-ochre/80"
                >
                  {axis.number}
                </span>
                <h3 className="mt-2 text-h3 text-ink">{axis.title}</h3>
              </div>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-2">{axis.text}</p>
              <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                {axis.items.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.875rem] text-ink-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-saffron-2"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-16 max-w-2xl border-t border-line pt-8 font-display text-[1.15rem] leading-snug tracking-[-0.01em] text-ink md:text-[1.3rem]">
            « Nous accompagnons les enseignants et les écoles dans leur engagement pour la
            réussite des apprentissages. »
          </p>
        </Reveal>
      </div>
    </section>
  );
}
