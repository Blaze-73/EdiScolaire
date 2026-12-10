import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section";
import { site, whatsappLink } from "@/lib/site";

const steps = [
  {
    n: "01",
    title: "Vous décrivez le besoin",
    text: "Cycle, domaine, niveau et délai.",
  },
  {
    n: "02",
    title: "Nous confirmons le cadre",
    text: "Format, tarif et date de livraison.",
  },
  {
    n: "03",
    title: "Vous recevez le support",
    text: "Un PDF prêt à imprimer, avec les corrigés.",
  },
];

export function SurMesure() {
  return (
    <section
      aria-labelledby="sur-mesure-titre"
      className="border-t border-line bg-paper-2/45 py-20 md:py-28"
    >
      <div className="shell">
        <Reveal>
          <SectionHeading
            className="max-sm:text-center"
            eyebrow="Sur mesure"
            title={
              <span id="sur-mesure-titre">
                Un support qui n’existe pas ? <span className="italic">Nous l’écrivons.</span>
              </span>
            }
          />
        </Reveal>

        <ol className="mt-14 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.n}>
              <Reveal
                delay={index * 0.06}
                className="flex gap-5 max-sm:flex-col max-sm:items-center max-sm:gap-3 max-sm:text-center md:flex-col md:gap-4"
              >
                <span
                  aria-hidden="true"
                  className="w-7 shrink-0 font-display text-[1.2rem] leading-none text-ochre tabular-nums"
                >
                  {step.n}
                </span>
                <div className="space-y-3">
                  <p className="font-display text-[1.05rem] tracking-[-0.01em] text-ink">
                    {step.title}
                  </p>
                  <p className="text-[0.9rem] leading-relaxed text-ink-2">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.12}>
          <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 max-sm:items-center max-sm:text-center sm:flex-row sm:items-center sm:gap-6">
            <ButtonLink href="/demande">
              Commander un support
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(
                "Bonjour Ecolic, j’ai une demande de support sur mesure.",
                site.whatsapp2,
              )}
              external
              variant="outline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </ButtonLink>
            <p className="text-[0.82rem] text-ink-3 sm:ms-auto">Conseil & rédaction : {site.phone2}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
