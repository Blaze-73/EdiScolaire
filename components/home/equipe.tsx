import { ArrowRight, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ButtonLink } from "@/components/ui/button";

/**
 * Présentation de l'équipe : le consultant pédagogique qui écrit les documents.
 * Données reprises de la fiche « Notre équipe ».
 */
const CONSULTANT = {
  prenom: "El Ayachi",
  nom: "KACHKACH",
  roles: ["Professeur", "Formateur", "Auteur", "Consultant pédagogique"],
  experience: "36 ans d’expérience",
  parcours: [
    "Professeur de français (langue et littérature)",
    "Formateur en Techniques de communication",
    "Auteur d’ouvrages parascolaires",
    "Consultant pédagogique chez éditeur",
  ],
  formation: [
    "Formation pédagogique : Collège / Lycée",
    "Agrégation de français",
  ],
  publications:
    "Découvrez les publications de notre consultant. Elles accompagnent les élèves depuis 2013.",
};

export function Equipe() {
  return (
    <section
      aria-labelledby="equipe-titre"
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
          <h2 id="equipe-titre" className="font-display text-h2 text-ink">
            Notre équipe
          </h2>
          <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink-2">
            Rencontrez notre consultant pédagogique.
          </p>

          <div className="mt-8 border-s-2 border-clay/30 ps-5">
            <p className="font-display text-[1.9rem] leading-tight text-ink sm:text-[2.2rem]">
              {CONSULTANT.prenom}{" "}
              <span className="text-clay">{CONSULTANT.nom}</span>
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[0.86rem] text-ink-2">
              {CONSULTANT.roles.map((role, index) => (
                <li key={role} className="flex items-center gap-3">
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-ochre/70"
                    />
                  ) : null}
                  {role}
                </li>
              ))}
            </ul>
            <p className="mt-4 inline-flex items-center rounded-full bg-clay/10 px-3.5 py-1.5 text-[0.82rem] font-medium text-clay ring-1 ring-clay/25">
              {CONSULTANT.experience}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[1.15rem] border border-ink/10 bg-paper/85 p-5 shadow-[0_2.4rem_3.4rem_-2.8rem_oklch(0.238_0.017_166/0.45)] sm:p-7">
            <div className="flex items-center gap-3 border-b border-line pb-4">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay/12 text-clay ring-1 ring-clay/25"
              >
                <GraduationCap className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="text-[0.95rem] font-medium text-ink">
                  Parcours et formation
                </p>
                <p className="text-[0.8rem] text-ink-3">
                  {CONSULTANT.prenom} {CONSULTANT.nom}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[0.75rem] bg-paper-2/60 p-4">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ochre">
                  Parcours
                </p>
                <ul className="mt-2.5 space-y-2 text-[0.82rem] leading-relaxed text-ink-2">
                  {CONSULTANT.parcours.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-ochre/70"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[0.75rem] bg-paper-2/60 p-4">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ochre">
                  Formation
                </p>
                <ul className="mt-2.5 space-y-2 text-[0.82rem] leading-relaxed text-ink-2">
                  {CONSULTANT.formation.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-ochre/70"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-[0.85rem] leading-relaxed text-ink-2">
                {CONSULTANT.publications}
              </p>
              <ButtonLink href="/fiches" className="group shrink-0">
                Voir les publications
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
