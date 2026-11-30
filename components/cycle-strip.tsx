import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cycles } from "@/content/taxonomy";
import { countByCycle } from "@/lib/catalogue";
import { plural } from "@/lib/utils";

/** Couleur de chaque niveau, reprise des pastilles de cycle. */
const cycleColors: Record<string, string> = {
  prescolaire: "var(--color-cycle-prescolaire)",
  primaire: "var(--color-cycle-primaire)",
  college: "var(--color-cycle-college)",
  lycee: "var(--color-cycle-lycee)",
};

export function CycleStrip() {
  const counts = countByCycle();

  return (
    <section aria-labelledby="cycles-titre" className="border-y border-line bg-paper">
      <div className="shell py-9 md:py-11">
        <div className="flex items-center gap-4">
          <h2 id="cycles-titre" className="text-micro uppercase text-ink-3">
            Les cycles couverts
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {cycles.map((cycle, index) => {
            const count = counts[cycle.id] ?? 0;

            return (
              <Link
                key={cycle.id}
                href={`/librairie?cycle=${cycle.id}`}
                style={{ "--cycle": cycleColors[cycle.id] } as CSSProperties}
                className="cycle-card group relative flex flex-col justify-between gap-7 rounded-[0.9rem] border border-ink/10 bg-paper px-4 py-5 sm:px-5 sm:py-6"
              >
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <span className="flex items-center gap-2 text-micro uppercase text-ink-3">
                    <span aria-hidden="true" className="cycle-dot h-[0.4rem] w-[0.4rem] rounded-full" />
                    {cycle.ages}
                  </span>
                  <span aria-hidden="true" className="cycle-index font-display text-[1.3rem] leading-none tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-[clamp(1.2rem,1.02rem+0.7vw,1.5rem)] leading-none tracking-[-0.03em] text-ink">
                    {cycle.label}
                  </h3>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <p className="text-[0.76rem] leading-none text-ink-3 transition-colors duration-300 group-hover:text-ink-2">
                      {count} {plural(count, "support disponible", "supports disponibles")}
                    </p>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={2.2}
                      className="h-3.5 w-3.5 shrink-0 -translate-x-1 opacity-0 transition-[transform,opacity] duration-300 ease-out-quart group-hover:translate-x-0 group-hover:opacity-100"
                      style={{ color: "var(--cycle)" }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
