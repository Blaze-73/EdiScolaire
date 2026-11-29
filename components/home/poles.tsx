import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section";
import { poles } from "@/content/taxonomy";

export function Poles() {
  return (
    <section aria-labelledby="poles-titre" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Nos ressources"
            title={
              <span id="poles-titre">
                Quatre pôles de ressources,{" "}
                <span className="italic">un espace de conseil</span>.
              </span>
            }
            lead="Votre abonnement vous donne accès à nos diverses ressources d’enseignement et de formation : des supports et des outils didactiques adaptés aux besoins et aux pratiques de classe."
          />
        </Reveal>

        <div className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {poles.map((pole, index) => (
            <Reveal key={pole.id} delay={index * 0.06}>
              <Link
                href={pole.href}
                className="group flex h-full flex-col justify-between gap-8 bg-paper px-6 py-8 transition-colors duration-300 hover:bg-paper-2"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-micro uppercase text-ink-3 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-3 transition-all duration-300 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-[1.28rem] leading-tight tracking-[-0.02em] text-ink">
                    {pole.label}
                  </h3>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-2">
                    {pole.description}
                  </p>
                </div>
                <p className="border-t border-line-soft pt-4 text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">
                  {pole.cycles}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-px grid gap-6 border border-line bg-saffron-3 px-6 py-8 md:grid-cols-12 md:items-center md:px-10">
            <div className="md:col-span-8">
              <p className="text-micro uppercase text-ink-3">Cinquième pôle</p>
              <h3 className="mt-3 font-display text-[1.5rem] leading-tight tracking-[-0.02em] text-ink md:text-[1.8rem]">
                Conseil &amp; accompagnement
              </h3>
              <p className="mt-2 max-w-2xl text-[0.92rem] leading-relaxed text-ink-2">
                Un espace dédié à l’évaluation de vos travaux, aux conseils personnalisés et à
                l’accompagnement pédagogique.
              </p>
            </div>
            <div className="md:col-span-4 md:justify-self-end">
              <Link
                href="/conseil"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[0.875rem] font-medium text-paper transition-colors hover:bg-sage"
              >
                Rencontrer votre consultant
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
