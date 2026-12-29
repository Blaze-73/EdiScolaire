import type { CoverTone, Cycle, Domaine, Resource, ResourceKind } from "@/content/types";

/**
 * Forme d'une ligne de la table `documents` (snake_case, comme Postgres).
 * La conversion vers `Resource` se fait une seule fois, dans `rowToResource`.
 */
export type DocumentRow = {
  slug: string;
  title: string;
  kind: ResourceKind;
  cycle: Cycle;
  domaine: Domaine | null;
  niveau: string;
  summary: string;
  pages: number;
  price: number | null;
  free: boolean;
  visibility: "public" | "abonnes" | null;
  storage_path: string | null;
  image: string | null;
  featured: boolean;
  tone: CoverTone;
  published_at: string;
  objectifs: string[] | null;
  sommaire: string[] | null;
};

export const DOCUMENT_COLUMNS =
  "slug, title, kind, cycle, domaine, niveau, summary, pages, price, free, visibility, storage_path, image, featured, tone, published_at, objectifs, sommaire";

/**
 * Anciens libellés du préscolaire encore présents en base : ils sont alignés
 * sur les trois niveaux pour que les filtres et les fiches restent cohérents.
 */
const LEGACY_LEVELS: Record<string, string> = {
  "petite section": "Niveau 1",
  "moyenne section": "Niveau 2",
  "grande section": "Niveau 2",
  "niveau 3": "Niveau 2",
};

export function normalizeLevel(value: string): string {
  return LEGACY_LEVELS[value.trim().toLowerCase()] ?? value;
}

export function rowToResource(row: DocumentRow): Resource {
  return {
    slug: row.slug,
    title: row.title,
    kind: row.kind,
    cycle: row.cycle,
    domaine: row.domaine ?? undefined,
    niveau: normalizeLevel(row.niveau),
    summary: row.summary,
    pages: row.pages,
    price: row.price ?? undefined,
    free: row.free || undefined,
    visibility: row.visibility ?? undefined,
    storagePath: row.storage_path ?? undefined,
    image: row.image ?? undefined,
    featured: row.featured || undefined,
    tone: row.tone,
    publishedAt: row.published_at,
    objectifs: row.objectifs ?? undefined,
    sommaire: row.sommaire ?? undefined,
  };
}

/**
 * Adresse du document : « Lecture et compréhension · CE1 » devient
 * `lecture-et-comprehension-ce1`. Le slug ne bouge plus ensuite, sinon le
 * chemin du PDF et les liens déjà partagés changeraient.
 */
/**
 * Titre d'un document importé en lot : le nom du fichier, sans « .pdf »,
 * avec les tirets bas remplacés par des espaces.
 */
export function titleFromFileName(name: string): string {
  return name
    .replace(/\.pdf$/i, "")
    .replace(/_+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "");
}
