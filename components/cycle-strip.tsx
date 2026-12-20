import type { CSSProperties } from "react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { cycles } from "@/content/taxonomy";

/** Couleur de chaque niveau, assez profonde pour un texte clair par-dessus. */
const cycleColors: Record<string, string> = {
  prescolaire: "color-mix(in oklch, var(--color-cycle-prescolaire) 82%, black)",
  primaire: "color-mix(in oklch, var(--color-cycle-primaire) 58%, black)",
  college: "color-mix(in oklch, var(--color-cycle-college) 82%, black)",
  lycee: "color-mix(in oklch, var(--color-cycle-lycee) 92%, black)",
};

export function CycleStrip() {
  return (
    <section aria-label="Les cycles" className="shell py-6 md:py-8">
      <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-4 lg:flex lg:flex-nowrap lg:items-center lg:justify-center lg:gap-4">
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
                      "--pill-deep": `color-mix(in oklch, ${color} 80%, black)`,
                      "--pill-light": `color-mix(in oklch, ${color} 76%, white)`,
                    } as CSSProperties
                  }
                  className="group relative inline-flex min-h-11 w-full items-center justify-center overflow-hidden rounded-full border border-[var(--pill-deep)] bg-[linear-gradient(180deg,var(--pill-light)_0%,var(--pill)_48%,var(--pill-deep)_100%)] px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.38),inset_0_-1px_0_rgba(0,0,0,0.18),0_0.28rem_0_0_var(--pill-deep),0_0.9rem_1.1rem_-0.8rem_rgba(18,33,31,0.55)] transition-[transform,box-shadow,filter] duration-200 ease-out hover:-translate-y-0.5 hover:brightness-110 active:translate-y-[0.16rem] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0.05rem_0_0_var(--pill-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pill-deep)] md:px-5 lg:w-auto lg:px-7 lg:py-3.5"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out-quart group-hover:translate-x-[300%]"
                  />
                  <span className="relative whitespace-nowrap font-sans text-[clamp(0.64rem,0.48rem+0.6vw,0.86rem)] font-extrabold uppercase leading-none tracking-[0.14em] text-paper [text-shadow:0_1px_1px_rgba(0,0,0,0.25)]">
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
