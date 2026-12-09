import type { Resource, ResourceKind } from "@/content/types";

/**
 * Politique d'accès au catalogue.
 *
 * Trois fiches restent offertes — c'est la promesse de la page /fiches
 * (« Prenez-en trois, testez-les avec vos élèves »). Tout le reste (livrets,
 * cours, formations et les trois autres fiches) demande un abonnement actif.
 *
 * Pour changer la politique, il suffit d'ajouter `visibility: "public"` ou
 * `visibility: "abonnes"` sur l'entrée concernée dans content/resources.ts :
 * le champ explicite l'emporte toujours sur la règle ci-dessous.
 */
export const FREE_FICHE_SLUGS = [
  "confusions-bdpq",
  "methode-dissertation",
  "cartes-vocabulaire-classe",
] as const;

type AccessShape = Pick<Resource, "kind" | "slug"> &
  Partial<Pick<Resource, "visibility" | "storagePath">>;

const folders: Record<ResourceKind, string> = {
  livret: "livrets",
  cours: "cours",
  fiche: "fiches",
  formation: "formations",
};

export function isPublic(resource: AccessShape): boolean {
  if (resource.visibility) return resource.visibility === "public";
  return (
    resource.kind === "fiche" &&
    (FREE_FICHE_SLUGS as readonly string[]).includes(resource.slug)
  );
}

export function isGated(resource: AccessShape): boolean {
  return !isPublic(resource);
}

/** Chemin dans le bucket privé : `livrets/<slug>.pdf`, `fiches/<slug>.pdf`… */
export function documentPath(resource: AccessShape): string {
  return resource.storagePath ?? `${folders[resource.kind]}/${resource.slug}.pdf`;
}

export function documentFileName(resource: Pick<Resource, "slug">): string {
  return `${resource.slug}.pdf`;
}
