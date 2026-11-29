export type Cycle = "prescolaire" | "primaire" | "college" | "lycee";

/** EdiScolaire travaille exclusivement sur le français : les domaines remplacent les matières. */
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
}
