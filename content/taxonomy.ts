import type { CycleInfo, Domaine, Resource, ResourceKind } from "./types";

export const cycles: CycleInfo[] = [
  {
    id: "prescolaire",
    label: "Préscolaire",
    ages: "3 – 5 ans",
    description:
      "Langage, graphisme, conscience phonologique : des supports qui installent le goût d’apprendre et préparent l’entrée au primaire.",
    // Préscolaire : deux niveaux seulement.
    levels: ["Niveau 1", "Niveau 2"],
  },
  {
    id: "primaire",
    label: "Primaire",
    ages: "6 – 11 ans",
    description:
      "Lecture, écriture, étude de la langue : consolider les acquis et remédier aux difficultés, dès le premier signe.",
    // Primaire marocain : six années.
    levels: [
      "1re année primaire",
      "2e année primaire",
      "3e année primaire",
      "4e année primaire",
      "5e année primaire",
      "6e année primaire",
    ],
  },
  {
    id: "college",
    label: "Collège",
    ages: "12 – 15 ans",
    description:
      "Compréhension, production d’écrit, méthode : des livrets qui préparent aux exigences du lycée.",
    // Collège marocain : trois années (7e, 8e et 9e).
    levels: ["1re année collège", "2e année collège", "3e année collège"],
  },
  {
    id: "lycee",
    label: "Lycée",
    ages: "16 – 18 ans",
    description:
      "Analyse littéraire, dissertation, commentaire : des supports ciblés pour réussir l’examen du baccalauréat.",
    // Lycée marocain : tronc commun, puis deux années de baccalauréat.
    levels: ["Tronc commun", "1re année Bac", "2e année Bac"],
  },
];

/** Tous les niveaux, dans l’ordre des cycles. Sert d’aide à la saisie. */
export const allLevels = cycles.flatMap((cycle) => cycle.levels);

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

/** Les deux familles de fiches du préscolaire (Niveau 1 et Niveau 2). */
export type FicheCategorie = "lettre-et-son" | "lecture-syllabique";

export const ficheCategories: { id: FicheCategorie; label: string }[] = [
  { id: "lettre-et-son", label: "Lettre et son" },
  { id: "lecture-syllabique", label: "Lecture syllabique" },
];

/** Une fiche parle de syllabes si son titre ou son adresse contient « syllab ». */
export function ficheCategorie(
  resource: Pick<Resource, "slug" | "title">,
): FicheCategorie {
  return /syllab/i.test(`${resource.slug} ${resource.title}`)
    ? "lecture-syllabique"
    : "lettre-et-son";
}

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
    id: "fiches",
    href: "/fiches",
    label: "Fiches de leçons",
    accent: "fiches",
    description: "Fiches de leçons, posters et cartes.",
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
