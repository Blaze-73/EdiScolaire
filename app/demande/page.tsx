import type { Metadata } from "next";
import { LeadForm } from "@/components/forms/lead-form";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/ui/section";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Commande sur mesure",
  description:
    "Un livret, une fiche ou une séquence adaptée à votre classe : décrivez votre besoin, nous concevons le support et vous le recevez en PDF.",
  alternates: { canonical: "/demande" },
};

const steps = [
  { title: "Vous décrivez", text: "Cycle, matière, niveau, difficulté observée, délai." },
  { title: "Nous confirmons", text: "Faisabilité, format, tarif et date de livraison." },
  { title: "Nous produisons", text: "Conception, relecture pédagogique, mise en page." },
  { title: "Vous recevez", text: "PDF prêt à imprimer, avec corrigés si utile." },
];

export default function DemandePage() {
  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Sur mesure"
        title="Un support qui correspond exactement à votre classe."
        lead="La bibliothèque couvre beaucoup de situations — pas toutes. Quand il manque quelque chose, nous l'écrivons."
      />

      <section className="shell py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Reveal>
              <Eyebrow>Comment ça marche</Eyebrow>
              <ol className="mt-6 space-y-6">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="w-7 shrink-0 font-display text-[1.15rem] leading-none text-saffron-2"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-display text-[1.05rem] tracking-[-0.01em] text-ink">
                        {step.title}
                      </p>
                      <p className="mt-1 text-[0.86rem] leading-relaxed text-ink-2">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 border-t border-line pt-6">
                <p className="text-[0.86rem] leading-relaxed text-ink-2">
                  Délai habituel : 5 à 10 jours ouvrés selon le volume. Les abonnés disposent de
                  commandes incluses chaque mois.
                </p>
                <a
                  href={whatsappLink("Bonjour EdiScolaire, j'ai une demande de support sur mesure.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-[0.85rem] font-medium text-ink underline decoration-saffron-2/60 underline-offset-4 hover:decoration-saffron-2"
                >
                  Ou écrire directement sur WhatsApp
                </a>
                <p className="mt-3 text-[0.8rem] text-ink-3">
                  {site.city} · {site.phone}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={0.08}>
              <LeadForm
                intent="commande sur mesure"
                submitLabel="Envoyer ma demande"
                note="Décrivez précisément votre besoin : plus la demande est claire, plus le support sera juste."
                fields={[
                  {
                    name: "cycle",
                    label: "Cycle",
                    type: "select",
                    options: ["Préscolaire", "Primaire", "Collège", "Lycée"],
                    required: true,
                  },
                  {
                    name: "matiere",
                    label: "Matière",
                    type: "select",
                    options: [
                      "Français",
                      "Mathématiques",
                      "Arabe",
                      "Éveil scientifique",
                      "Histoire-Géographie",
                      "Éducation islamique",
                      "Anglais",
                      "Autre",
                    ],
                    required: true,
                  },
                  { name: "niveau", label: "Niveau précis", required: true, placeholder: "Ex. CE2, 2e année collège, Tronc commun…" },
                  {
                    name: "type",
                    label: "Type de support",
                    type: "select",
                    options: ["Livret de soutien", "Fiche méthode", "Évaluation", "Séquence de cours", "Autre"],
                  },
                  {
                    name: "delai",
                    label: "Délai souhaité",
                    type: "select",
                    options: ["Urgent (moins de 5 jours)", "Sous 10 jours", "Sous 3 semaines", "Pas de contrainte"],
                  },
                  { name: "nom", label: "Votre nom", required: true },
                  { name: "telephone", label: "Téléphone", type: "tel", required: true, placeholder: "+212 …" },
                  { name: "email", label: "E-mail", type: "email" },
                  {
                    name: "besoin",
                    label: "Votre besoin",
                    type: "textarea",
                    span: 2,
                    required: true,
                    placeholder: "Notion travaillée, difficultés observées, nombre d'élèves, format attendu…",
                  },
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
