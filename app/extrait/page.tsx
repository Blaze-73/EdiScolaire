import type { Metadata } from "next";
import { ArrowRight, Download } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PdfFlipbook } from "@/components/pdf-flipbook";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";

const pdfPath = "/pdf/livret-3-lecture-7-ans.pdf";
const title = "Lecture, méthode syllabique 3 — dès 7 ans";

export const metadata: Metadata = {
  title: "Extrait gratuit — Lecture, méthode syllabique 3 (dès 7 ans)",
  description:
    "Feuilletez en ligne le livret 3 de la collection À petits pas : révision des sons composés, lecture de syllabes, de mots, de phrases et de textes courts. 40 pages, à tourner comme un livre.",
  alternates: { canonical: "/extrait" },
  openGraph: {
    title,
    description:
      "Le livret 3 de Lecture, méthode syllabique, à feuilleter page à page : sons composés, syllabes, mots, phrases et textes courts.",
    type: "article",
  },
};

export default function ExtraitPage() {
  return (
    <main id="contenu">
      <PageHeader
        eyebrow="Extrait gratuit"
        title={
          <>
            Feuilletez le livret 3, <span className="italic">dès 7 ans</span>.
          </>
        }
        lead="Lecture, méthode syllabique 3 : révision et consolidation des sons composés, lecture de syllabes, de mots, de phrases et de textes courts. Les 40 pages s’ouvrent ici comme un livre."
      />

      <section className="shell py-12 md:py-16">
        <Reveal>
          <PdfFlipbook src={pdfPath} title={title} />
        </Reveal>

        <div className="mx-auto mt-12 flex w-full max-w-[36rem] flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href={pdfPath}
            download
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-transparent px-6 py-3.5 text-[0.95rem] font-medium text-ink transition-colors hover:border-ink/30 hover:bg-paper-2"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Télécharger le PDF
          </a>
          <ButtonLink href="/abonnement" size="lg">
            Voir l’abonnement
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
