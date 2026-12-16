"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, BookOpen, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Présentation de l'équipe : le consultant pédagogique qui écrit les documents.
 * Données reprises de la fiche « Notre équipe ».
 */
const CONSULTANT = {
  prenom: "El Ayachi",
  nom: "KACHKACH",
  roles: ["Professeur", "Formateur", "Auteur", "Consultant pédagogique"],
  experience: 36,
  parcours: [
    "Professeur de français (langue et littérature)",
    "Formateur en Techniques de communication",
    "Auteur d’ouvrages parascolaires",
    "Consultant pédagogique chez éditeur",
  ],
  formation: [
    "Formation pédagogique : Collège / Lycée",
    "Agrégation de français",
  ],
  publications:
    "Découvrez les publications de notre consultant. Elles accompagnent les élèves depuis 2013.",
};

const ROLE_STYLES = [
  "bg-saffron/25 text-ochre ring-saffron/50",
  "bg-sage-3/80 text-sage ring-sage/25",
  "bg-clay/12 text-clay ring-clay/25",
  "bg-pole-fiches-tint text-pole-fiches ring-pole-fiches/25",
];

/** Compteur qui monte de 0 au nombre affiché quand le bloc entre dans l'écran. */
function Counter({ to }: { to: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reduce) {
      setValue(to);
      return;
    }
    if (!inView) return;

    let frame = 0;
    const start = performance.now();
    const duration = 1300;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(to * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, to]);

  return <span ref={ref}>{value}</span>;
}

