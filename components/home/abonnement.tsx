"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Eyebrow } from "@/components/ui/section";
import { cn } from "@/lib/utils";

const PHRASE =
  "Votre abonnement vous donne accès à nos diverses ressources d’enseignement et de formation.";

/** La phrase, découpée en lignes puis en mots pour l’animation lettre à lettre. */
const LINES: { text: string; className?: string }[][] = [
  [{ text: "Votre" }, { text: "abonnement" }],
  [{ text: "vous" }, { text: "donne" }, { text: "accès", className: "italic" }, { text: "à" }],
  [{ text: "nos" }, { text: "diverses" }, { text: "ressources" }],
  [{ text: "d’enseignement" }],
  [{ text: "et" }, { text: "de" }, { text: "formation", className: "italic" }],
];

/** Rang de la première lettre de chaque ligne, pour un décalage continu. */
let runningIndex = 0;
const LINE_STARTS = LINES.map((line) => {
  const start = runningIndex;
  runningIndex += line.reduce((total, word) => total + word.text.length, 0);
  return start;
});

const hidden = { y: "0.85em", rotateX: -78, opacity: 0 };
const shown = { y: 0, rotateX: 0, opacity: 1 };

/** Texte de la plaquette, recomposé (l’image d’origine n’est plus affichée). */
const INTRO = "Notre action d’accompagnement de l’enseignant(e) repose sur\u00A0:";

const AXES = [
  {
    accent: "bg-saffron-2",
    title: "L’enrichissement du dispositif didactique",
    purpose: "pour une prestation de qualité en classe",
    support: "Supports & Outils didactiques",
    detail: "adaptés aux besoins et aux pratiques de classe.",
  },
  {
    accent: "bg-clay",
    title: "L’accompagnement pédagogique et la formation",
    purpose: "pour des enseignants aux compétences continuellement développées et renforcées",
    support: "Documents & Ressources",
    detail: "pour développer, renforcer et enrichir les compétences pédagogiques des enseignants.",
  },
];

function Word({
  text,
  className,
  startIndex,
  animated,
  inView,
}: {
  text: string;
  className?: string;
  startIndex: number;
  animated: boolean;
  inView: boolean;
}) {
  return (
    <span className={cn("inline-block whitespace-nowrap [perspective:600px]", className)}>
      {Array.from(text).map((letter, index) =>
        animated ? (
          <motion.span
            key={index}
            className="inline-block origin-bottom will-change-transform"
            initial={hidden}
            animate={inView ? shown : hidden}
            transition={{
              duration: inView ? 0.62 : 0.28,
              delay: inView ? (startIndex + index) * 0.011 : 0,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {letter}
          </motion.span>
        ) : (
          <span key={index}>{letter}</span>
        ),
      )}
    </span>
  );
}

function Phrase() {
  const reduce = useReducedMotion();
  const animated = !reduce;
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.45 });

  return (
    <h2
      ref={ref}
      id="abonnement-titre"
      data-phrase
      className="mt-6 text-[clamp(1.6rem,1.05rem+2.6vw,2.95rem)] leading-[1.06] tracking-[-0.03em] text-ink"
    >
      <span className="sr-only">{PHRASE}</span>
      <span aria-hidden="true">
        {LINES.map((line, lineIndex) => (
          <span
            key={lineIndex}
            className="block overflow-hidden pb-[0.14em] -mb-[0.14em]"
          >
            {line.map((word, wordIndex) => {
              const startIndex =
                LINE_STARTS[lineIndex] +
                line.slice(0, wordIndex).reduce((total, previous) => total + previous.text.length, 0);
              return (
                <span key={wordIndex}>
                  {wordIndex > 0 ? " " : null}
                  <Word
                    text={word.text}
                    className={word.className}
                    startIndex={startIndex}
                    animated={animated}
                    inView={inView}
                  />
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </h2>
  );
}

/** Le propos de la plaquette, remis en page : deux axes, leurs supports. */
function Feuille() {
  return (
    <article className="relative mx-auto w-full max-w-[27rem] lg:mx-0 lg:ms-auto">
      <div
        aria-hidden="true"
        className="absolute -inset-3 -rotate-[1.2deg] rounded-[1.4rem] bg-paper-3/45 ring-1 ring-ink/5"
      />
      <div className="relative rounded-[1rem] bg-paper/90 p-5 ring-1 ring-ink/10 shadow-[0_2.2rem_3.2rem_-2.6rem_oklch(0.238_0.017_166/0.5)] sm:p-6">
        <p className="font-display text-[0.98rem] italic leading-[1.45] text-ink">
          Nous sommes à vos côtés.
          <br />
          Nous sommes à votre écoute.
        </p>

        <div aria-hidden="true" className="my-4 h-px bg-line" />

        <p className="text-fine font-medium leading-snug text-ink-2 text-balance">{INTRO}</p>

        <ol className="mt-4 space-y-3">
          {AXES.map((axe) => (
            <li
              key={axe.title}
              className="rounded-[0.7rem] bg-paper-2/50 p-3.5 ring-1 ring-ink/[0.06]"
            >
              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn("mt-[0.4em] h-1.5 w-1.5 shrink-0 rounded-full", axe.accent)}
                />
                <div className="min-w-0">
                  <h3 className="text-[0.9rem] font-semibold leading-[1.3] text-ink">
                    {axe.title}
                  </h3>
                  <p className="mt-1 text-[0.78rem] leading-[1.5] text-ink-3">{axe.purpose}</p>
                  <p className="mt-2.5 border-t border-ink/10 pt-2 text-[0.78rem] leading-[1.45] text-ink-2">
                    <span className="font-semibold text-ink">{axe.support}</span>{" "}
                    {axe.detail}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}

export function Abonnement() {
  return (
    <section
      aria-labelledby="abonnement-titre"
      className="relative overflow-hidden border-t border-line bg-paper-2/45 py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-32 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background: "radial-gradient(circle at center, var(--color-saffron-3) 0%, transparent 68%)",
        }}
      />

      <div className="shell relative grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <Eyebrow>L’abonnement</Eyebrow>
          <Phrase />
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Feuille />
        </div>
      </div>
    </section>
  );
}
