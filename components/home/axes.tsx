import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";

const axes = [
  {
    number: "01",
    title: "L’enrichissement du dispositif didactique",
    text: "Des documents ciblés, prêts à l’emploi, qui épousent un niveau et un domaine précis plutôt que de rester dans le général.",
    items: [
      "Livrets de soutien par cycle et par domaine du français",
      "Posters, cartes et fiches à photocopier",
      "Documents d’exploitation pour l’entraînement et les projets",
    ],
  },
  {
    number: "02",
    title: "L’accompagnement pédagogique et la formation",
    text: "Pour des enseignants qui continuent d’apprendre : des ressources de formation ciblées, à lire seul ou à travailler en groupe.",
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
            lead="Nous n’ajoutons pas une charge de travail : nous en retirons une partie — celle de la préparation. C’est du temps rendu à vos élèves."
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
      </div>
    </section>
  );
}
