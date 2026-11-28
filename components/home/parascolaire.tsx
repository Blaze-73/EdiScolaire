import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/ui/section";

const pillars = [
  {
    title: "Consolider les acquis",
    text: "Des exercices qui reprennent la notion autrement, pour ancrer ce qui a été vu en classe.",
  },
  {
    title: "Remédier aux difficultés",
    text: "Des supports ciblés sur les erreurs fréquentes, avec une progression pensée pour rattraper sans décrocher.",
  },
  {
    title: "Réajuster les apprentissages",
    text: "Des évaluations courtes qui montrent ce qui est acquis, ce qui résiste, et ce qu'il faut reprendre.",
  },
];

export function Parascolaire() {
  return (
    <section aria-labelledby="parascolaire-titre" className="grain bg-ink text-paper">
      <div className="shell grid gap-12 py-20 md:grid-cols-12 md:gap-8 md:py-28">
        <div className="md:col-span-5">
          <Reveal>
            <Eyebrow inverted>Notre mission</Eyebrow>
            <h2 id="parascolaire-titre" className="mt-5 text-h2 text-paper">
              Le parascolaire, <span className="italic text-saffron">au cœur</span> de notre
              mission.
            </h2>
            <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-paper/65">
              Une prestation de qualité en classe repose sur des supports ciblés, riches et
              variés — et sur des enseignants dont les compétences sont continuellement
              développées et renforcées.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal delay={0.1}>
            <p className="text-lead text-paper/80">
              Le parascolaire constitue une dimension incontournable du processus
              d&apos;enseignement-apprentissage. Il permet de consolider les acquis, de
              remédier aux difficultés et de réajuster les apprentissages en fonction des
              besoins des élèves.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-px bg-paper/15">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={0.15 + index * 0.07}>
                <div className="flex gap-5 bg-ink px-1 py-5 md:px-0">
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 pt-0.5 font-sans text-micro text-saffron tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.05rem] tracking-[-0.01em] text-paper">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-paper/60">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
