import { existsSync } from "node:fs";
import path from "node:path";
import type { Resource } from "@/content/types";

/**
 * Aperçu public d'un document : le fichier fixe de /public s'il existe, sinon
 * un PDF d'aperçu fabriqué depuis l'image de couverture (documents envoyés
 * depuis /admin/documents).
 */
export function previewSrcFor(
  resource: Pick<Resource, "slug" | "image">,
): string | undefined {
  const file = path.join(
    process.cwd(),
    "public",
    "pdf",
    "apercu",
    `${resource.slug}.pdf`,
  );
  if (existsSync(file)) return `/pdf/apercu/${resource.slug}.pdf`;
  if (resource.image) return `/api/apercu/${resource.slug}`;
  return undefined;
}
