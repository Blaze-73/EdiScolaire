import type { Metadata } from "next";
import { ArrowRight, Check, Download, Lock, Mail, X } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PdfFlipbook } from "@/components/pdf-flipbook";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";
import { getAccount } from "@/lib/supabase/session";

const previewPdfPath = "/pdf/livret-3-lecture-7-ans-apercu.pdf";
const fullPdfPath = "/api/livret";
const title = "Lecture, méthode syllabique 3 · dès 7 ans";
const PREVIEW_PAGES = 4;
const TOTAL_PAGES = 40;

export const metadata: Metadata = {
  title: "Lecture, méthode syllabique 3 (dès 7 ans) · Aperçu",
  description:
    "Feuilletez les premières pages du livret 3 de la collection À petits pas : révision des sons composés, lecture de syllabes, de mots, de phrases et de textes courts. 40 pages, à tourner comme un livre.",
  alternates: { canonical: "/extrait" },
  openGraph: {
    title,
    description:
      "Le livret 3 de Lecture, méthode syllabique, à feuilleter page à page : sons composés, syllabes, mots, phrases et textes courts.",
    type: "article",
  },
};

const steps = [
  "Faites une demande à notre direction par e-mail, depuis l’adresse e-mail de votre établissement.",
  "Nous vous envoyons une confirmation de la réception de votre commande.",
  "Confirmez les conditions d’utilisation.",
  "Effectuez votre paiement.",
  "Envoyez-nous le justificatif de votre paiement à notre adresse e-mail.",
  "Nous vous envoyons sans tarder votre fichier et votre code d’accès.",
];

const rights = [
  "Imprimer le livret en quantité illimitée ;",
  "Le réimprimer d’année en année ;",
  "Le personnaliser en mettant votre logo sur la couverture.",
];

const restrictions = [
  "De le vendre à un éditeur ou à une tierce partie ;",
  "De le commercialiser auprès de personnes qui ne sont pas de votre école ;",
  "De modifier les contenus ;",
  "De supprimer le nom de l’auteur et celui du propriétaire.",
];

export default async function ExtraitPage({
  searchParams,
}: {
  searchParams: Promise<{ acces?: string }>;
}) {
  const { acces } = await searchParams;
  const account = await getAccount();
  const unlocked = Boolean(account?.active);

  const requestBody = `Bonjour,\n\nAu nom de l’établissement [nom de l’établissement], je souhaite obtenir le livret « ${title} ».\n\nÉtablissement :\nVille :\nNom et fonction :\nE-mail de l’établissement :\n\nCordialement,`;
  const requestHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Demande d’accès au livret · ${title}`,
  )}&body=${encodeURIComponent(requestBody)}`;

  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Aperçu du livret"
        title={
          <>
            Feuilletez le livret 3, <span className="italic">dès 7 ans</span>.
          </>
        }
        lead={
          unlocked
            ? "Lecture, méthode syllabique 3 : révision et consolidation des sons composés, lecture de syllabes, de mots, de phrases et de textes courts. Les 40 pages s’ouvrent ici comme un livre."
            : "Lecture, méthode syllabique 3 : révision et consolidation des sons composés, lecture de syllabes, de mots, de phrases et de textes courts. Les quatre premières pages s’ouvrent ici comme un livre ; la suite s’obtient sur demande auprès de notre consultant."
        }
      />

      <section className="shell py-12 md:py-16">
        <Reveal>
          <PdfFlipbook
            src={unlocked ? fullPdfPath : previewPdfPath}
            title={title}
            previewPages={unlocked ? undefined : PREVIEW_PAGES}
            totalPages={unlocked ? undefined : TOTAL_PAGES}
            lockedNotice={
              unlocked ? undefined : (
                <div className="rounded-card border border-saffron/60 bg-saffron-3/70 p-5 sm:p-6">
                  <p className="flex items-start gap-2.5 font-display text-[1.2rem] leading-snug tracking-[-0.01em] text-ink">
                    <Lock className="mt-1 h-4 w-4 shrink-0 text-ochre" aria-hidden="true" />
                    La suite du livret s’obtient sur demande.
                  </p>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-2">
                    Les livrets complets sont réservés aux écoles qui souhaitent les imprimer et
                    aux abonnés. Adressez une demande à notre consultant depuis l’e-mail de votre
                    établissement.
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                    <ButtonLink href={requestHref} size="lg" className="w-full sm:w-auto">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Demander le livret
                    </ButtonLink>
                    <ButtonLink
                      href="#conditions"
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      Lire les conditions
                    </ButtonLink>
                  </div>
                </div>
              )
            }
          />
        </Reveal>

        {acces === "inactif" && account && !unlocked ? (
          <p
            role="status"
            className="mx-auto mt-6 max-w-[36rem] rounded-card border border-clay/40 bg-clay/10 px-4 py-3 text-center text-[0.85rem] text-ink"
          >
            Votre compte est prêt : il reste à confirmer le paiement pour ouvrir les 40 pages.
          </p>
        ) : null}

        <div className="mx-auto mt-12 flex w-full max-w-[36rem] flex-col items-center gap-3 sm:flex-row sm:justify-center">
          {unlocked ? (
            <>
              <a
                href={`${fullPdfPath}?telecharger`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-transparent px-6 py-3.5 text-[0.95rem] font-medium text-ink transition-colors hover:border-ink/30 hover:bg-paper-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Télécharger le PDF
              </a>
              <ButtonLink href="/espace/bibliotheque" variant="outline" size="lg">
                Mon espace
              </ButtonLink>
            </>
          ) : (
            <>
              <ButtonLink href={requestHref} size="lg">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Demander le livret
              </ButtonLink>
              <ButtonLink href="/abonnement" variant="outline" size="lg">
                Voir l’abonnement
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </>
          )}
        </div>

        <Reveal delay={0.08}>
          <div
            id="conditions"
            className="mx-auto mt-14 max-w-3xl scroll-mt-28 rounded-card border border-line bg-paper p-6 shadow-card sm:p-8"
          >
            <p className="text-micro font-semibold uppercase text-ink-2">
              Conditions d’utilisation
            </p>
            <h2 className="mt-3 font-display text-h3 text-ink">
              Achetez notre livret PDF prêt à être imprimé.
            </h2>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-2">
              Dotez vos enseignants et vos élèves de supports utilisables dans différentes
              situations{"\u00A0"}: apprentissage, consolidation, soutien.
            </p>

            <h3 className="mt-7 font-display text-[1.08rem] tracking-[-0.01em] text-ink">
              Comment commander
            </h3>
            <ol className="mt-3 space-y-2.5">
              {steps.map((step, index) => (
                <li
                  key={step}
                  className="flex gap-3 text-[0.9rem] leading-relaxed text-ink-2"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-saffron-3 font-sans text-[0.72rem] font-semibold text-ink"
                  >
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-[1.08rem] tracking-[-0.01em] text-ink">
                  Payer vous donne les droits suivants
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {rights.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-ink-2">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-sage-2" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-[1.08rem] tracking-[-0.01em] text-ink">
                  Payer vous interdit
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {restrictions.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-ink-2">
                      <X className="mt-1 h-3.5 w-3.5 shrink-0 text-clay" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
