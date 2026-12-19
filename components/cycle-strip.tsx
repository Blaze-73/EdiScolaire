import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {cycles.map((cycle, index) => {
          const color = cycleColors[cycle.id];
          return (
            <li key={cycle.id} className="min-w-0">
              <Reveal delay={index * 0.08} y={22} className="h-full">
                <Link
                  href={`/librairie?cycle=${cycle.id}`}
                  style={
                    {
                      "--pill": color,
                      "--pill-shadow": `color-mix(in oklch, ${color} 72%, black)`,
                      "--pill-border": `color-mix(in oklch, ${color} 40%, transparent)`,
                      "--pill-ring": `color-mix(in oklch, ${color} 25%, transparent)`,
                      "--pill-tint": `color-mix(in oklch, ${color} 11%, var(--color-paper))`,
                    } as CSSProperties
                  }
                  className="group flex h-full items-center justify-between gap-2 rounded-2xl border-2 border-[var(--pill-border)] bg-[var(--pill-tint)] px-3.5 py-3 text-start shadow-[0_0.3rem_0_0_var(--pill-shadow),0_0.8rem_1.2rem_-0.9rem_rgba(18,33,31,0.4)] transition-[transform,box-shadow,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[var(--pill)] hover:bg-[var(--pill)] hover:shadow-[0_0.45rem_0_0_var(--pill-shadow),0_1.1rem_1.4rem_-0.9rem_rgba(18,33,31,0.45)] active:translate-y-[0.2rem] active:shadow-[0_0.1rem_0_0_var(--pill-shadow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pill)] sm:px-4 sm:py-3.5"
                >
                  <span className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--pill)] ring-2 ring-[var(--pill-ring)] transition-colors duration-200 group-hover:bg-white group-hover:ring-white/40"
                    />
                    <span className="truncate font-display text-base leading-none tracking-[-0.02em] text-[var(--pill)] transition-colors duration-200 group-hover:text-white sm:text-lg">
                      {cycle.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--pill)] text-white transition-[background-color,color,transform] duration-200 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[var(--pill)]"
                  >
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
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
