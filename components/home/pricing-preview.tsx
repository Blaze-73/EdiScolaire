import { Plans } from "@/components/plans";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section";

export function PricingPreview() {
  return (
    <section aria-labelledby="tarifs-titre" className="border-y border-line bg-paper-2/50 py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Abonnement"
            title={<span id="tarifs-titre">Un tarif simple, par mois.</span>}
            lead="Un seul abonnement, deux publics : l’enseignant seul ou l’établissement entier. Sans engagement, résiliable à tout moment."
          />
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-4xl md:mt-14">
          <Plans />
        </Reveal>
      </div>
    </section>
  );
}
