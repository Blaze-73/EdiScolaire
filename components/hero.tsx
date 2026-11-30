import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroStack } from "@/components/hero-stack";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/ui/section";
import { buttonClass } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-52 end-[-18%] h-[42rem] w-[42rem] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, var(--color-saffron-3) 0%, transparent 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] ruled opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="shell relative grid items-center gap-12 pt-3 pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-5 lg:pb-24">
        <div className="lg:col-span-6 xl:col-span-6">
          <Reveal>
            <Eyebrow className="text-[0.8rem] tracking-[0.15em] md:text-[0.86rem]">
              Partenaire de l’enseignant(e) et de l’école
            </Eyebrow>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative mt-7 overflow-hidden rounded-[1.25rem] border border-ink/10 bg-gradient-to-br from-paper-2/70 via-paper/50 to-paper-3/35 px-5 py-6 md:px-7 md:py-8">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 start-0 w-[3px] bg-saffron-2"
              />
              <p className="flex items-center gap-2.5 text-micro uppercase text-ochre">
                <span aria-hidden="true" className="h-px w-5 bg-ochre/50" />
                Notre objectif
              </p>
              <h1 className="mt-4 text-[clamp(1.58rem,1rem+1.85vw,2.4rem)] leading-[1.12] tracking-[-0.03em] text-ink">
                Accompagner l’enseignant
                <span className="mt-1.5 block text-ink-2">
                  pour optimiser ses prestations <span className="mark-saffron">en classe</span>.
                </span>
              </h1>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-lead text-ink-2">
              Le parascolaire constitue une dimension incontournable du processus
              d’enseignement-apprentissage.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 max-w-xl border-s-2 border-saffron-2/70 ps-4 font-display text-[1.02rem] leading-snug tracking-[-0.01em] text-ink italic">
              Nous sommes à vos côtés. Nous sommes à votre écoute.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/abonnement" className={buttonClass({ size: "lg" })}>
                Découvrir l’abonnement
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.78rem] text-ink-3">
              <li>PDF prêts à imprimer</li>
              <li aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
              <li>Nouveautés chaque mois</li>
            </ul>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <HeroStack />
        </div>
      </div>
    </section>
  );
}
