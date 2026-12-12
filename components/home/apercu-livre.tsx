import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";

/**
 * Aperçu du vrai document : la page 1 devant, la page 2 derrière.
 * Les images viennent du PDF envoyé par l'école (documents/*.pdf).
 */
const PAGES = {
  first: "/images/pages/lettre-a-1.jpg",
  second: "/images/pages/lettre-a-2.jpg",
};

export function ApercuLivre() {
  return (
    <section
      aria-labelledby="apercu-titre"
      className="relative overflow-hidden border-y border-line bg-paper-2/40 py-16 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(80%_100%_at_50%_0%,color-mix(in_oklch,var(--color-saffron)_20%,transparent),transparent_70%)]"
      />

      <div className="shell relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <Reveal>
          <p className="text-micro font-semibold uppercase text-ochre">Avant l’abonnement</p>
          <h2
            id="apercu-titre"
            className="mt-4 max-w-[24ch] font-display text-h2 text-ink max-sm:max-w-none"
          >
            Feuilletez une fiche, page par page.
          </h2>
          <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink-2">
            Voici « La lettre a — lecture du code », niveau 1. La première page devant,
            la seconde derrière : les exercices de reconnaissance, de connaissance et de
            réemploi, tels que vos élèves les reçoivent.
          </p>

          <ul className="mt-6 grid gap-2.5 text-[0.9rem] text-ink-2">
            {[
              "Écouter, montrer, entourer la lettre a.",
              "Lire les syllabes et les mots illustrés.",
              "Un petit jeu pour finir la séance.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-2"
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <ButtonLink
              href="/fiches/lettre-a-lecture-du-code-niveau-1"
              size="lg"
              className="group"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Voir la fiche
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
            <ButtonLink href="/abonnement" variant="outline" size="lg">
              Découvrir l’abonnement
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="group relative mx-auto w-[min(78vw,20rem)] py-4 sm:w-[21rem] lg:w-[22rem]">
            {/* Page 2, derrière : elle glisse au survol. */}
            <div className="absolute inset-x-0 top-4 origin-bottom-left rotate-[3.5deg] translate-x-3 transition-transform duration-700 ease-out-quart group-hover:rotate-[6deg] motion-reduce:transition-none">
              <Image
                src={PAGES.second}
                alt="Deuxième page de la fiche : les exercices de reconnaissance et de connaissance de la lettre a."
                width={1406}
                height={1988}
                sizes="(min-width: 1024px) 22rem, 78vw"
                className="h-auto w-full rounded-[3px] border border-ink/10 shadow-[0_18px_36px_-24px_rgba(18,33,31,0.6)]"
              />
            </div>

            {/* Page 1, devant. */}
            <div className="relative -rotate-[1.5deg] transition-transform duration-700 ease-out-quart group-hover:-translate-y-1 group-hover:rotate-0 motion-reduce:transition-none">
              <Image
                src={PAGES.first}
                alt="Première page de la fiche : la lettre a en majuscule et en minuscule, avec des mots illustrés."
                width={1406}
                height={1988}
                sizes="(min-width: 1024px) 22rem, 78vw"
                className="h-auto w-full rounded-[3px] border border-ink/10 shadow-[0_2px_3px_rgba(18,33,31,0.12),0_18px_30px_-18px_rgba(18,33,31,0.5),0_40px_60px_-40px_rgba(18,33,31,0.55)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 start-0 w-[6px] rounded-s-[3px] bg-gradient-to-r from-ink/25 to-transparent"
              />
            </div>

            <p className="mt-6 text-center text-[0.78rem] text-ink-3">
              2 pages · 1re année primaire ·{" "}
              <Link
                href="/fiches"
                className="text-ink underline decoration-saffron-2/60 underline-offset-4 transition-colors hover:decoration-saffron-2"
              >
                toutes les fiches
              </Link>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
