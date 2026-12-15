import { Abonnement } from "@/components/home/abonnement";
import { ApercuLivre } from "@/components/home/apercu-livre";
import { CtaBand } from "@/components/home/cta-band";
import { FaqSection } from "@/components/home/faq-section";
import { Poles } from "@/components/home/poles";
import { PricingPreview } from "@/components/home/pricing-preview";
import { Equipe } from "@/components/home/equipe";
import { SurMesure } from "@/components/home/sur-mesure";
import { CycleStrip } from "@/components/cycle-strip";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <main id="contenu">
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <Hero />
      <CycleStrip />
      <Abonnement />
      <Poles />
      <ApercuLivre />
      <Equipe />
      <PricingPreview />
      <SurMesure />
      <FaqSection />
      <CtaBand />
    </main>
  );
}
