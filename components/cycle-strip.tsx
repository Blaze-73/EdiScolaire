import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { cycles } from "@/content/taxonomy";

/** Couleur de chaque niveau, assombrie juste ce qu'il faut pour un blanc lisible. */
const cycleColors: Record<string, string> = {
  prescolaire: "color-mix(in oklch, var(--color-cycle-prescolaire) 90%, black)",
  primaire: "color-mix(in oklch, var(--color-cycle-primaire) 68%, black)",
  college: "color-mix(in oklch, var(--color-cycle-college) 92%, black)",
  lycee: "color-mix(in oklch, var(--color-cycle-lycee) 94%, black)",
};

export function CycleStrip() {
  return (
    <section aria-label="Les cycles" className="shell py-10 md:py-14">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {cycles.map((cycle, index) => (
          <Reveal key={cycle.id} delay={index * 0.08} y={22} className="h-full">
            <Link
              href={`/librairie?cycle=${cycle.id}`}
              style={{ backgroundColor: cycleColors[cycle.id] }}
              className="flex h-full min-h-[6rem] items-center justify-center rounded-[0.9rem] px-4 py-7 text-center transition-[transform,filter] duration-300 ease-out-quart hover:-translate-y-0.5 hover:brightness-110"
            >
              <h3 className="font-display text-[clamp(1.35rem,1.05rem+1.1vw,1.9rem)] leading-none tracking-[-0.03em] text-white">
                {cycle.label}
              </h3>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
