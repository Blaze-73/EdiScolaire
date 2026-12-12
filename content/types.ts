export type Cycle = "prescolaire" | "primaire" | "college" | "lycee";

/** Ecolic travaille exclusivement sur le français : les domaines remplacent les matières. */
export type Domaine = "lecture" | "ecriture" | "langue" | "oral" | "litterature";

export type ResourceKind = "livret" | "cours" | "fiche" | "formation";

export type CoverTone = "paper" | "sage" | "saffron" | "clay" | "ink";

export interface Resource {
  slug: string;
  title: string;
  kind: ResourceKind;
  cycle: Cycle;
  /** Absent pour les formations, qui ne portent pas sur un domaine précis. */
  domaine?: Domaine;
  niveau: string;
  summary: string;
  pages: number;
  price?: number;
  free?: boolean;
  /**
   * Surcharge explicite de la politique d'accès (lib/content-access.ts).
   * Par défaut : les trois fiches offertes sont publiques, le reste est réservé.
   */
  visibility?: "public" | "abonnes";
  /** Chemin dans le bucket privé ; par défaut `livrets/<slug>.pdf`, etc. */
  storagePath?: string;
  /**
   * Image de couverture publique (chemin depuis la racine ou URL absolue),
   * reprise produit du JSON-LD. Sans image, le site utilise l'image Open Graph.
   */
  image?: string;
  featured?: boolean;
  tone: CoverTone;
  publishedAt: string;
  objectifs?: string[];
  sommaire?: string[];
}

export interface CycleInfo {
  id: Cycle;
  label: string;
  ages: string;
  description: string;
  /** Niveaux scolaires du cycle, dans l'ordre de progression. */
  levels: string[];
}
