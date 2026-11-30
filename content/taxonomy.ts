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

/** Domaines du français (et non des matières : EdiScolaire est spécialisé en français). */
export const domaines: Record<Domaine, string> = {
  lecture: "Lecture & compréhension",
  ecriture: "Expression écrite",
  langue: "Étude de la langue",
  oral: "Oral",
  litterature: "Littérature",
};

export const kinds: Record<ResourceKind, { label: string; plural: string; href: string }> = {
  livret: { label: "Livret", plural: "Livrets", href: "/librairie" },
  cours: { label: "Cours", plural: "Cours", href: "/cours" },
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
    description:
      "Des livrets de soutien scolaire, exploitables en classe comme à la maison, en travail collectif.",
    pills: ["prescolaire", "primaire", "college"],
  },
  {
    id: "cours",
    href: "/cours",
    label: "Documents d’exploitation",
    accent: "documents",
    description:
      "Des supports variés pour les activités d’entraînement et les projets, exploitables en classe comme à la maison.",
    pills: ["prescolaire", "primaire", "college", "lycee"],
  },
  {
    id: "fiches",
    href: "/fiches",
    label: "Fiches de leçons",
    accent: "fiches",
    description:
      "Fiches de leçons, posters éducatifs et cartes à exploiter en leçon ou en séance de consolidation.",
    pills: ["prescolaire", "primaire", "college", "lycee"],
  },
  {
    id: "formation",
    href: "/formation",
    label: "Formation",
    accent: "formation",
    description:
      "Des leçons pour actualiser, consolider et enrichir vos connaissances théoriques et pratiques — exploitables individuellement ou comme supports de formation en groupe.",
    pills: ["prescolaire", "primaire", "college"],
  },
  {
    id: "conseil",
    href: "/conseil",
    label: "Conseil & accompagnement",
    accent: "conseil",
    description:
      "Un espace dédié à l’évaluation de vos travaux, aux conseils personnalisés et à l’accompagnement pédagogique.",
    pills: ["prescolaire", "primaire", "college"],
  },
] as const;
