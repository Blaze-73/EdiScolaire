import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { contacts, site, whatsappLink } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Joignez Ecolic par téléphone ou WhatsApp : abonnement, commande sur mesure, accompagnement d’école. Asilah, Maroc.",
  alternates: { canonical: "/contact" },
};

const offers = {
  enseignant: {
    name: "Enseignant",
    subject: "Abonnement enseignant",
    monthly: site.pricing.teacher,
    yearly: site.pricing.teacherYearly,
  },
  ecole: {
    name: "École",
    subject: "Abonnement école",
    monthly: site.pricing.school,
    yearly: site.pricing.schoolYearly,
  },
} as const;

type OfferId = keyof typeof offers;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ offre?: string; periode?: string }>;
}) {
  const params = await searchParams;
  const offerId = params.offre as OfferId | undefined;
  const offer = offerId && offerId in offers ? offers[offerId] : null;
  const yearly = params.periode === "annuel";
  const periodLabel = yearly ? "annuel" : "mensuel";
  const amount = offer ? (yearly ? offer.yearly : offer.monthly) : 0;

  const intent = offer ? `souscription — offre ${offer.name} (${periodLabel})` : "message depuis le site";
  const context = offer
    ? `Offre choisie : ${offer.name} — ${formatPrice(amount)} / ${yearly ? "an" : "mois"}.`
    : undefined;
  const directMessage = offer
    ? `Bonjour Ecolic, je souhaite souscrire à l’offre ${offer.name} (${periodLabel}, ${formatPrice(amount)}).`
    : "Bonjour Ecolic, j’ai une question.";

  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Contact"
        title="Parlons de votre classe."
        lead="Une question sur un support, un abonnement, un projet d’établissement : appelez-nous, ou envoyez le formulaire en un clic. Nous répondons personnellement."
      />

      <section className="shell py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Reveal>
              <Eyebrow>Nous joindre</Eyebrow>

              <div className="mt-6 space-y-6">
                {contacts.map((contact) => (
                  <div key={contact.phone} className="border-t border-line pt-5">
                    <p className="text-[0.72rem] uppercase tracking-[0.1em] text-ink-3">
                      {contact.label}
                    </p>
                    <a
                      href={contact.href}
                      className="group mt-2 flex items-center gap-2.5 text-[1.05rem] text-ink hover:text-saffron-2"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-saffron-2" aria-hidden="true" />
                      {contact.phone}
                    </a>
                    <a
                      href={whatsappLink(
                        offer
                          ? directMessage
                          : `Bonjour Ecolic, j’ai une question sur ${contact.label.toLowerCase()}.`,
                        contact.whatsapp,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 ms-6 inline-flex items-center gap-1.5 text-[0.82rem] text-ink-2 underline decoration-saffron-2/50 underline-offset-4 hover:text-ink hover:decoration-saffron-2"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-card border border-line bg-paper-2/60 p-5">
                <p className="text-[0.82rem] leading-relaxed text-ink-2">
                  Vous êtes une école{"\u00A0"}? Indiquez le nom de l’établissement et le nombre de
                  classes : nous préparons une proposition adaptée.
                </p>
              </div>
            </Reveal>
          </div>

          <div id="demande" className="scroll-mt-24 md:col-span-7 md:col-start-6">
            <Reveal delay={0.08}>
              {offer ? (
                <div className="mb-5 rounded-card border border-saffron/45 bg-saffron-3/45 p-5">
                  <p className="text-micro uppercase text-ink-3">Votre choix</p>
                  <p className="mt-2 font-display text-[1.3rem] leading-tight tracking-[-0.02em] text-ink">
                    Offre {offer.name} — {formatPrice(amount)}
                    <span className="text-ink-2"> / {yearly ? "an" : "mois"}</span>
                  </p>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-2">
                    Vérifiez vos coordonnées, puis envoyez : le message part sur WhatsApp déjà
                    rempli, avec l’offre et le tarif.
                  </p>
                  <div className="mt-4">
                    <ButtonLink
                      href={whatsappLink(directMessage)}
                      variant="saffron"
                      size="sm"
                      external
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Envoyer directement sur WhatsApp
                    </ButtonLink>
                  </div>
                </div>
              ) : null}

              <LeadForm
                intent={intent}
                context={context}
                submitLabel={offer ? "Envoyer ma demande" : "Envoyer le message"}
                defaults={
                  offer
                    ? {
                        sujet: offer.subject,
                        formulation: `${offer.name} — ${periodLabel}`,
                        message: `Je souhaite souscrire à l’offre ${offer.name} (${periodLabel}, ${formatPrice(amount)} / ${yearly ? "an" : "mois"}).`,
                      }
                    : undefined
                }
                fields={[
                  { name: "nom", label: "Votre nom", required: true, span: 2 },
                  { name: "email", label: "E-mail", type: "email" },
                  { name: "telephone", label: "Téléphone", type: "tel", required: true, placeholder: "06 …" },
                  ...(offer
                    ? [
                        {
                          name: "formulation",
                          label: "Formule",
                          type: "select" as const,
                          options: [
                            `${offer.name} — mensuel`,
                            `${offer.name} — annuel`,
                          ],
                          span: 2 as const,
                        },
                        {
                          name: "sujet",
                          label: "Demande",
                          type: "select" as const,
                          required: true,
                          options: [
                            "Abonnement enseignant",
                            "Abonnement école",
                            "Commande sur mesure",
                            "Question sur un support",
                            "Autre",
                          ],
                        },
                      ]
                    : [
                        {
                          name: "sujet",
                          label: "Sujet",
                          type: "select" as const,
                          required: true,
                          span: 2 as const,
                          options: [
                            "Abonnement enseignant",
                            "Abonnement école",
                            "Commande sur mesure",
                            "Question sur un support",
                            "Autre",
                          ],
                        },
                      ]),
                  { name: "message", label: "Votre message", type: "textarea", span: 2 },
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
