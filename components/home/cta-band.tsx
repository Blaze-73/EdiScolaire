import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { whatsappLink } from "@/lib/site";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-titre" className="grain relative overflow-hidden bg-saffron-3">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ruled opacity-60"
      />
      <div className="shell relative grid gap-8 py-16 md:grid-cols-12 md:items-center md:py-20">
        <div className="md:col-span-7 max-sm:text-center">
          <Reveal>
            <Eyebrow>Commencer</Eyebrow>
            <h2 id="cta-titre" className="mt-4 text-h2 text-ink">
              Commencez par un extrait gratuit.
            </h2>
            <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-ink-2 max-sm:mx-auto">
              Téléchargez une fiche, jugez la qualité, décidez ensuite. Sans engagement.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.08} className="md:col-span-5">
          <div className="flex flex-col gap-3 max-sm:items-center sm:flex-row md:justify-end">
            <ButtonLink href="/extrait" size="lg">
              Feuilleter un extrait
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={whatsappLink("Bonjour Ecolic, je souhaite des informations sur l’abonnement.")}
              external
              variant="outline"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
