import type { CSSProperties } from "react";
import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { ImageZoom } from "@/components/ui/image-zoom";

/**
 * Exemples réels tirés de « APERCU SITE » : fiches de leçons (fiche
 * enseignant + fiche élève), fiche 1re Bac (sujet et plan), document
 * d’exploitation et formation.
 */
const PAGE_SHADOW =
  "shadow-[0_2px_3px_rgba(18,33,31,0.12),0_14px_26px_-18px_rgba(18,33,31,0.55)]";

type FilePreview = {
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
};

type Support = {
  id: string;
  label: string;
  title: string;
  accent: string;
  files: readonly FilePreview[];
};

const SUPPORTS: readonly Support[] = [
  {
    id: "fiches-lettre-m",
    label: "Fiches de leçons",
    title: "La lettre m : lecture du code et syllabes · Niveau 2",
    accent: "var(--color-pole-fiches)",
    files: [
      {
        label: "Fiche enseignant",
        src: "/images/pages/apercu-fiche-enseignant.jpg",
        width: 594,
        height: 842,
        alt: "Fiche enseignant sur la lettre m : objectif, mots illustrés et exercices de lecture de syllabes.",
      },
      {
        label: "Fiche élève",
        src: "/images/pages/apercu-fiche-eleve.jpg",
        width: 588,
        height: 846,
        alt: "Fiche élève sur la lettre m : exercices à compléter, de la reconnaissance des mots aux syllabes.",
      },
    ],
  },
  {
    id: "fiche-sujet-plan",
    label: "Fiche de leçons",
    title: "Sujet et plan du développement · 1re Bac",
    accent: "var(--color-pole-librairie)",
    files: [
      {
        label: "Le sujet et la consigne",
        src: "/images/pages/apercu-sujet-plan-1.jpg",
        width: 827,
        height: 1170,
        alt: "Fiche 1re Bac sur le sujet et le plan du développement : type de sujet, consigne et séances 1 et 2.",
      },
      {
        label: "Les plans du développement",
        src: "/images/pages/apercu-sujet-plan-2.jpg",
        width: 827,
        height: 1170,
        alt: "Fiche 1re Bac : les plans du développement, causes, conséquences, solutions, avantages et inconvénients.",
      },
    ],
  },
];

const DOCUMENT = {
  label: "Document d’exploitation",
  title: "Les nombres de 1 à 9",
  accent: "var(--color-pole-documents)",
  image: {
    src: "/images/pages/apercu-document.jpg",
    width: 793,
    height: 673,
    alt: "Document d’exploitation : neuf cartes illustrées et numérotées de 1 à 9.",
  },
};

const FORMATION = {
  label: "Formation",
  title: "Préscolaire : connaître les besoins de l’enfant",
  accent: "var(--color-pole-formation)",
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
    <ImageZoom
      src={src}
      alt={alt}
      className="max-w-full transition-transform duration-300 ease-out-quart hover:-translate-y-0.5 motion-reduce:transform-none"
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 640px) 20vw, 42vw"
        className={`block w-auto rounded-[3px] border border-ink/10 bg-white ${PAGE_SHADOW} ${className}`}
      />
    </ImageZoom>
  );
}

function SupportCard({
  support,
  delay,
}: {
  support: Support;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <article
        style={{ "--accent": support.accent } as CSSProperties}
        className="tint-card sheen flex h-full flex-col rounded-card border bg-paper p-4 shadow-card sm:p-5"
      >
        <header className="max-sm:text-center">
          <p className="inline-flex rounded-full px-2.5 py-1 text-micro font-semibold uppercase text-white" style={{ backgroundColor: "color-mix(in oklch, var(--accent) 82%, black)" }}>
            {support.label}
          </p>
          <h3 className="mt-2.5 font-display text-[1.08rem] leading-snug tracking-[-0.01em] text-ink">
            {support.title}
          </h3>
        </header>
        <div className="mt-4 grid min-h-[0] flex-1 grid-cols-2 items-start gap-3 rounded-[0.85rem] border border-line-soft bg-paper-2/60 p-3">
          {support.files.map((file) => (
            <figure key={file.label} className="flex min-w-0 flex-col items-center">
              <figcaption className="mb-2 flex min-h-[2rem] items-center justify-center text-center text-[0.7rem] font-semibold uppercase leading-tight tracking-[0.06em] text-ink-2">
                {file.label}
              </figcaption>
              <Page
                src={file.src}
                width={file.width}
                height={file.height}
                alt={file.alt}
                className="h-[10.5rem] sm:h-[14rem]"
              />
            </figure>
          ))}
        </div>
      </article>
    </Reveal>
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
            Nos supports, <span className="italic text-clay">page par page</span>.
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 md:gap-6">
          {SUPPORTS.map((support, index) => (
            <SupportCard key={support.id} support={support} delay={index * 0.05} />
          ))}

          <Reveal delay={0.1} className="h-full">
            <article
              style={{ "--accent": DOCUMENT.accent } as CSSProperties}
              className="tint-card sheen flex h-full flex-col rounded-card border bg-paper p-4 shadow-card sm:p-5"
            >
              <header className="max-sm:text-center">
                <p className="inline-flex rounded-full px-2.5 py-1 text-micro font-semibold uppercase text-white" style={{ backgroundColor: "color-mix(in oklch, var(--accent) 82%, black)" }}>
                  {DOCUMENT.label}
                </p>
                <h3 className="mt-2.5 font-display text-[1.08rem] leading-snug tracking-[-0.01em] text-ink">
                  {DOCUMENT.title}
                </h3>
              </header>
              <div className="mt-4 flex min-h-[0] flex-1 items-center justify-center rounded-[0.85rem] border border-line-soft bg-paper-2/60 p-3">
                <Page
                  src={DOCUMENT.image.src}
                  width={DOCUMENT.image.width}
                  height={DOCUMENT.image.height}
                  alt={DOCUMENT.image.alt}
                  className="h-[12.5rem] sm:h-[15rem]"
                />
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.15} className="h-full">
            <article
              style={{ "--accent": FORMATION.accent } as CSSProperties}
              className="tint-card sheen flex h-full flex-col rounded-card border bg-paper p-4 shadow-card sm:p-5"
            >
              <header className="max-sm:text-center">
                <p className="inline-flex rounded-full px-2.5 py-1 text-micro font-semibold uppercase text-white" style={{ backgroundColor: "color-mix(in oklch, var(--accent) 82%, black)" }}>
                  {FORMATION.label}
                </p>
                <h3 className="mt-2.5 font-display text-[1.08rem] leading-snug tracking-[-0.01em] text-ink">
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
