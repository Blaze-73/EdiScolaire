import { Axes } from "@/components/home/axes";
import { CataloguePreview } from "@/components/home/catalogue-preview";
import { CtaBand } from "@/components/home/cta-band";
import { FaqSection } from "@/components/home/faq-section";
import { Parascolaire } from "@/components/home/parascolaire";
import { PricingPreview } from "@/components/home/pricing-preview";
import { SurMesure } from "@/components/home/sur-mesure";
import { CycleStrip } from "@/components/cycle-strip";
import { Hero } from "@/components/hero";

export default function HomePage() {
  return (
    <main id="contenu">
      <Hero />
      <CycleStrip />
      <Axes />
      <Parascolaire />
      <CataloguePreview />
      <PricingPreview />
      <SurMesure />
      <FaqSection />
      <CtaBand />
    </main>
  );
}
