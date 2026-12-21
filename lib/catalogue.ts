import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { resources as seedResources } from "@/content/resources";
import { cycles } from "@/content/taxonomy";
import type { Cycle, Domaine, Resource, ResourceKind } from "@/content/types";
import { isPublic } from "@/lib/content-access";
import { DOCUMENT_COLUMNS, rowToResource, type DocumentRow } from "@/lib/documents";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabase/env";
import { formatPrice } from "@/lib/utils";

/**
 * Le catalogue vit dans la table `documents` (page /admin/documents).
 *
 * La lecture se fait sans cookie : les pages publiques restent mises en cache
 * et n'ont pas besoin de la session du visiteur. Si la table n'existe pas
 * encore (migration 0006 non exécutée), on retombe sur le catalogue écrit
 * dans `content/resources.ts`, pour que le site ne tombe jamais.
 */
export const getAllResources = cache(async (): Promise<Resource[]> => {
  try {
    const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data, error } = await supabase
      .from("documents")
      .select(DOCUMENT_COLUMNS)
      .order("published_at", { ascending: false });

    if (error) {
      console.error("documents:", error.message);
      return seedResources;
    }

    const rows = (data as DocumentRow[] | null) ?? [];
    return rows.map(rowToResource);
  } catch (error) {
    console.error("documents:", error);
    return seedResources;
  }
});

export async function getResource(slug: string) {
  const all = await getAllResources();
  return all.find((resource) => resource.slug === slug);
}

export async function byKind(kind: ResourceKind) {
  const all = await getAllResources();
  return all
    .filter((resource) => resource.kind === kind)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function latest(limit = 6, kind?: ResourceKind) {
  const pool = kind ? await byKind(kind) : [...(await getAllResources())];
  return [...pool]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export async function featured(kind?: ResourceKind, limit = 4) {
  const all = await getAllResources();
  return all
    .filter((resource) => resource.featured && (!kind || resource.kind === kind))
    .slice(0, limit);
}

export async function filterResources(options: {
  kind?: ResourceKind;
  cycle?: Cycle;
  domaine?: Domaine;
  niveau?: string;
  free?: boolean;
}): Promise<Resource[]> {
  const all = await getAllResources();
  return all
    .filter((resource) => {
      if (options.kind && resource.kind !== options.kind) return false;
      if (options.cycle && resource.cycle !== options.cycle) return false;
      if (options.domaine && resource.domaine !== options.domaine) return false;
      if (options.niveau && resource.niveau !== options.niveau) return false;
      if (options.free && !isPublic(resource)) return false;
      return true;
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function related(resource: Resource, limit = 3) {
  const all = await getAllResources();
  return all
    .filter(
      (item) =>
        item.slug !== resource.slug &&
        (item.cycle === resource.cycle ||
          (item.domaine && item.domaine === resource.domaine)),
    )
    .sort((a, b) => {
      const score = (candidate: Resource) =>
        (candidate.domaine && candidate.domaine === resource.domaine ? 2 : 0) +
        (candidate.cycle === resource.cycle ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, limit);
}

export async function countByCycle(kind?: ResourceKind) {
  const all = await getAllResources();
  return all.reduce<Record<string, number>>((counts, resource) => {
    if (kind && resource.kind !== kind) return counts;
    counts[resource.cycle] = (counts[resource.cycle] ?? 0) + 1;
    return counts;
  }, {});
}

/**
 * Niveaux du cycle, dans l’ordre scolaire : toute la liste officielle du cycle
 * (préscolaire : 3 niveaux, primaire : 6 années, collège : 3 années, lycée :
 * tronc commun et 2 années de bac), plus les libellés déjà saisis en base qui
 * ne figurent pas dans cette liste.
 */
export async function levelsFor(options: { kind?: ResourceKind; cycle?: Cycle } = {}) {
  const all = await getAllResources();
  const listed = options.cycle
    ? (cycles.find((cycle) => cycle.id === options.cycle)?.levels ?? [])
    : [];

  const present = new Set(
    all
      .filter(
        (resource) =>
          (!options.kind || resource.kind === options.kind) &&
          (!options.cycle || resource.cycle === options.cycle),
      )
      .map((resource) => resource.niveau),
  );

  const extra = Array.from(present)
    .filter((level) => level && !listed.includes(level))
    .sort((a, b) => a.localeCompare(b, "fr"));

  return [...listed, ...extra];
}

export async function uniqueDomaines(kind?: ResourceKind) {
  const all = await getAllResources();
  const set = new Set(
    all
      .filter((resource) => !kind || resource.kind === kind)
      .map((resource) => resource.domaine)
      .filter((domaine): domaine is Domaine => Boolean(domaine)),
  );
  return Array.from(set);
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

const basePaths: Record<ResourceKind, string> = {
  livret: "/librairie",
  cours: "/cours",
  fiche: "/fiches",
  formation: "/formation",
};

export function resourceHref(resource: Pick<Resource, "kind" | "slug">) {
  return `${basePaths[resource.kind]}/${resource.slug}`;
}

export function priceLabel(
  resource: Pick<Resource, "free" | "price" | "kind" | "slug"> &
    Partial<Pick<Resource, "visibility">>,
) {
  if (isPublic(resource)) return "Aperçu";
  if (typeof resource.price === "number") return formatPrice(resource.price);
  return "Inclus dans l’abonnement";
}
