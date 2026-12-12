import { NextResponse, type NextRequest } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireResource } from "@/lib/access";
import { documentPath } from "@/lib/content-access";
import { getServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * Sert le PDF au feuilleteur depuis notre propre origine : pas de CORS à
 * négocier avec le worker pdf.js, et l'URL signée ne transite pas par le
 * navigateur. Les requêtes `Range` sont transmises pour un chargement
 * progressif page par page.
 *
 * L'URL signée (120 s) est gardée ~90 s : pdf.js envoie plusieurs requêtes
 * `Range` pour un seul document, et sans ce cache chacune repayait un appel
 * à Supabase avant de commencer à lire.
 */
const signedCache = new Map<string, { url: string; expiresAt: number }>();
const SIGNED_TTL_MS = 90_000;

async function signedUrlFor(supabase: SupabaseClient, path: string) {
  const hit = signedCache.get(path);
  if (hit && hit.expiresAt > Date.now()) return hit.url;

  const { data, error } = await supabase.storage
    .from("ressources")
    .createSignedUrl(path, 120);

  if (error || !data?.signedUrl) {
    signedCache.delete(path);
    return null;
  }

  signedCache.set(path, { url: data.signedUrl, expiresAt: Date.now() + SIGNED_TTL_MS });
  return data.signedUrl;
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const access = await requireResource(slug);

  if (!access.ok) {
    if (access.reason === "signin") {
      return NextResponse.redirect(
        new URL(
          `/connexion?suite=${encodeURIComponent(`/espace/lire/${slug}`)}`,
          request.nextUrl.origin,
        ),
      );
    }
    if (access.reason === "inactive") {
      return NextResponse.redirect(new URL("/espace?acces=inactif", request.nextUrl.origin));
    }
    return new NextResponse("Ressource introuvable.", { status: 404 });
  }

  const supabase = await getServerSupabase();
  if (!supabase) {
    return new NextResponse("Espace membre non configuré.", { status: 503 });
  }

  const signedUrl = await signedUrlFor(supabase, documentPath(access.resource));
  if (!signedUrl) {
    return new NextResponse("Ce document n’est pas encore disponible.", { status: 404 });
  }

  const range = request.headers.get("range");
  const upstream = await fetch(signedUrl, {
    headers: range ? { Range: range } : undefined,
    cache: "no-store",
  });

  if (!upstream.ok && upstream.status !== 206) {
    return new NextResponse("Lecture impossible pour le moment.", { status: 502 });
  }

  const headers = new Headers({
    "Content-Type": "application/pdf",
    "Content-Disposition": "inline",
    // Cache privé : la deuxième ouverture du même document ne repasse pas
    // par le serveur, et aucun proxy partagé ne garde le fichier.
    "Cache-Control": "private, max-age=300",
    "Accept-Ranges": "bytes",
  });

  for (const name of ["content-length", "content-range"]) {
    const value = upstream.headers.get(name);
    if (value) headers.set(name, value);
  }

  return new NextResponse(upstream.body, { status: upstream.status, headers });
}
