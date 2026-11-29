import { Axes } from "@/components/home/axes";
import { CataloguePreview } from "@/components/home/catalogue-preview";
import { CtaBand } from "@/components/home/cta-band";
import { FaqSection } from "@/components/home/faq-section";
import { Parascolaire } from "@/components/home/parascolaire";
import { Poles } from "@/components/home/poles";
import { PricingPreview } from "@/components/home/pricing-preview";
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
      <Parascolaire />
      <Poles />
      <Axes />
      <CataloguePreview />
      <PricingPreview />
      <SurMesure />
      <FaqSection />
      <CtaBand />
    </main>
  );
}
