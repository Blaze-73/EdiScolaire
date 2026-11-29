import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";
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

      <div className="shell relative grid items-center gap-12 pt-8 pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-14 lg:pb-24">
        <div className="lg:col-span-6 xl:col-span-6">
          <Reveal>
            <Eyebrow>Partenaire de l’enseignant(e) et de l’école</Eyebrow>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-display text-ink">
              Des supports qui <span className="mark-saffron">font la différence</span>, en
              classe.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lead text-ink-2">
              Le parascolaire est au cœur de notre mission. Nous accompagnons les
              enseignants et les écoles dans leur engagement pour la réussite des
              apprentissages — en français, du préscolaire au lycée.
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
              <Link
                href="/fiches"
                className={buttonClass({ variant: "outline", size: "lg" })}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Télécharger un extrait gratuit
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.78rem] text-ink-3">
              <li className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-ochre" aria-hidden="true" />
                Asilah, Maroc
              </li>
              <li aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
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
