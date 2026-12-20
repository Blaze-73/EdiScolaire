"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, BookOpen, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";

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

/** Couvertures des collections personnelles du consultant (source : son CV). */
const PUBLICATIONS = [
  { src: "techniques-redaction-1", alt: "Couverture : Des idées au texte, Techniques de rédaction" },
  { src: "techniques-redaction-2", alt: "Couverture : De l’image au texte, Techniques de rédaction" },
  { src: "techniques-redaction-3", alt: "Couverture : La structure du texte, Techniques de rédaction" },
  { src: "techniques-redaction-4", alt: "Couverture : Autour du personnage, Techniques de rédaction" },
  { src: "grammaire-textuelle-1", alt: "Couverture : Description, Grammaire textuelle" },
  { src: "grammaire-textuelle-2", alt: "Couverture : Argumentation, Grammaire textuelle" },
  { src: "grammaire-textuelle-3", alt: "Couverture : Récit, Grammaire textuelle" },
  { src: "grammaire-textuelle-4", alt: "Couverture : Typologie textuelle, Grammaire textuelle" },
  { src: "dictees-1", alt: "Couverture : Dictées CE1, Activités Plus" },
  { src: "dictees-2", alt: "Couverture : Dictées CE2, Activités Plus" },
  { src: "dictees-3", alt: "Couverture : Dictées CM1, Activités Plus" },
  { src: "dictees-4", alt: "Couverture : Dictées CM2, Activités Plus" },
  { src: "dictees-5", alt: "Couverture : Dictées 6e, Activités Plus" },
  { src: "dictees-6", alt: "Couverture : Dictées CP, Activités Plus" },
  { src: "conjugaison-1", alt: "Couverture : Conjugaison CE2, Activités Plus" },
  { src: "conjugaison-2", alt: "Couverture : Conjugaison CE1, Activités Plus" },
  { src: "conjugaison-3", alt: "Couverture : Conjugaison CP, Activités Plus" },
  { src: "conjugaison-4", alt: "Couverture : Conjugaison CM1, Activités Plus" },
  { src: "conjugaison-5", alt: "Couverture : Conjugaison CM2, Activités Plus" },
  { src: "conjugaison-6", alt: "Couverture : Conjugaison 6e, Activités Plus" },
].map((p) => ({ ...p, src: `/images/publications/${p.src}.webp` }));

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
      className="relative overflow-hidden border-t border-line bg-paper py-12 md:py-16"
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

      <div className="shell relative grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
        <Reveal>
          <motion.p
            id="equipe-titre"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="text-[0.98rem] leading-relaxed text-ink-2"
          >
            Rencontrez notre consultant pédagogique.
          </motion.p>

          <div className="relative mt-4 ps-5">
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 start-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-saffron-2 via-clay to-sage-2"
              initial={reduce ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            />

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
                className="font-display text-[clamp(1.45rem,1.1rem+1.4vw,2rem)] leading-tight text-ink"
              >
                {CONSULTANT.prenom}{" "}
                <span className="bg-gradient-to-r from-clay via-saffron-2 to-ochre bg-clip-text text-transparent">
                  {CONSULTANT.nom}
                </span>
              </motion.p>

              <motion.span
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.55, delay: 0.3, ease: EASE }}
                aria-label={`${CONSULTANT.experience} ans d’expérience`}
                className="inline-flex items-center gap-2 rounded-full border border-saffron/50 bg-gradient-to-r from-saffron/30 via-saffron-3 to-clay/15 py-1 pe-3.5 ps-1.5 shadow-[0_0.8rem_1.4rem_-1.1rem_oklch(0.552_0.108_42/0.7)]"
              >
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-clay text-paper"
                >
                  <Award className="h-3.5 w-3.5" strokeWidth={1.9} />
                </span>
                <span
                  aria-hidden="true"
                  className="flex items-baseline gap-1 whitespace-nowrap"
                >
                  <span className="font-display text-[1.35rem] leading-none text-clay">
                    <Counter to={CONSULTANT.experience} />
                  </span>
                  <span className="text-[0.75rem] font-semibold leading-none text-ink">
                    ans d’expérience
                  </span>
                </span>
              </motion.span>
            </div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.45, delay: 0.35, ease: EASE }}
              className="mt-3 text-[0.9rem] font-medium leading-relaxed text-ink"
            >
              {CONSULTANT.roles.join(", ")}
            </motion.p>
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
              <p className="min-w-0 text-[0.95rem] font-medium text-ink">
                Parcours et formation
              </p>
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

            <ul className="mt-5 space-y-2.5 text-[0.84rem] leading-relaxed text-ink-2">
              {[
                ...CONSULTANT.parcours.map((item) => ({ item, dot: "bg-clay" })),
                ...CONSULTANT.formation.map((item) => ({ item, dot: "bg-sage-2" })),
              ].map(({ item, dot }, index) => (
                <motion.li
                  key={item}
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.25 + index * 0.08,
                    ease: EASE,
                  }}
                  className="flex gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full ${dot}`}
                  />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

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

      <Reveal delay={0.12} className="shell relative mt-10 md:mt-12">
        <h3 className="sr-only">Publications du consultant</h3>
        <ul className="grid grid-cols-4 gap-2.5 sm:grid-cols-5 sm:gap-3 lg:grid-cols-10">
          {PUBLICATIONS.map((p) => (
            <li
              key={p.src}
              className="relative aspect-[197/256] overflow-hidden rounded-[3px] border border-ink/10 bg-paper-2 shadow-[0_1px_2px_rgba(18,33,31,0.14),0_14px_22px_-16px_rgba(18,33,31,0.6)] transition-transform duration-500 ease-out-quart hover:-translate-y-1"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 8rem, (min-width: 640px) 17vw, 21vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
