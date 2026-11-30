import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/ui/section";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Écrivez à EdiScolaire : abonnement, commande sur mesure, accompagnement d’école. Réponse sous 24 h ouvrées. Asilah, Maroc.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Contact"
        title="Parlons de votre classe."
        lead="Une question sur un support, un abonnement, un projet d’établissement : écrivez-nous. Nous lisons tout, et nous répondons personnellement."
      />

      <section className="shell py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Reveal>
              <Eyebrow>Nous joindre</Eyebrow>

              <div className="mt-6 space-y-5">
                <a href={site.phoneHref} className="group flex items-start gap-3">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-ink-3">
                      Téléphone
                    </span>
                    <span className="mt-1 block text-[1rem] text-ink group-hover:text-saffron-2">
                      {site.phone}
                    </span>
                  </span>
                </a>

                <a
                  href={whatsappLink("Bonjour EdiScolaire, j’ai une question.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3"
                >
                  <MessageCircle className="mt-1 h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-ink-3">
                      WhatsApp
                    </span>
                    <span className="mt-1 block text-[1rem] text-ink group-hover:text-saffron-2">
                      Discuter maintenant
                    </span>
                  </span>
                </a>

                <a href={`mailto:${site.email}`} className="group flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-ink-3">
                      E-mail
                    </span>
                    <span className="mt-1 block text-[1rem] text-ink group-hover:text-saffron-2">
                      {site.email}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-ink-3">
                      Adresse
                    </span>
                    <span className="mt-1 block text-[1rem] text-ink">
                      {site.city}, {site.region}
                      <span className="block text-[0.85rem] text-ink-2">{site.country}</span>
                    </span>
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-ink-3">
                      Horaires
                    </span>
                    <span className="mt-1 block text-[1rem] text-ink">{site.hours}</span>
                  </span>
                </div>
              </div>

              <div className="mt-10 rounded-card border border-line bg-paper-2/60 p-5">
                <p className="text-[0.82rem] leading-relaxed text-ink-2">
                  Vous êtes une école{"\u00A0"}? Indiquez le nom de l’établissement et le nombre de
                  classes : nous préparons une proposition adaptée.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal delay={0.08}>
              <LeadForm
                intent="message depuis le site"
                submitLabel="Envoyer le message"
                fields={[
                  { name: "nom", label: "Votre nom", required: true, span: 2 },
                  { name: "email", label: "E-mail", type: "email", required: true },
                  { name: "telephone", label: "Téléphone", type: "tel", placeholder: "+212 …" },
                  {
                    name: "sujet",
                    label: "Sujet",
                    type: "select",
                    required: true,
                    span: 2,
                    options: [
                      "Abonnement enseignant",
                      "Abonnement école",
                      "Commande sur mesure",
                      "Question sur un support",
                      "Autre",
                    ],
                  },
                  { name: "message", label: "Votre message", type: "textarea", required: true, span: 2 },
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