export function Equipe() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="equipe-titre"
      className="relative overflow-hidden border-t border-line bg-paper py-20 md:py-28"
    >
      {/* Halos colorés qui flottent doucement */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-32 -top-24 h-[28rem] w-[28rem] animate-[float-soft_10s_ease-in-out_infinite] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in oklch, var(--color-saffron) 55%, transparent), transparent 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-28 bottom-[-6rem] h-[26rem] w-[26rem] animate-[float-soft-alt_12s_ease-in-out_infinite] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in oklch, var(--color-clay) 40%, transparent), transparent 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute end-1/4 bottom-[-8rem] h-[22rem] w-[22rem] animate-[float-soft_13s_ease-in-out_infinite] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in oklch, var(--color-sage) 32%, transparent), transparent 70%)",
        }}
      />

      <div className="shell relative grid items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <Reveal>
          <h2
            id="equipe-titre"
            className="relative inline-block font-display text-h2 text-ink"
          >
            Notre{" "}
            <span className="relative inline-block">
              <span className="relative z-10">équipe</span>
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 240 24"
                preserveAspectRatio="none"
                fill="none"
                className="pointer-events-none absolute -bottom-1 start-[-4%] z-0 h-[0.42em] w-[108%]"
              >
                <motion.path
                  d="M5 15 C 55 5, 120 21, 235 9"
                  stroke="var(--color-saffron)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: false, amount: 0.6 }}
                  transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
                />
              </motion.svg>
            </span>
          </h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink-2"
          >
            Rencontrez notre consultant pédagogique.
          </motion.p>

          <div className="relative mt-8 ps-5">
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 start-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-saffron-2 via-clay to-sage-2"
              initial={reduce ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            />

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
              className="font-display text-[1.9rem] leading-tight text-ink sm:text-[2.2rem]"
            >
              {CONSULTANT.prenom}{" "}
              <span className="bg-gradient-to-r from-clay via-saffron-2 to-ochre bg-clip-text text-transparent">
                {CONSULTANT.nom}
              </span>
            </motion.p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {CONSULTANT.roles.map((role, index) => (
                <motion.li
                  key={role}
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.25 + index * 0.08,
                    ease: EASE,
                  }}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-[0.8rem] font-medium ring-1",
                    ROLE_STYLES[index % ROLE_STYLES.length],
                  )}
                >
                  {role}
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.55, delay: 0.45, ease: EASE }}
              className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-clay/20 bg-gradient-to-r from-clay/12 via-saffron/20 to-transparent py-3 pe-5 ps-3 shadow-[0_1.2rem_2rem_-1.6rem_oklch(0.552_0.108_42/0.6)]"
            >
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-clay text-paper shadow-[0_6px_14px_-6px_oklch(0.552_0.108_42/0.9)]"
              >
                <Award className="h-5 w-5" strokeWidth={1.9} />
              </span>
              <p
                aria-label={`${CONSULTANT.experience} ans d’expérience`}
                className="flex items-baseline gap-1.5"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-[2rem] leading-none text-clay"
                >
                  <Counter to={CONSULTANT.experience} />
                </span>
                <span
                  aria-hidden="true"
                  className="text-[0.82rem] font-medium leading-tight text-ink-2"
                >
                  ans
                  <br />
                  d’expérience
                </span>
              </p>
            </motion.div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="card-hover group/card relative overflow-hidden rounded-[1.15rem] border border-ink/10 bg-gradient-to-br from-paper via-paper/95 to-saffron-3/40 p-5 shadow-[0_2.4rem_3.4rem_-2.8rem_oklch(0.238_0.017_166/0.45)] sm:p-7"
          >
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-saffron-2 via-clay to-sage-2"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
            />

            <div className="flex items-center gap-3 border-b border-line pb-4">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-saffron to-clay text-paper shadow-[0_6px_14px_-6px_oklch(0.552_0.108_42/0.9)] transition-transform duration-500 ease-out-quart group-hover/card:rotate-[-8deg] group-hover/card:scale-105"
              >
                <GraduationCap className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="text-[0.95rem] font-medium text-ink">
                  Parcours et formation
                </p>
                <p className="text-[0.8rem] text-ink-3">
                  {CONSULTANT.prenom} {CONSULTANT.nom}
                </p>
              </div>
              <motion.span
                aria-hidden="true"
                className="ms-auto text-saffron-2"
                animate={
                  reduce ? undefined : { y: [0, -5, 0], rotate: [0, 12, 0] }
                }
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <BookOpen className="h-5 w-5" />
              </motion.span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[0.9rem] border border-clay/15 bg-gradient-to-br from-clay/10 via-paper/80 to-transparent p-4 transition-colors duration-500 hover:border-clay/35">
                <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-clay">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay" />
                  Parcours
                </p>
                <ul className="mt-3 space-y-2.5 text-[0.82rem] leading-relaxed text-ink-2">
                  {CONSULTANT.parcours.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={reduce ? false : { opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.25 + index * 0.09,
                        ease: EASE,
                      }}
                      className="flex gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rotate-45 rounded-[1px] bg-clay"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[0.9rem] border border-sage/15 bg-gradient-to-br from-sage-3/70 via-paper/80 to-transparent p-4 transition-colors duration-500 hover:border-sage/35">
                <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-sage">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sage" />
                  Formation
                </p>
                <ul className="mt-3 space-y-2.5 text-[0.82rem] leading-relaxed text-ink-2">
                  {CONSULTANT.formation.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={reduce ? false : { opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.35 + index * 0.1,
                        ease: EASE,
                      }}
                      className="flex gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-sage-2"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.55, ease: EASE }}
              className="mt-5 flex flex-col gap-3 rounded-[0.9rem] border border-saffron/40 bg-gradient-to-br from-saffron-3 via-saffron/20 to-clay/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
            >
              <p className="max-w-md text-[0.86rem] leading-relaxed text-ink-2">
                {CONSULTANT.publications}
              </p>
              <ButtonLink
                href="/fiches"
                variant="clay"
                className="group shrink-0 shadow-[0_0.9rem_1.4rem_-0.9rem_oklch(0.552_0.108_42/0.8)] transition-transform hover:-translate-y-0.5"
              >
                Voir les publications
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
            </motion.div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
