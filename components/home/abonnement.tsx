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
    n: "01",
    title: "L’enrichissement du dispositif didactique",
    purpose: "pour une prestation de qualité en classe",
    support: "Supports & Outils didactiques",
    detail: "adaptés aux besoins et aux pratiques de classe.",
    card: "from-saffron-3 via-saffron/30 to-paper",
    rule: "bg-saffron-2",
    ghost: "group-hover:text-saffron-2/30",
    dot: "bg-saffron-2",
    supportTone: "text-ochre",
  },
  {
    n: "02",
    title: "L’accompagnement pédagogique et la formation",
    purpose: "pour des enseignants aux compétences continuellement développées et renforcées",
    support: "Documents & Ressources",
    detail: "pour développer, renforcer et enrichir les compétences pédagogiques des enseignants.",
    card: "from-sage-3 via-sage-2/22 to-paper",
    rule: "bg-sage",
    ghost: "group-hover:text-sage/30",
    dot: "bg-sage",
    supportTone: "text-sage",
  },
] as const;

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
          <span key={lineIndex} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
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
function Plaquette() {
  const reduce = useReducedMotion();

  return (
    <article className="relative mx-auto w-full max-w-[27rem] lg:mx-0 lg:ms-auto">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 rounded-full opacity-80 blur-2xl"
        style={{
          background:
            "radial-gradient(58% 58% at 20% 0%, color-mix(in oklch, var(--color-saffron) 45%, transparent), transparent 70%), radial-gradient(58% 58% at 100% 100%, color-mix(in oklch, var(--color-clay) 32%, transparent), transparent 70%)",
        }}
      />

      <div className="relative overflow-hidden rounded-[1.15rem] border border-ink/10 bg-paper/90 p-5 shadow-[0_2.4rem_3.4rem_-2.4rem_oklch(0.238_0.017_166/0.5)] sm:p-6">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-saffron-2 via-clay to-sage-2"
        />

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[1rem] italic leading-[1.35] text-ink"
        >
          Nous sommes à vos côtés.
          <br />
          Nous sommes à votre écoute.
        </motion.p>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 text-fine font-medium leading-snug text-balance text-ink-2"
        >
          {INTRO}
        </motion.p>

        <ol className="mt-4 space-y-3">
          {AXES.map((axe, index) => (
            <motion.li
              key={axe.n}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.16 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "group relative overflow-hidden rounded-[0.9rem] bg-gradient-to-br p-4 ps-5 ring-1 ring-ink/10",
                "transition-[transform,box-shadow] duration-500 ease-out-quart",
                "hover:-translate-y-1 hover:shadow-[0_1.1rem_1.8rem_-1.3rem_oklch(0.238_0.017_166/0.45)]",
                axe.card,
              )}
            >
              <span aria-hidden="true" className={cn("absolute inset-y-0 start-0 w-[3px]", axe.rule)} />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -top-5 -end-2 font-display text-[4.4rem] leading-none tracking-[-0.06em] text-ink/[0.08]",
                  "transition-colors duration-500 ease-out-quart",
                  axe.ghost,
                )}
              >
                {axe.n}
              </span>

              <div className="relative">
                <h3 className="max-w-[85%] font-display text-[1.02rem] leading-[1.2] tracking-[-0.015em] text-ink">
                  {axe.title}
                </h3>
                <p className="mt-1 max-w-[90%] text-[0.78rem] leading-snug text-ink-2">{axe.purpose}</p>

                <div className="mt-3 flex items-start gap-2.5 rounded-[0.55rem] bg-paper/80 px-3 py-2 ring-1 ring-ink/[0.06]">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full",
                      axe.dot,
                    )}
                  />
                  <p className="text-[0.76rem] leading-[1.45] text-ink-2">
                    <span
                      className={cn(
                        "block text-[0.68rem] font-semibold uppercase tracking-[0.12em]",
                        axe.supportTone,
                      )}
                    >
                      {axe.support}
                    </span>
                    {axe.detail}
                  </p>
                </div>
              </div>
            </motion.li>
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
          <Plaquette />
        </div>
      </div>
    </section>
  );
}
