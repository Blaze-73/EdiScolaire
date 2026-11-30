import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { FaqList } from "@/components/faq-list";
import { PageHeader } from "@/components/page-header";
import { PlansSwitch } from "@/components/plans-switch";
import { Reveal } from "@/components/reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/section";
import { faq } from "@/content/faq";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Abonnement & tarifs",
  description:
    "150\u00A0DH par mois pour un enseignant, 500\u00A0DH pour une école : tous les livrets, fiches et documents d’exploitation, sans engagement.",
  alternates: { canonical: "/abonnement" },
};

const comparison = [
  ["Livrets de soutien en PDF", "Tous", "Tous"],
  ["Fiches de leçons, posters et cartes", "Tous", "Tous"],
  ["Documents d’exploitation", "Tous", "Tous"],
  ["Formations pédagogiques", "Toutes", "Toutes"],
  ["Nouveautés mensuelles", "Incluses", "Incluses"],
  ["Enseignants couverts", "1", "Jusqu’à 10"],
  ["Commandes sur mesure", "2 / mois", "1 livret / mois"],
  ["Réunion pédagogique annuelle", "—", "1 / an"],
  ["Facturation", "Au nom de l’enseignant", "Au nom de l’établissement"],
];

const included = [
  {
    title: "La bibliothèque complète",
    text: "Livrets, fiches de leçons et documents d’exploitation : tout est ouvert, sans compter les téléchargements.",
  },
  {
    title: "Les nouveautés, chaque mois",
    text: "Chaque nouveau support rejoint la bibliothèque dès sa publication. Votre abonnement le couvre, sans démarche de votre part.",
  },
  {
    title: "Les commandes sur mesure",
    text: "Un besoin que la bibliothèque ne couvre pas\u00A0? Vous décrivez, nous produisons.",
  },
  {
    title: "Un accès simple",
    text: "Aucun compte à créer, aucun mot de passe : vous commandez sur WhatsApp ou par e-mail, et vous recevez les fichiers en PDF.",
  },
];

export default function AbonnementPage() {
  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Abonnement"
        title="Un abonnement, toutes les ressources."
        lead="Pas de crédits, pas de compteur : l’accès complet à la bibliothèque, aux nouveautés et à l’accompagnement. Sans engagement."
      />

      <section className="shell py-14 md:py-20">
        <Reveal>
          <PlansSwitch />
        </Reveal>
        <p className="mt-8 text-center text-[0.78rem] text-ink-3">
          Tarifs de lancement, susceptibles d’évoluer. Paiement par virement ou en espèces à{" "}
          {site.city}. Facture remise sur demande.
        </p>
      </section>

      <section className="border-y border-line bg-paper-2/50 py-16 md:py-20">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Comparer"
              title="Ce que chaque offre couvre."
              lead="Les deux offres donnent accès aux mêmes ressources. L’offre école ajoute des enseignants couverts, du sur mesure et un accompagnement d’équipe."
            />
          </Reveal>

          <Reveal delay={0.08} className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-start">
              <caption className="sr-only">
                Comparaison des offres enseignant et école
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="py-4 pe-4 text-start text-micro uppercase text-ink-3">
                    Inclus
                  </th>
                  <th scope="col" className="w-32 py-4 text-center text-micro uppercase text-ink-3">
                    Enseignant
                  </th>
                  <th scope="col" className="w-32 py-4 text-center text-micro uppercase text-ink-3">
                    École
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([label, teacher, school]) => (
                  <tr key={label} className="border-b border-line-soft">
                    <th scope="row" className="py-3.5 pe-4 text-start text-[0.88rem] font-normal text-ink">
                      {label}
                    </th>
                    <td className="py-3.5 text-center text-[0.85rem] text-ink-2">
                      {teacher === "—" ? (
                        <X className="mx-auto h-4 w-4 text-ink-3/60" aria-label="Non inclus" />
                      ) : (
                        teacher
                      )}
                    </td>
                    <td className="py-3.5 text-center text-[0.85rem] font-medium text-ink">
                      {school === "—" ? (
                        <X className="mx-auto h-4 w-4 text-ink-3/60" aria-label="Non inclus" />
                      ) : (
                        school
                      )}
                    </td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-4 pe-4 text-start text-[0.88rem] font-medium text-ink">
                    Tarif
                  </th>
                  <td className="py-4 text-center font-display text-[1.1rem] text-ink">
                    {formatPrice(site.pricing.teacher)}
                    <span className="block font-sans text-[0.65rem] uppercase tracking-[0.1em] text-ink-3">
                      / mois
                    </span>
                  </td>
                  <td className="py-4 text-center font-display text-[1.1rem] text-ink">
                    {formatPrice(site.pricing.school)}
                    <span className="block font-sans text-[0.65rem] uppercase tracking-[0.1em] text-ink-3">
                      / mois
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <Eyebrow>Ce qui est inclus</Eyebrow>
              <h2 className="mt-4 text-h2">Rien au compte-gouttes.</h2>
              <p className="mt-4 text-[0.92rem] leading-relaxed text-ink-2">
                L’abonnement n’est pas un échantillon. C’est la bibliothèque
                entière, mise à jour en continu.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="grid gap-px bg-line sm:grid-cols-2">
              {included.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="h-full bg-paper px-5 py-6">
                    <Check className="h-4 w-4 text-saffron-2" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-[1.02rem] tracking-[-0.01em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[0.84rem] leading-relaxed text-ink-2">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-20">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="text-h2">Questions sur l’abonnement.</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <FaqList items={[faq[1], faq[2], faq[5], faq[6]]} />
          </div>
        </div>
      </section>
    </main>
  );
}
