import type { Metadata } from "next";
import { ArrowRight, ClipboardCheck, MessagesSquare, Users } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow, SectionHeading } from "@/components/ui/section";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Conseil pédagogique pour enseignants et écoles",
  description:
    "Faire relire une progression, préparer une inspection, repenser une séance : un consultant pédagogique regarde votre travail avec vous, à distance ou dans votre établissement.",
  alternates: { canonical: "/conseil" },
};

const services = [
  {
    icon: ClipboardCheck,
    title: "Évaluation de vos travaux",
    text: "Séquences, fiches, évaluations, livrets en cours d’écriture : nous lisons ce que vous avez produit et vous disons ce qui fonctionne, ce qui coince et ce qu’il faut ajuster.",
  },
  {
    icon: MessagesSquare,
    title: "Conseils personnalisés",
    text: "Une difficulté précise dans une classe, un groupe qui décroche, une notion qui ne passe pas : un temps d’échange pour trouver une réponse concrète, pas une théorie.",
  },
  {
    icon: Users,
    title: "Accompagnement pédagogique",
    text: "Pour une équipe, un cycle ou un établissement : un accompagnement suivi, avec des priorités claires et des points d’étape.",
  },
];

const steps = [
  { title: "Vous exposez", text: "Votre situation, votre besoin, le délai dans lequel vous travaillez." },
  { title: "Nous cadrons", text: "Le format de l’accompagnement, sa durée et son tarif, validés ensemble." },
  { title: "Nous travaillons", text: "Évaluation, conseils, ajustements, en présentiel ou à distance." },
  { title: "Vous repartez", text: "Avec des décisions concrètes et des supports à réutiliser en classe." },
];

export default function ConseilPage() {
  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Conseil & accompagnement"
        title="Un espace dédié à vos travaux et à vos pratiques."
        lead="Faire relire une progression, préparer une inspection, repenser une séance qui coince : nous regardons votre travail avec vous, à distance ou dans votre établissement."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink
            href={whatsappLink(
              "Bonjour Ecolic, je souhaite rencontrer le consultant pédagogique.",
              site.whatsapp2,
            )}
            size="lg"
            external
          >
            Rencontrer votre consultant pédagogique
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="lg">
            Nous écrire
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Ce que nous faisons"
              title="Trois manières de vous accompagner."
              lead="Le conseil n’est pas un supplément commercial : c’est le prolongement naturel de nos ressources. Un support juste vaut mieux qu’un support de plus."
            />
          </Reveal>

          <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.07}>
                <div className="flex h-full flex-col bg-paper px-6 py-8">
                  <service.icon className="h-5 w-5 text-ochre" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-[1.22rem] leading-tight tracking-[-0.02em] text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-ink-2">
                    {service.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/50 py-16 md:py-20">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <Eyebrow>Comment ça se passe</Eyebrow>
              <h2 className="mt-4 text-h2">Quatre étapes, aucune zone d’ombre.</h2>
              <p className="mt-4 text-[0.92rem] leading-relaxed text-ink-2">
                Pas d’abonnement obligatoire, pas d’engagement de durée. Vous savez ce que
                vous obtenez avant de commencer.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <ol className="space-y-6">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="border-b border-line pb-5 last:border-0 last:pb-0"
                >
                  <Reveal delay={index * 0.06}>
                    <div className="flex gap-5">
                      <span
                        aria-hidden="true"
                        className="w-7 shrink-0 font-display text-[1.2rem] leading-none text-ochre tabular-nums"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="font-display text-[1.05rem] tracking-[-0.01em] text-ink">
                          {step.title}
                        </p>
                        <p className="mt-1 text-[0.86rem] leading-relaxed text-ink-2">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-card border border-line bg-ink px-6 py-10 text-paper md:flex-row md:items-center md:px-12">
              <div>
                <p className="text-micro uppercase text-paper/50">
                  {site.country}
                </p>
                <p className="mt-3 max-w-xl font-display text-[1.5rem] leading-tight tracking-[-0.02em] md:text-[1.75rem]">
                  Parlons de votre situation, pas de nos brochures.
                </p>
                <p className="mt-2 text-[0.85rem] text-paper/65">
                  Conseil & rédaction{"\u00A0"}:{" "}
                  <a
                    href={site.phone2Href}
                    className="underline decoration-saffron/50 underline-offset-4 hover:text-paper"
                  >
                    {site.phone2}
                  </a>{" "}
                  Sur rendez-vous, à distance ou dans votre établissement.
                </p>
              </div>
              <ButtonLink href="/contact" variant="light" size="lg" className="shrink-0">
                Prendre rendez-vous
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
