import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { Parallax } from "@/components/parallax";

/**
 * Aperçu du vrai document : la page 1 devant, la page 2 derrière.
 * Les images viennent du PDF « APERCU SITE » (fiche de la lettre m).
 */
const PAGES = {
  first: "/images/pages/lettre-m-1.jpg",
  second: "/images/pages/lettre-m-2.jpg",
};

export function ApercuLivre() {
  return (
    <section
      aria-labelledby="apercu-titre"
      className="relative overflow-hidden border-y border-line bg-paper-2/40 py-12 md:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(80%_100%_at_50%_0%,color-mix(in_oklch,var(--color-saffron)_20%,transparent),transparent_70%)]"
      />

      <div className="shell relative flex flex-col items-center">
        <Reveal>
          <h2
            id="apercu-titre"
            className="text-center font-display text-h2 text-ink"
          >
            Feuilletez un support, page par page.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 w-full md:mt-10">
          <Parallax speed={34}>
            <div className="group relative mx-auto w-[min(70vw,18rem)] py-4 sm:w-[21rem] lg:w-[22rem]">
              {/* Page 2, derrière : elle glisse au survol. */}
              <div className="absolute inset-x-0 top-3 origin-bottom-left rotate-[2deg] translate-x-1 transition-transform duration-700 ease-out-quart group-hover:rotate-[5deg] sm:top-4 sm:translate-x-3 sm:rotate-[3.5deg] sm:group-hover:rotate-[6deg] motion-reduce:transition-none">
                <Image
                  src={PAGES.second}
                  alt="Deuxième page de la fiche sur la lettre m : les exercices et les syllabes."
                  width={588}
                  height={846}
                  sizes="(min-width: 1024px) 22rem, (min-width: 640px) 21rem, 70vw"
                  className="h-auto w-full rounded-[3px] border border-ink/10 shadow-[0_18px_36px_-24px_rgba(18,33,31,0.6)]"
                />
              </div>

              {/* Page 1, devant. */}
              <div className="relative -rotate-[1.5deg] transition-transform duration-700 ease-out-quart group-hover:-translate-y-1 group-hover:rotate-0 motion-reduce:transition-none">
                <Image
                  src={PAGES.first}
                  alt="Première page de la fiche sur la lettre m : la leçon et les mots illustrés."
                  width={594}
                  height={842}
                  sizes="(min-width: 1024px) 22rem, (min-width: 640px) 21rem, 70vw"
                  className="h-auto w-full rounded-[3px] border border-ink/10 shadow-[0_2px_3px_rgba(18,33,31,0.12),0_18px_30px_-18px_rgba(18,33,31,0.5),0_40px_60px_-40px_rgba(18,33,31,0.55)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 start-0 w-[6px] rounded-s-[3px] bg-gradient-to-r from-ink/25 to-transparent"
                />
              </div>
            </div>
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
