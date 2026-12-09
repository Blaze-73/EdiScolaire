import { resources } from "@/content/resources";
import type { Cycle, Domaine, Resource, ResourceKind } from "@/content/types";
import { isPublic } from "@/lib/content-access";
import { formatPrice } from "@/lib/utils";

export const allResources = resources;

export function getResource(slug: string) {
  return resources.find((resource) => resource.slug === slug);
}

export function byKind(kind: ResourceKind) {
  return resources
    .filter((resource) => resource.kind === kind)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function latest(limit = 6, kind?: ResourceKind) {
  const pool = kind ? byKind(kind) : resources;
  return [...pool]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function featured(kind?: ResourceKind, limit = 4) {
  return resources
    .filter((resource) => resource.featured && (!kind || resource.kind === kind))
    .slice(0, limit);
}

export function filterResources(options: {
  kind?: ResourceKind;
  cycle?: Cycle;
  domaine?: Domaine;
  free?: boolean;
}): Resource[] {
  return resources
    .filter((resource) => {
      if (options.kind && resource.kind !== options.kind) return false;
      if (options.cycle && resource.cycle !== options.cycle) return false;
      if (options.domaine && resource.domaine !== options.domaine) return false;
      if (options.free && !isPublic(resource)) return false;
      return true;
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function related(resource: Resource, limit = 3) {
  return resources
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

export function countByCycle(kind?: ResourceKind) {
  return resources.reduce<Record<string, number>>((counts, resource) => {
    if (kind && resource.kind !== kind) return counts;
    counts[resource.cycle] = (counts[resource.cycle] ?? 0) + 1;
    return counts;
  }, {});
}

export function uniqueDomaines(kind?: ResourceKind) {
  const set = new Set(
    resources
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
  if (isPublic(resource)) return "Gratuit";
  if (typeof resource.price === "number") return formatPrice(resource.price);
  return "Inclus dans l’abonnement";
}
