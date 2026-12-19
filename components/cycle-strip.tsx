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
      <ul className="flex flex-nowrap items-center justify-center gap-1.5 sm:gap-3">
        {cycles.map((cycle, index) => {
          const color = cycleColors[cycle.id];
          return (
            <li key={cycle.id} className="min-w-0">
              <Reveal delay={index * 0.08} y={22}>
                <Link
                  href={`/librairie?cycle=${cycle.id}`}
                  style={
                    {
                      "--pill": color,
                      "--pill-shadow": `color-mix(in oklch, ${color} 72%, black)`,
                      "--pill-border": `color-mix(in oklch, ${color} 40%, transparent)`,
                      "--pill-tint": `color-mix(in oklch, ${color} 11%, var(--color-paper))`,
                    } as CSSProperties
                  }
                  className="group inline-flex items-center rounded-full border-2 border-[var(--pill-border)] bg-[var(--pill-tint)] px-3 py-2 shadow-[0_0.2rem_0_0_var(--pill-shadow),0_0.7rem_1rem_-0.8rem_rgba(18,33,31,0.4)] transition-[transform,box-shadow,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[var(--pill)] hover:bg-[var(--pill)] hover:shadow-[0_0.32rem_0_0_var(--pill-shadow),0_1rem_1.3rem_-0.8rem_rgba(18,33,31,0.45)] active:translate-y-[0.12rem] active:shadow-[0_0.06rem_0_0_var(--pill-shadow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pill)] sm:px-6 sm:py-3"
                >
                  <span className="whitespace-nowrap font-display text-[clamp(0.72rem,0.52rem+1vw,1.15rem)] leading-none tracking-[-0.02em] text-[var(--pill)] transition-colors duration-200 group-hover:text-white">
                    {cycle.label}
                  </span>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
