import Image from "next/image";
import { Reveal } from "@/components/reveal";

/**
 * Quatre exemples réels tirés de « APERCU SITE » : fiche enseignant(e),
 * fiche élève, document d’exploitation et formation.
 */
const PAGE_SHADOW =
  "shadow-[0_2px_3px_rgba(18,33,31,0.12),0_14px_26px_-18px_rgba(18,33,31,0.55)]";

const EXAMPLES = [
  {
    id: "fiche-enseignant",
    label: "Fiche enseignant(e)",
    title: "La lettre m : lecture du code · Niveau 2",
    image: {
      src: "/images/pages/apercu-fiche-enseignant.jpg",
      width: 594,
      height: 842,
      alt: "Fiche enseignant sur la lettre m : objectif, mots illustrés et exercices de lecture de syllabes.",
    },
  },
  {
    id: "fiche-eleve",
    label: "Fiche élève",
    title: "La lettre m : les syllabes · Niveau 2",
    image: {
      src: "/images/pages/apercu-fiche-eleve.jpg",
      width: 588,
      height: 846,
      alt: "Fiche élève sur la lettre m : exercices à compléter, de la reconnaissance des mots aux syllabes.",
    },
  },
  {
    id: "document",
    label: "Document d’exploitation",
    title: "Les nombres de 1 à 9",
    image: {
      src: "/images/pages/apercu-document.jpg",
      width: 793,
      height: 673,
      alt: "Document d’exploitation : neuf cartes illustrées et numérotées de 1 à 9.",
    },
  },
] as const;

const FORMATION = {
  label: "Formation",
  title: "Préscolaire : connaître les besoins de l’enfant",
  pages: [
    {
      src: "/images/pages/apercu-formation-1.jpg",
      width: 791,
      height: 1120,
      alt: "Page de formation : connaître d’abord les besoins de l’enfant.",
      className: "h-[12.5rem] sm:h-[15rem]",
    },
    {
      src: "/images/pages/apercu-formation-2.jpg",
      width: 790,
      height: 1121,
      alt: "Page de formation : parlons de ces besoins, avec les familles de besoins.",
      className: "h-[7.5rem] sm:h-[9.25rem]",
    },
    {
      src: "/images/pages/apercu-formation-3.jpg",
      width: 252,
      height: 348,
      alt: "Extrait de formation : les trois moteurs de l’enfant.",
      className: "h-[4.5rem] sm:h-[5.75rem]",
    },
    {
      src: "/images/pages/apercu-formation-4.jpg",
      width: 326,
      height: 349,
      alt: "Extrait de formation : l’imagination, le jeu et l’imitation.",
      className: "h-[5rem] sm:h-[6rem]",
    },
  ],
} as const;

function Page({
  src,
  width,
  height,
  alt,
  className = "",
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(min-width: 640px) 32vw, 90vw"
      className={`w-auto rounded-[3px] border border-ink/10 bg-white ${PAGE_SHADOW} ${className}`}
    />
  );
}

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

      <div className="shell relative">
        <Reveal>
          <h2
            id="apercu-titre"
            className="text-center font-display text-h2 text-ink"
          >
            Feuilletez un support, page par page.
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 md:gap-6">
          {EXAMPLES.map((example, index) => (
            <Reveal key={example.id} delay={index * 0.05} className="h-full">
              <article className="flex h-full flex-col rounded-card border border-line bg-paper p-4 shadow-card sm:p-5">
                <header className="max-sm:text-center">
                  <p className="text-micro font-semibold uppercase text-ink-2">
                    {example.label}
                  </p>
                  <h3 className="mt-1.5 font-display text-[1.08rem] leading-snug tracking-[-0.01em] text-ink">
                    {example.title}
                  </h3>
                </header>
                <div className="mt-4 flex min-h-[0] flex-1 items-center justify-center rounded-[0.85rem] border border-line-soft bg-paper-2/60 p-3">
                  <Page
                    src={example.image.src}
                    width={example.image.width}
                    height={example.image.height}
                    alt={example.image.alt}
                    className="h-[12.5rem] sm:h-[15rem]"
                  />
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.15} className="h-full">
            <article className="flex h-full flex-col rounded-card border border-line bg-paper p-4 shadow-card sm:p-5">
              <header className="max-sm:text-center">
                <p className="text-micro font-semibold uppercase text-ink-2">
                  {FORMATION.label}
                </p>
                <h3 className="mt-1.5 font-display text-[1.08rem] leading-snug tracking-[-0.01em] text-ink">
                  {FORMATION.title}
                </h3>
              </header>
              <div className="mt-4 flex min-h-[0] flex-1 items-center justify-center gap-1.5 rounded-[0.85rem] border border-line-soft bg-paper-2/60 p-3 sm:gap-2">
                <Page
                  src={FORMATION.pages[0].src}
                  width={FORMATION.pages[0].width}
                  height={FORMATION.pages[0].height}
                  alt={FORMATION.pages[0].alt}
                  className={FORMATION.pages[0].className}
                />
                <div className="flex shrink-0 flex-col items-center justify-center gap-1.5 sm:gap-2">
                  <Page
                    src={FORMATION.pages[1].src}
                    width={FORMATION.pages[1].width}
                    height={FORMATION.pages[1].height}
                    alt={FORMATION.pages[1].alt}
                    className={FORMATION.pages[1].className}
                  />
                  <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                    <Page
                      src={FORMATION.pages[2].src}
                      width={FORMATION.pages[2].width}
                      height={FORMATION.pages[2].height}
                      alt={FORMATION.pages[2].alt}
                      className={FORMATION.pages[2].className}
                    />
                    <Page
                      src={FORMATION.pages[3].src}
                      width={FORMATION.pages[3].width}
                      height={FORMATION.pages[3].height}
                      alt={FORMATION.pages[3].alt}
                      className={FORMATION.pages[3].className}
                    />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
