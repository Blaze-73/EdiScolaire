"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FileDown } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const coverShadow =
  "shadow-[0_1px_1px_rgba(18,33,31,0.10),0_8px_18px_-10px_rgba(18,33,31,0.45),0_24px_40px_-30px_rgba(18,33,31,0.55)]";

const examples = [
  {
    src: "/images/1-post.jpeg",
    width: 292,
    height: 356,
    alt: "Couverture du livret « Les 3 moteurs de l’enfant »",
  },
  {
    src: "/images/2-post.jpeg",
    width: 396,
    height: 546,
    alt: "Couverture du livret « Lecture-diction — phrases et textes »",
  },
  {
    src: "/images/3-post.jpeg",
    width: 521,
    height: 564,
    alt: "Couverture du livret « L’enfant, votre petit élève »",
  },
];

export function HeroStack() {
  const reduce = useReducedMotion();

  const layers = [
    {
      example: examples[1],
      className: "absolute start-[-3%] top-[16%] z-10 w-[48%]",
      rotate: -8,
      from: { x: -12, y: 18, rotate: -13 },
      delay: 0.18,
    },
    {
      example: examples[2],
      className: "absolute end-[-3%] top-[8%] z-10 w-[48%]",
      rotate: 7,
      from: { x: 12, y: 18, rotate: 12 },
      delay: 0.26,
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[23rem] sm:max-w-[26rem] lg:max-w-[30rem]">
      <div className="relative aspect-4/5">
        <div
          aria-hidden="true"
          className="absolute inset-x-6 bottom-2 h-16 rounded-[50%] bg-ink/12 blur-2xl"
        />

        {layers.map((layer) => (
          <motion.div
            key={layer.example.src}
            className={layer.className}
            initial={reduce ? false : { opacity: 0, ...layer.from }}
            animate={{ opacity: 1, x: 0, y: 0, rotate: layer.rotate }}
            transition={{ duration: 1, delay: layer.delay, ease }}
          >
            <Image
              src={layer.example.src}
              alt={layer.example.alt}
              width={layer.example.width}
              height={layer.example.height}
              sizes="(min-width: 1024px) 15rem, 48vw"
              className={`h-auto w-full rounded-[3px] border border-ink/10 ${coverShadow}`}
            />
          </motion.div>
        ))}

        <motion.div
          className="absolute left-1/2 top-1/2 z-20 w-[62%]"
          initial={reduce ? false : { opacity: 0, x: "-50%", y: "-44%", rotate: 3, scale: 0.96 }}
          animate={{ opacity: 1, x: "-50%", y: "-50%", rotate: 0, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.08, ease }}
        >
          <Image
            src={examples[0].src}
            alt={examples[0].alt}
            width={examples[0].width}
            height={examples[0].height}
            sizes="(min-width: 1024px) 19rem, 62vw"
            priority
            className={`h-auto w-full rounded-[3px] border border-ink/10 ${coverShadow}`}
          />
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease }}
          className="absolute bottom-[1%] start-0 z-30"
        >
          <Link
            href="/extrait"
            className="group flex items-center gap-3 rounded-xl border border-line bg-paper px-3.5 py-3 shadow-[0_10px_30px_-18px_rgba(18,33,31,0.5)] transition-transform duration-300 ease-out-quart hover:-translate-y-0.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron-3 text-ink">
              <FileDown className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.82rem] font-medium text-ink">Extrait gratuit</span>
              <span className="block text-[0.7rem] text-ink-3">Livret dès 7 ans — 40 pages</span>
            </span>
          </Link>
        </motion.div>

        <motion.span
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.85, ease }}
          className="absolute end-0 top-0 z-30 rotate-3 rounded-full bg-ink px-3 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.16em] text-paper"
        >
          Édition 2026
        </motion.span>
      </div>
    </div>
  );
}
