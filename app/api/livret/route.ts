import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { requireSubscriber } from "@/lib/access";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const FILE = "livret-3-lecture-7-ans.pdf";

/**
 * Livret 3 (40 pages) : le fichier complet n’est servi qu’à un abonné actif.
 * Le public ne reçoit que l’aperçu de 4 pages, placé dans /public/pdf.
 */
export async function GET(request: NextRequest) {
  const guard = await requireSubscriber();

  if (!guard.ok) {
    if (guard.reason === "signin") {
      return NextResponse.redirect(
        new URL(`/connexion?suite=${encodeURIComponent("/extrait")}`, request.nextUrl.origin),
      );
    }
    if (guard.reason === "inactive") {
      return NextResponse.redirect(new URL("/extrait?acces=inactif", request.nextUrl.origin));
    }
    return new NextResponse("Ressource introuvable.", { status: 404 });
  }

  try {
    const data = await readFile(path.join(process.cwd(), "private", FILE));
    const download = request.nextUrl.searchParams.has("telecharger");
    return new NextResponse(Uint8Array.from(data), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": download
          ? 'attachment; filename="lecture-methode-syllabique-3.pdf"'
          : "inline",
        "Content-Length": String(data.byteLength),
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return new NextResponse("Ce document n’est pas encore disponible.", { status: 404 });
  }
}
