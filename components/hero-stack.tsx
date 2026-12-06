"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const coverShadow =
  "shadow-[0_1px_1px_rgba(18,33,31,0.10),0_8px_18px_-10px_rgba(18,33,31,0.45),0_24px_40px_-30px_rgba(18,33,31,0.55)]";

/** Les trois couvertures, alignées sur une même ligne de pied. */
const covers = [
  {
    src: "/images/2-post.jpeg",
    width: 396,
    height: 546,
    alt: "Couverture du livret « Lecture-diction — phrases et textes »",
    className: "w-[30%]",
    rotate: -5,
    delay: 0.18,
  },
  {
    src: "/images/1-post.jpeg",
    width: 292,
    height: 356,
    alt: "Couverture du livret « Les 3 moteurs de l’enfant »",
    className: "z-10 w-[36%]",
    rotate: 0,
    delay: 0.08,
  },
  {
    src: "/images/3-post.jpeg",
    width: 521,
    height: 564,
    alt: "Couverture du livret « L’enfant, votre petit élève »",
    className: "w-[30%]",
    rotate: 5,
    delay: 0.26,
  },
];

export function HeroStack() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[23rem] sm:max-w-[28rem] lg:max-w-[33rem] lg:-translate-y-2">
      <div
        aria-hidden="true"
        className="absolute inset-x-10 bottom-1 h-10 rounded-[50%] bg-ink/25 blur-2xl"
      />

      <div className="relative flex items-end justify-center gap-2 sm:gap-3">
        {covers.map((cover) => (
          <motion.div
            key={cover.src}
            className={`${cover.className} shrink-0 origin-bottom`}
            initial={reduce ? false : { opacity: 0, y: 22, rotate: cover.rotate * 2 }}
            animate={{ opacity: 1, y: 0, rotate: cover.rotate }}
            transition={{ duration: 1, delay: cover.delay, ease }}
          >
            <Image
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              sizes="(min-width: 1024px) 11rem, 33vw"
              priority={cover.rotate === 0}
              className={`h-auto w-full rounded-[3px] border border-ink/10 ${coverShadow}`}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
