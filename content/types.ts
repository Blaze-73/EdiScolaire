export type Cycle = "prescolaire" | "primaire" | "college" | "lycee";

export type Matiere =
  | "francais"
  | "mathematiques"
  | "arabe"
  | "eveil-scientifique"
  | "histoire-geographie"
  | "education-islamique"
  | "anglais";

export type ResourceKind = "livret" | "fiche" | "cours" | "formation";

export type CoverTone = "paper" | "sage" | "saffron" | "clay" | "ink";

export interface Resource {
  slug: string;
  title: string;
  kind: ResourceKind;
  cycle: Cycle;
  matiere: Matiere;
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
