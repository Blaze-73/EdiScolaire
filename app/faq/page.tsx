import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { faq } from "@/content/faq";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Questions fréquentes : abonnement et ressources",
  description:
    "Abonnement, téléchargements, programmes, commandes sur mesure, paiement et résiliation : les réponses aux questions des enseignants et des écoles.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <main id="contenu">
      <JsonLd data={faqJsonLd(faq)} />
      <PageHeader
        eyebrow="FAQ"
        title="Les réponses, sans détour."
        lead="Si votre question n’est pas ici, écrivez-nous : la réponse vient d’une personne, pas d’un formulaire."
      />

      <section className="shell py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <FaqList />
            </Reveal>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <Reveal delay={0.08}>
              <div className="sticky top-28 rounded-card border border-line bg-paper-2/60 p-6">
                <p className="font-display text-[1.2rem] leading-tight tracking-[-0.02em] text-ink">
                  Une question précise{"\u00A0"}?
                </p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-ink-2">
                  Nous préférons une conversation à une page de conditions générales.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <ButtonLink href="/contact">Nous écrire</ButtonLink>
                  <ButtonLink href="/abonnement" variant="outline">
                    Voir les tarifs
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
