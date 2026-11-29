import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section";

const parcours = [
  {
    number: "Parcours 1",
    title: "Accompagner l’enfant",
    niveau: "Préscolaire · 9 modules",
    modules: [
      "Environnement enfant",
      "Besoins enfant",
      "Rôles de l’adulte : parents, éducatrice",
      "Profils enfant",
      "Les 3 moteurs enfant",
      "Activités // moteurs enfant",
      "Animation activités",
      "Bons comportements éducatrice",
      "Comportements à éviter",
    ],
  },
  {
    number: "Parcours 2",
    title: "Animer la leçon",
    niveau: "Tous niveaux · 5 modules",
    modules: [
      "Les 3 étapes leçon",
      "Techniques d’animation d’activité",
      "Les tâches : leurs valeurs",
      "Types de tâches : leurs valeurs",
      "Acquisition savoir / compétence",
    ],
  },
];

export function ProgrammeFormation() {
  return (
    <section aria-labelledby="programme-titre" className="border-t border-line pt-16">
      <Reveal>
        <SectionHeading
          eyebrow="Programme de formation"
          title={
            <span id="programme-titre">
              Deux parcours, <span className="italic">quatorze modules</span>.
            </span>
          }
          lead="Des leçons pour actualiser, consolider et enrichir vos connaissances théoriques et pratiques. Chaque module se lit seul, et s’utilise aussi comme support de formation en groupe."
        />
      </Reveal>

      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-0">
        {parcours.map((item, index) => (
          <Reveal
            key={item.number}
            delay={index * 0.08}
            className={
              index === 0
                ? "md:pe-10 md:border-e md:border-line"
                : "md:ps-10"
            }
          >
            <p className="text-micro uppercase text-ink-3">{item.number}</p>
            <h3 className="mt-3 font-display text-[1.55rem] leading-tight tracking-[-0.02em] text-ink">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[0.82rem] text-ink-3">{item.niveau}</p>

            <ol className="mt-6 space-y-0 border-t border-line">
              {item.modules.map((module, moduleIndex) => (
                <li
                  key={module}
                  className="flex gap-4 border-b border-line-soft py-3 text-[0.88rem] text-ink-2"
                >
                  <span
                    aria-hidden="true"
                    className="w-5 shrink-0 pt-px text-[0.72rem] text-ink-3 tabular-nums"
                  >
                    {String(moduleIndex + 1).padStart(2, "0")}
                  </span>
                  {module}
                </li>
              ))}
            </ol>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
