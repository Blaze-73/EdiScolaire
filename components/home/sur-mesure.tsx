import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow, SectionHeading } from "@/components/ui/section";
import { site, whatsappLink } from "@/lib/site";

const steps = [
  {
    n: "01",
    title: "Vous décrivez votre besoin",
    text: "Cycle, domaine du français, niveau, difficulté observée et délai. Un message sur WhatsApp suffit.",
  },
  {
    n: "02",
    title: "Nous confirmons le cadre",
    text: "Faisabilité, format, tarif et date de livraison. Rien ne commence avant votre accord.",
  },
  {
    n: "03",
    title: "Vous recevez le support",
    text: "Un PDF paginé, prêt à imprimer, avec les corrigés quand la notion s’y prête.",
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
            eyebrow="Sur mesure"
            title={
              <span id="sur-mesure-titre">
                Ce qui manque à votre classe, <span className="italic">nous l’écrivons</span>.
              </span>
            }
            lead="La bibliothèque couvre beaucoup de situations — pas toutes. Quand un support n’existe pas, nous le rédigeons pour vous."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <ol className="space-y-6 lg:col-span-6">
            {steps.map((step, index) => (
              <li key={step.n} className="border-b border-line pb-5 last:border-0 last:pb-0">
                <Reveal delay={index * 0.06} className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="w-7 shrink-0 font-display text-[1.2rem] leading-none text-ochre tabular-nums"
                  >
                    {step.n}
                  </span>
                  <div>
                    <p className="font-display text-[1.05rem] tracking-[-0.01em] text-ink">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[0.88rem] leading-relaxed text-ink-2">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-card border border-line bg-paper p-6 sm:p-8">
              <Eyebrow>Qui écrit votre support</Eyebrow>
              <p className="mt-4 font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-ink">
                Notre consultante pédagogique, pour le français.
              </p>
              <p className="mt-4 text-[0.92rem] leading-relaxed text-ink-2">
                Elle écrit les livrets et les fiches du catalogue, et accompagne des
                équipes d’enseignants au Maroc, du préscolaire au lycée. Elle part des
                programmes nationaux et de ce que vous observez en classe — pas d’un
                modèle tout fait.
              </p>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-2">
                Chaque commande est relue avant l’envoi. Vous pouvez demander un
                ajustement : le support doit tenir dans votre classe, pas seulement sur
                le papier.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
              </div>

              <p className="mt-4 text-[0.8rem] text-ink-3">
                Conseil & rédaction{"\u00A0"}: {site.phone2} · délai habituel 5 à 10 jours ouvrés.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
