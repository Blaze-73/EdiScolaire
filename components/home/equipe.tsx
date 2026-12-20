"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Award, BookOpen, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";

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
const COLLECTIONS = [
  {
    title: "Techniques de rédaction",
    count: "4 ouvrages",
    covers: [
      { src: "techniques-redaction-1", caption: "Des idées au texte" },
      { src: "techniques-redaction-2", caption: "De l’image au texte" },
      { src: "techniques-redaction-3", caption: "La structure du texte" },
      { src: "techniques-redaction-4", caption: "Autour du personnage" },
    ],
  },
  {
    title: "Grammaire textuelle",
    count: "4 ouvrages",
    covers: [
      { src: "grammaire-textuelle-1", caption: "Description" },
      { src: "grammaire-textuelle-2", caption: "Argumentation" },
      { src: "grammaire-textuelle-3", caption: "Récit" },
      { src: "grammaire-textuelle-4", caption: "Typologie textuelle" },
    ],
  },
  {
    title: "Activités Plus · Dictées",
    count: "6 ouvrages, du CP à la 6e",
    covers: [
      { src: "dictees-1", caption: "CE1" },
      { src: "dictees-2", caption: "CE2" },
      { src: "dictees-3", caption: "CM1" },
      { src: "dictees-4", caption: "CM2" },
      { src: "dictees-5", caption: "6e" },
      { src: "dictees-6", caption: "CP" },
    ],
  },
  {
    title: "Activités Plus · Conjugaison",
    count: "6 ouvrages, du CP à la 6e",
    covers: [
      { src: "conjugaison-1", caption: "CE2" },
      { src: "conjugaison-2", caption: "CE1" },
      { src: "conjugaison-3", caption: "CP" },
      { src: "conjugaison-4", caption: "CM1" },
      { src: "conjugaison-5", caption: "CM2" },
      { src: "conjugaison-6", caption: "6e" },
    ],
  },
] as const;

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
            className="text-[0.98rem] leading-relaxed text-ink-2 max-sm:text-center"
          >
            Rencontrez notre consultant pédagogique.
          </motion.p>

          <div className="relative mt-4 ps-5 max-sm:ps-0">
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 start-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-saffron-2 via-clay to-sage-2 max-sm:hidden"
              initial={reduce ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            />

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 max-sm:justify-center">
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
              className="mt-3 text-[0.9rem] font-medium leading-relaxed text-ink max-sm:text-center"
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

            <div className="flex items-center gap-3 border-b border-line pb-4 max-sm:justify-center">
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
                className="ms-auto text-saffron-2 max-sm:hidden"
                animate={
                  reduce ? undefined : { y: [0, -5, 0], rotate: [0, 12, 0] }
                }
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <BookOpen className="h-5 w-5" />
              </motion.span>
            </div>

            <ul className="mt-5 space-y-2.5 text-[0.84rem] leading-relaxed text-ink-2 max-sm:text-center">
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
                  className="flex gap-2.5 max-sm:justify-center"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full max-sm:hidden ${dot}`}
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
              className="mt-5 rounded-[0.9rem] border border-saffron/40 bg-gradient-to-br from-saffron-3 via-saffron/20 to-clay/10 px-4 py-3.5 sm:px-5"
            >
              <p className="text-[0.86rem] leading-relaxed text-ink-2 max-sm:text-center">
                {CONSULTANT.publications}
              </p>
            </motion.div>
          </motion.div>
        </Reveal>
      </div>

      <div className="shell relative mt-12 space-y-9 md:mt-14 md:space-y-11">
        <h3 className="sr-only">Publications du consultant</h3>
        {COLLECTIONS.map((collection, cIndex) => (
          <Reveal
            key={collection.title}
            delay={cIndex * 0.05}
            y={20}
            className="lg:grid lg:grid-cols-[10.5rem_1fr] lg:items-center lg:gap-8"
          >
            <div className="mb-3 max-sm:text-center lg:mb-0">
              <p className="font-display text-[1.05rem] leading-tight tracking-[-0.01em] text-ink">
                {collection.title}
              </p>
              <p className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-ink-3">
                {collection.count}
              </p>
            </div>

            <ul className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-2 lg:mx-0 lg:snap-none lg:overflow-visible lg:px-0 lg:pb-0">
              {collection.covers.map((cover, i) => (
                <motion.li
                  key={cover.src}
                  initial={
                    reduce ? false : { opacity: 0, y: 26, rotate: i % 2 ? 1.2 : -1.2 }
                  }
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  whileHover={
                    reduce
                      ? undefined
                      : { y: -8, scale: 1.04, transition: { duration: 0.25, ease: "easeOut" } }
                  }
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                  className="relative aspect-[197/256] w-[38%] shrink-0 snap-start rounded-[4px] border border-ink/10 bg-paper-2 shadow-[0_1px_2px_rgba(18,33,31,0.16),0_16px_24px_-16px_rgba(18,33,31,0.65)] sm:w-[8.4rem] lg:w-[6.8rem] xl:w-[8.2rem]"
                >
                  <Image
                    src={`/images/publications/${cover.src}.webp`}
                    alt={`Couverture : ${cover.caption}, ${collection.title}`}
                    fill
                    sizes="(min-width: 1280px) 8.2rem, (min-width: 1024px) 6.8rem, (min-width: 640px) 8.4rem, 38vw"
                    className="rounded-[3px] object-cover"
                  />
                </motion.li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
