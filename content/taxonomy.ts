import type { CycleInfo, Matiere, ResourceKind } from "./types";

export const cycles: CycleInfo[] = [
  {
    id: "prescolaire",
    label: "Préscolaire",
    ages: "3 – 5 ans",
    description:
      "Langage, graphisme, motricité fine et premières notions : des supports qui installent le goût d'apprendre.",
  },
  {
    id: "primaire",
    label: "Primaire",
    ages: "6 – 11 ans",
    description:
      "Lecture, calcul, expression écrite : consolider les acquis et remédier aux difficultés, dès le premier signe.",
  },
  {
    id: "college",
    label: "Collège",
    ages: "12 – 15 ans",
    description:
      "Méthodes, autonomie, raisonnement : des livrets qui préparent aux exigences du lycée.",
  },
  {
    id: "lycee",
    label: "Lycée",
    ages: "16 – 18 ans",
    description:
      "Analyse, synthèse, examen : des supports ciblés pour viser la mention et réussir le baccalauréat.",
  },
];

export const matieres: Record<Matiere, string> = {
  francais: "Français",
  mathematiques: "Mathématiques",
  arabe: "Arabe",
  "eveil-scientifique": "Éveil scientifique",
  "histoire-geographie": "Histoire-Géographie",
  "education-islamique": "Éducation islamique",
  anglais: "Anglais",
};

export const kinds: Record<ResourceKind, { label: string; plural: string; href: string }> = {
  livret: { label: "Livret", plural: "Livrets", href: "/librairie" },
  fiche: { label: "Fiche", plural: "Fiches", href: "/fiches" },
  cours: { label: "Cours", plural: "Cours", href: "/cours" },
  formation: { label: "Formation", plural: "Formations", href: "/formation" },
};
