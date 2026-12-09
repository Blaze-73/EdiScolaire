import type { Metadata } from "next";
import { Check, MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/section";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pour les écoles — abonnement établissement",
  description:
    "Un abonnement pour toute l’équipe : supports communs, formation et accompagnement pédagogique. 500\u00A0DH par mois, devis établi selon le nombre de classes.",
  alternates: { canonical: "/ecoles" },
};

const benefits = [
  {
    title: "Un dispositif didactique homogène",
    text: "Toutes les classes travaillent avec les mêmes repères : mêmes exigences, même progression, même vocabulaire pédagogique.",
  },
  {
    title: "Des enseignants soutenus",
    text: "Des supports prêts et des formations courtes, pour que les enseignants consacrent leur temps à leurs élèves, pas à la préparation.",
  },
  {
    title: "Un accompagnement qui se voit",
    text: "Des évaluations courtes et des grilles partagées pour suivre les acquis classe par classe, trimestre après trimestre.",
  },
];

const steps = [
  {
    title: "Un échange de 30 minutes",
    text: "Nous regardons ensemble vos cycles, vos effectifs et les difficultés que vous observez.",
  },
  {
    title: "Une proposition écrite",
    text: "Le périmètre, le nombre d’enseignants couverts, le calendrier et le tarif. Sans surprise.",
  },
  {
    title: "La mise en route",
    text: "Présentation à l’équipe, premiers supports transmis la semaine suivante.",
  },
];

const included = [
  "Toutes les ressources de la bibliothèque",
  "Un accès établissement pour toute l’équipe (jusqu’à 10 enseignants)",
  "1 livret sur mesure par mois",
  "Une réunion pédagogique par an",
  "Facture au nom de l’établissement",
  "Assistance par WhatsApp et par téléphone",
];

export default function EcolesPage() {
  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Écoles"
        title="Équipez votre établissement, pas seulement vos enseignants."
        lead="Une seule bibliothèque pour toute l’équipe, et un accompagnement qui tient compte de votre réalité : effectifs, cycles, calendrier."
      />

      <section className="py-16 md:py-20">
        <div className="shell grid gap-10 md:grid-cols-3 md:gap-8">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.07}>
              <div className="border-t border-line pt-6">
                <span
                  aria-hidden="true"
                  className="font-display text-[1.6rem] leading-none text-ochre/80"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-4 text-h3 text-ink">{benefit.title}</h2>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-2">{benefit.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/50 py-16 md:py-20">
        <div className="shell grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Reveal>
              <Eyebrow>Offre établissement</Eyebrow>
              <h2 className="mt-4 text-h2">
                {formatPrice(site.pricing.school)} <span className="text-ink-3">/ mois</span>
              </h2>
              <p className="mt-4 max-w-md text-[0.92rem] leading-relaxed text-ink-2">
                Un tarif unique pour l’établissement, quel que soit le nombre de classes.
                Le périmètre et les enseignants couverts sont ajustés ensemble.
              </p>

              <ul className="mt-8 space-y-2.5">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.88rem] text-ink-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-2 border-t border-line pt-6 text-[0.85rem] text-ink-2">
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-saffron-2" aria-hidden="true" />
                  <a href={site.phoneHref} className="hover:text-ink">
                    {site.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-saffron-2" aria-hidden="true" />
                  {site.country}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={0.08}>
              <LeadForm
                intent="devis établissement"
                submitLabel="Demander un devis"
                fields={[
                  { name: "etablissement", label: "Établissement", required: true, span: 2, placeholder: "Nom de l’école ou du groupe scolaire" },
                  { name: "ville", label: "Ville", required: true },
                  { name: "nom", label: "Votre nom", required: true },
                  {
                    name: "fonction",
                    label: "Fonction",
                    type: "select",
                    options: ["Direction", "Coordinateur pédagogique", "Enseignant", "Autre"],
                    required: true,
                  },
                  { name: "telephone", label: "Téléphone", type: "tel", required: true, placeholder: "+212 …" },
                  { name: "email", label: "E-mail", type: "email", placeholder: "nom@etablissement.ma" },
                  {
                    name: "enseignants",
                    label: "Nombre d’enseignants",
                    type: "select",
                    options: ["1 – 5", "6 – 10", "11 – 20", "Plus de 20"],
                  },
                  {
                    name: "cycles",
                    label: "Cycles concernés",
                    type: "select",
                    options: ["Préscolaire", "Primaire", "Collège", "Lycée", "Plusieurs cycles"],
                  },
                  {
                    name: "besoin",
                    label: "Votre besoin",
                    type: "textarea",
                    span: 2,
                    placeholder: "Classes concernées, difficultés observées, échéance…",
                  },
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Mise en route"
              title="Trois étapes, pas un projet de six mois."
              lead="Nous démarrons avec une ou deux classes, nous mesurons, puis nous étendons."
            />
          </Reveal>

          <div className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06}>
                <div className="h-full bg-paper px-6 py-8">
                  <span className="text-micro uppercase text-ink-3">
                    Étape {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-[1.15rem] leading-tight tracking-[-0.02em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink-2">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
