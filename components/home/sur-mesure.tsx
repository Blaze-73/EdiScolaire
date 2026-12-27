import type { CSSProperties } from "react";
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
    accent: "var(--color-saffron-2)",
  },
  {
    n: "02",
    title: "Nous confirmons le cadre",
    text: "Format, tarif et date de livraison.",
    accent: "var(--color-pole-documents)",
  },
  {
    n: "03",
    title: "Vous recevez le support",
    text: "Un PDF prêt à imprimer, avec les corrigés.",
    accent: "var(--color-pole-fiches)",
  },
];

export function SurMesure() {
  return (
    <section
      aria-labelledby="sur-mesure-titre"
      className="border-t border-line bg-paper-2/45 py-12 md:py-16"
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

        <ol className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
          {steps.map((step, index) => (
            <li key={step.n} className="h-full">
              <Reveal delay={index * 0.06} className="h-full">
                <div
                  style={{ "--accent": step.accent } as CSSProperties}
                  className="tint-card sheen flex h-full flex-col gap-3 rounded-card border bg-paper p-5 max-sm:items-center max-sm:text-center md:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-[1.6rem] leading-none tabular-nums"
                    style={{
                      color: "color-mix(in oklch, var(--accent) 76%, var(--color-ink))",
                    }}
                  >
                    {step.n}
                  </span>
                  <div className="space-y-2">
                    <p className="font-display text-[1.1rem] tracking-[-0.01em] text-ink">
                      {step.title}
                    </p>
                    <p className="text-[0.9rem] leading-relaxed text-ink-2">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 max-sm:items-center max-sm:text-center sm:flex-row sm:items-center sm:gap-6">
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
