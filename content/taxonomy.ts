import type { CycleInfo, Domaine, ResourceKind } from "./types";

export const cycles: CycleInfo[] = [
  {
    id: "prescolaire",
    label: "Préscolaire",
    ages: "3 – 5 ans",
    description:
      "Langage, graphisme, conscience phonologique : des supports qui installent le goût d’apprendre et préparent l’entrée au primaire.",
  },
  {
    id: "primaire",
    label: "Primaire",
    ages: "6 – 11 ans",
    description:
      "Lecture, écriture, étude de la langue : consolider les acquis et remédier aux difficultés, dès le premier signe.",
  },
  {
    id: "college",
    label: "Collège",
    ages: "12 – 15 ans",
    description:
      "Compréhension, production d’écrit, méthode : des livrets qui préparent aux exigences du lycée.",
  },
  {
    id: "lycee",
    label: "Lycée",
    ages: "16 – 18 ans",
    description:
      "Analyse littéraire, dissertation, commentaire : des supports ciblés pour réussir l’examen du baccalauréat.",
  },
];

/** Domaines du français (et non des matières : Ecolic est spécialisé en français). */
export const domaines: Record<Domaine, string> = {
  lecture: "Lecture & compréhension",
  ecriture: "Expression écrite",
  langue: "Étude de la langue",
  oral: "Oral",
  litterature: "Littérature",
};

export const kinds: Record<
  ResourceKind,
  { label: string; short?: string; plural: string; href: string }
> = {
  livret: { label: "Livret", plural: "Livrets", href: "/librairie" },
  cours: {
    // Libellé court des cartes : le libellé complet passe sur deux lignes.
    short: "Document",
    label: "Document d’exploitation",
    plural: "Documents d’exploitation",
    href: "/cours",
  },
  fiche: { label: "Fiche", plural: "Fiches", href: "/fiches" },
  formation: { label: "Formation", plural: "Formations", href: "/formation" },
};

export type PillId = "prescolaire" | "primaire" | "college" | "lycee";

/**
 * Les cinq pôles, dans l’ordre de la plaquette « NOM SITE ».
 * Textes et intitulés repris de la plaquette ; couleurs et icônes également.
 */
export const poles = [
  {
    id: "librairie",
    href: "/librairie",
    label: "Librairie",
    accent: "librairie",
    description: "Livrets de soutien, en classe comme à la maison.",
    pills: ["prescolaire", "primaire", "college", "lycee"],
  },
  {
    id: "cours",
    href: "/cours",
    label: "Documents d’exploitation",
    accent: "documents",
    description: "Supports pour l’entraînement et les projets.",
    pills: ["prescolaire", "primaire", "college", "lycee"],
  },
  {
    id: "fiches",
    href: "/fiches",
    label: "Fiches de leçons",
    accent: "fiches",
    description: "Fiches de leçons, posters et cartes.",
    pills: ["prescolaire", "primaire", "college", "lycee"],
  },
  {
    id: "formation",
    href: "/formation",
    label: "Formation",
    accent: "formation",
    description: "Leçons pour enrichir vos pratiques de classe.",
    pills: ["prescolaire", "primaire", "college"],
  },
  {
    id: "conseil",
    href: "/conseil",
    label: "Conseil & accompagnement",
    accent: "conseil",
    description: "Évaluation, conseils et accompagnement.",
    pills: ["prescolaire", "primaire", "college"],
  },
] as const;
