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
    <section aria-label="Les cycles" className="shell py-6 md:py-8">
      <div className="grid grid-cols-4 gap-2 md:gap-3">
        {cycles.map((cycle, index) => (
          <Reveal key={cycle.id} delay={index * 0.08} y={22} className="min-w-0">
            <Link
              href={`/librairie?cycle=${cycle.id}`}
              style={{ backgroundColor: cycleColors[cycle.id] }}
              className="flex h-full items-center justify-center rounded-[0.8rem] px-2 py-4 text-center transition-[transform,filter] duration-300 ease-out-quart hover:-translate-y-0.5 hover:brightness-110 md:py-5"
            >
              <h3 className="whitespace-nowrap font-display text-[clamp(0.82rem,0.6rem+0.9vw,1.5rem)] leading-none tracking-[-0.03em] text-white">
                {cycle.label}
              </h3>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
