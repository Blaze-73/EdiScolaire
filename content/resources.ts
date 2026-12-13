import type { Resource } from "./types";

/**
 * Catalogue de secours, en français uniquement.
 *
 * Le catalogue réel vit dans la table `documents` (page /admin/documents). Ce
 * fichier ne sert que si la table n'existe pas encore. Seuls les documents
 * réellement envoyés figurent ici : les autres attendent leur PDF.
 */
export const resources: Resource[] = [
  {
    slug: "sujet-plan-developpement-1re-bac",
    title: "Sujet et plan du développement · 1re Bac",
    kind: "fiche",
    cycle: "lycee",
    domaine: "ecriture",
    niveau: "1re année Bac",
    summary:
      "Une fiche de leçons de 2 pages sur le sujet de production écrite : reconnaître le type de sujet, lire la consigne, puis poser le plan du développement : causes, conséquences, solutions.",
    pages: 2,
    tone: "paper",
    publishedAt: "2026-12-12",
  },
  {
    slug: "lettre-a-lecture-du-code-niveau-1",
    title: "La lettre a : lecture du code · Niveau 1",
    kind: "fiche",
    cycle: "primaire",
    domaine: "lecture",
    niveau: "1re année primaire",
    summary:
      "Une fiche de leçons de 2 pages pour découvrir la lettre et le son a : la lettre en majuscule et en minuscule, le repérage dans des mots illustrés, puis la lecture de syllabes et de mots.",
    pages: 2,
    tone: "clay",
    publishedAt: "2026-12-12",
  },
];
