import type { CSSProperties } from "react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { cycles } from "@/content/taxonomy";

/** Couleur de chaque niveau, assombrie juste ce qu'il faut pour un texte lisible. */
const cycleColors: Record<string, string> = {
  prescolaire: "color-mix(in oklch, var(--color-cycle-prescolaire) 90%, black)",
  primaire: "color-mix(in oklch, var(--color-cycle-primaire) 68%, black)",
  college: "color-mix(in oklch, var(--color-cycle-college) 92%, black)",
  lycee: "color-mix(in oklch, var(--color-cycle-lycee) 94%, black)",
};

export function CycleStrip() {
  return (
    <section aria-label="Les cycles" className="shell py-6 md:py-8">
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {cycles.map((cycle, index) => {
          const color = cycleColors[cycle.id];
          return (
            <Reveal key={cycle.id} delay={index * 0.08} y={22} className="min-w-0">
              <Link
                href={`/librairie?cycle=${cycle.id}`}
                style={
                  {
                    "--pill": color,
                    "--pill-tint": `color-mix(in oklch, ${color} 12%, var(--color-paper))`,
                    "--pill-border": `color-mix(in oklch, ${color} 28%, transparent)`,
                  } as CSSProperties
                }
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--pill-border)] bg-[var(--pill-tint)] py-2 pe-4 ps-3 shadow-[0_0.5rem_1rem_-0.8rem_rgba(18,33,31,0.45)] transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out-quart hover:-translate-y-0.5 hover:border-[var(--pill)] hover:bg-[var(--pill)] hover:shadow-[0_0.9rem_1.4rem_-0.8rem_rgba(18,33,31,0.5)] sm:gap-2.5 sm:py-2.5 sm:pe-5 sm:ps-3.5"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--pill)] transition-colors duration-300 group-hover:bg-white sm:h-2.5 sm:w-2.5"
                />
                <span className="whitespace-nowrap font-display text-[clamp(0.85rem,0.62rem+0.9vw,1.2rem)] leading-none tracking-[-0.02em] text-[var(--pill)] transition-colors duration-300 group-hover:text-white">
                  {cycle.label}
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
