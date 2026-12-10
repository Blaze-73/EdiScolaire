import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getAccount } from "@/lib/supabase/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Nouveau mot de passe",
  robots: { index: false, follow: false },
};

export default async function ReinitialiserMotDePassePage() {
  const account = await getAccount();

  return (
    <AuthCard
      title="Nouveau mot de passe"
      lead="Choisissez un mot de passe pour votre compte, puis connectez-vous avec."
      footer={
        <Link
          href="/connexion"
          className="font-medium text-ink underline decoration-saffron-2/60 underline-offset-4 hover:decoration-saffron-2"
        >
          Revenir à la connexion
        </Link>
      }
    >
      {isSupabaseConfigured ? (
        <ResetPasswordForm signedIn={Boolean(account)} />
      ) : (
        <p className="text-[0.85rem] leading-relaxed text-ink-2">
          L’espace membre n’est pas encore ouvert.
        </p>
      )}
    </AuthCard>
  );
}
