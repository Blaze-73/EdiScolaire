import { NextResponse, type NextRequest } from "next/server";
import { getServerSupabase } from "@/lib/supabase/server";
import { safeNext } from "@/lib/supabase/session";

export const dynamic = "force-dynamic";

/** Lien d'e-mail (confirmation, réinitialisation) → session → espace membre. */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = safeNext(url.searchParams.get("suite"));

  if (code) {
    const supabase = await getServerSupabase();
    if (supabase) {
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (error) {
        return NextResponse.redirect(
          new URL("/connexion?erreur=lien-expire", url.origin),
        );
      }
    }
  }

  return NextResponse.redirect(new URL(next, url.origin));
}
