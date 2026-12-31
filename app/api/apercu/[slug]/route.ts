import { NextResponse, type NextRequest } from "next/server";
import { getResource } from "@/lib/catalogue";
import { buildPreviewPdf, jpegSize, type PreviewImage } from "@/lib/preview-pdf";

export const dynamic = "force-dynamic";

/** Pages d'aperçu envoyées à l'envoi : la couverture (page 1) + 4 pages. */
const MAX_PAGES = 5;

async function fetchJpeg(url: string): Promise<PreviewImage | null> {
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) return null;
    const type = response.headers.get("content-type") ?? "";
    if (!type.startsWith("image/jpeg")) return null;
    const data = Buffer.from(await response.arrayBuffer());
    const size = jpegSize(data);
    if (!size) return null;
    return { data, ...size };
  } catch {
    return null;
  }
}

/**
 * Aperçu public d'un document envoyé depuis le site : la première page pour
 * une fiche, les cinq premières pour les autres. Les images de couverture
 * sont publiques ; le PDF complet reste dans le bucket privé.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const resource = await getResource(slug);
  if (!resource?.image) {
    return new NextResponse("Aperçu introuvable.", { status: 404 });
  }

  const limit = resource.kind === "fiche" ? 1 : MAX_PAGES;
  const base = resource.image.split("?")[0];
  const images: PreviewImage[] = [];

  for (let page = 1; page <= limit; page++) {
    const url = page === 1 ? resource.image : base.replace(/\.jpg$/i, `-p${page}.jpg`);
    const image = await fetchJpeg(url);
    if (!image) break;
    images.push(image);
  }

  if (!images.length) {
    return new NextResponse("Aperçu introuvable.", { status: 404 });
  }

  const pdf = buildPreviewPdf(images);
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "inline",
      "Content-Length": String(pdf.length),
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
