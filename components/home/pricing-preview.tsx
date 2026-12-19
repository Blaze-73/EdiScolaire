import { Plans } from "@/components/plans";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section";

export function PricingPreview() {
  return (
    <section aria-labelledby="tarifs-titre" className="border-y border-line bg-paper-2/50 py-12 md:py-16">
      <div className="shell">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Tarifs"
            title={<span id="tarifs-titre">Un tarif simple, par an.</span>}
            lead="L’enseignant ou le parent, et l’établissement entier."
          />
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-8 max-w-4xl md:mt-10">
          <Plans />
        </Reveal>
      </div>
    </section>
  );
}
