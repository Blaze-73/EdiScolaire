import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { getServerSupabase } from "@/lib/supabase/server";
import { safeNext } from "@/lib/supabase/session";

export const dynamic = "force-dynamic";

const OTP_TYPES: EmailOtpType[] = [
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
];

/**
 * Lien d'e-mail (confirmation, réinitialisation) → session → espace membre.
 * Deux formes possibles selon le modèle d'e-mail Supabase :
 *  - ?code=…          (flux PKCE, modèle par défaut)
 *  - ?token_hash=…&type=recovery
 */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const typeParam = url.searchParams.get("type");
  const next = safeNext(url.searchParams.get("suite"));

  if (code || tokenHash) {
    const supabase = await getServerSupabase();
    if (!supabase) {
      return NextResponse.redirect(new URL("/connexion", url.origin));
    }

    const { error } = code
      ? await supabase.auth.exchangeCodeForSession(code)
      : await supabase.auth.verifyOtp({
          type: OTP_TYPES.includes(typeParam as EmailOtpType)
            ? (typeParam as EmailOtpType)
            : "recovery",
          token_hash: tokenHash ?? "",
        });

    if (error) {
      const target =
        typeParam === "recovery" || next === "/reinitialiser-mot-de-passe"
          ? "/mot-de-passe-oublie?erreur=lien-expire"
          : "/connexion?erreur=lien-expire";
      return NextResponse.redirect(new URL(target, url.origin));
    }
  }

  return NextResponse.redirect(new URL(next, url.origin));
}
