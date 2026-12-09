import { NextResponse, type NextRequest } from "next/server";
import { requireResource } from "@/lib/access";
import { documentFileName, documentPath } from "@/lib/content-access";
import { getServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "private, no-store" };

/**
 * Redirige vers une URL signée valable 120 s, après vérification du statut.
 * Le fichier n'est jamais exposé publiquement.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const access = await requireResource(slug);
  const origin = request.nextUrl.origin;

  if (!access.ok) {
    if (access.reason === "signin") {
      return NextResponse.redirect(
        new URL(`/connexion?suite=${encodeURIComponent(`/espace/lire/${slug}`)}`, origin),
        { headers: noStore },
      );
    }
    if (access.reason === "inactive") {
      return NextResponse.redirect(new URL("/espace?acces=inactif", origin), {
        headers: noStore,
      });
    }
    return new NextResponse("Ressource introuvable.", { status: 404, headers: noStore });
  }

  const supabase = await getServerSupabase();
  if (!supabase) {
    return new NextResponse("Espace membre non configuré.", { status: 503, headers: noStore });
  }

  const { data, error } = await supabase.storage
    .from("ressources")
    .createSignedUrl(documentPath(access.resource), 120, {
      download: documentFileName(access.resource),
    });

  if (error || !data?.signedUrl) {
    return new NextResponse(
      "Ce fichier n’est pas encore disponible au téléchargement. Écrivez-nous sur WhatsApp.",
      { status: 404, headers: noStore },
    );
  }

  const { error: logError } = await supabase.from("downloads_log").insert({
    user_id: access.account.user.id,
    resource_slug: slug,
  });
  if (logError) {
    console.error("downloads_log:", logError.message);
  }

  return NextResponse.redirect(data.signedUrl, { headers: noStore });
}
