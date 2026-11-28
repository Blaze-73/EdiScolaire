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
            lead="L'abonnement ouvre l'accès à l'ensemble des ressources, aux nouveautés et à l'accompagnement. Pour un enseignant comme pour un établissement."
          />
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-4xl md:mt-14">
          <Plans />
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-4xl text-center text-[0.78rem] text-ink-3">
            Tarifs de lancement. Paiement par virement, espèces à Asilah ou carte bancaire.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
