import Link from "next/link";
import { cycles } from "@/content/taxonomy";
import { countByCycle } from "@/lib/catalogue";

export function CycleStrip() {
  const counts = countByCycle();

  return (
    <section aria-labelledby="cycles-titre" className="border-y border-line">
      <h2 id="cycles-titre" className="sr-only">
        Les cycles couverts
      </h2>
      <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
        {cycles.map((cycle, index) => (
          <Link
            key={cycle.id}
            href={`/librairie?cycle=${cycle.id}`}
            className="group flex flex-col justify-between gap-6 bg-paper px-5 py-6 transition-colors duration-300 hover:bg-paper-2 md:px-7 md:py-8"
          >
            <div className="flex items-center justify-between text-micro uppercase text-ink-3">
              <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <span>{cycle.ages}</span>
            </div>
            <div>
              <p className="font-display text-[1.45rem] leading-none tracking-[-0.03em] text-ink">
                {cycle.label}
              </p>
              <p className="mt-2 text-[0.78rem] text-ink-3">
                {counts[cycle.id] ?? 0} supports disponibles
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
