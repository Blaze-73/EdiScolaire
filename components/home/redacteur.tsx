import Link from "next/link";
import { ArrowRight, PenLine, Quote } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { site, whatsappLink } from "@/lib/site";

/**
 * Présentation du consultant qui écrit les documents.
 * Le nom et la photo s'ajoutent ici dès qu'ils sont fournis.
 */
const AUTEUR = {
  role: "Consultant pédagogique et rédacteur",
  bio: "Il conçoit et écrit les supports du catalogue : des documents de classe, du préscolaire au lycée.",
};

const POINTS = [
  {
    title: "Son métier",
    text: "Le français dans la classe marocaine : lecture, écriture, étude de la langue. Il travaille avec des enseignants en exercice, pas loin d’eux.",
  },
  {
    title: "Ce qu’il écrit",
    text: "Des supports qui tiennent une séance : une consigne claire, un exercice par étape, une trace écrite que l’élève peut relire seul.",
  },
  {
    title: "Ce qu’il retient de vous",
    text: "Vos retours de classe décident de la suite. Un support qui coince est repris, pas défendu.",
  },
];

export function Redacteur() {
  return (
    <section
      aria-labelledby="redacteur-titre"
      className="relative overflow-hidden border-t border-line py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-40 top-0 h-[30rem] w-[30rem] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, color-mix(in oklch, var(--color-clay) 22%, transparent), transparent 70%)",
        }}
      />

      <div className="shell relative grid items-start gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Celui qui écrit</Eyebrow>
          <h2 id="redacteur-titre" className="mt-4 max-w-[22ch] font-display text-h2 text-ink">
            Un consultant, un rédacteur — la même personne.
          </h2>
          <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink-2">
            {AUTEUR.bio} Il reçoit aussi les demandes de conseil et les commandes sur mesure.
          </p>

          <blockquote className="mt-8 border-s-2 border-clay ps-5">
            <Quote className="h-4 w-4 text-clay" aria-hidden="true" />
            <p className="mt-2 font-display text-[1.28rem] leading-snug tracking-[-0.02em] text-ink">
              « Un support ne vaut que par ce qu’un élève en fait, lundi matin, seul devant sa
              page. »
            </p>
            <footer className="mt-3 text-[0.8rem] text-ink-3">
              {AUTEUR.role} · Ecolic
            </footer>
          </blockquote>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[1.15rem] border border-ink/10 bg-paper/85 p-5 shadow-[0_2.4rem_3.4rem_-2.8rem_oklch(0.238_0.017_166/0.45)] sm:p-7">
            <div className="flex items-center gap-3 border-b border-line pb-4">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay/12 text-clay ring-1 ring-clay/25"
              >
                <PenLine className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="text-[0.95rem] font-medium text-ink">{AUTEUR.role}</p>
                <p className="text-[0.8rem] text-ink-3">Écriture, relecture et conseil</p>
              </div>
            </div>

            <dl className="mt-5 grid gap-4 sm:grid-cols-3">
              {POINTS.map((point) => (
                <div key={point.title} className="rounded-[0.75rem] bg-paper-2/60 p-4">
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ochre">
                    {point.title}
                  </dt>
                  <dd className="mt-1.5 text-[0.82rem] leading-relaxed text-ink-2">
                    {point.text}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-line pt-5 sm:flex-row sm:items-center">
              <ButtonLink
                href={whatsappLink(
                  "Bonjour Ecolic, je souhaite échanger avec le consultant.",
                  site.whatsapp2,
                )}
                external
                className="group"
              >
                Écrire au consultant
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
              <Link
                href="/conseil"
                className="text-[0.85rem] text-ink-2 underline decoration-clay/50 underline-offset-4 transition-colors hover:text-ink hover:decoration-clay"
              >
                Voir le conseil &amp; l’accompagnement
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
