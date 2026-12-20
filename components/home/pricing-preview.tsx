import { Phrase } from "@/components/home/abonnement";
import { Plans } from "@/components/plans";
import { Reveal } from "@/components/reveal";

export function PricingPreview() {
  return (
    <section
      aria-labelledby="tarifs-titre"
      className="border-y border-line bg-paper-2/50 py-12 md:py-16"
    >
      <div className="shell">
        <div className="mx-auto max-w-[46rem]">
          <Phrase id="tarifs-titre" center />
        </div>

        <Reveal delay={0.05}>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lead text-ink-2">
            Un tarif simple, par an&nbsp;: l’enseignant ou le parent, et l’établissement entier.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-8 max-w-4xl md:mt-10">
          <Plans />
        </Reveal>
      </div>
    </section>
  );
}
