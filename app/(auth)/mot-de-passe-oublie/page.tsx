import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Mot de passe oublié",
  robots: { index: false, follow: false },
};

export default async function MotDePasseOubliePage({
  searchParams,
}: {
  searchParams: Promise<{ erreur?: string }>;
}) {
  const { erreur } = await searchParams;

  return (
    <AuthCard
      title="Mot de passe oublié"
      lead="Indiquez l’adresse de votre compte : nous vous envoyons un lien de réinitialisation."
      footer={
        <Link
          href="/connexion"
          className="font-medium text-ink underline decoration-saffron-2/60 underline-offset-4 hover:decoration-saffron-2"
        >
          Revenir à la connexion
        </Link>
      }
    >
      {erreur === "lien-expire" ? (
        <p
          role="alert"
          className="mb-4 rounded-lg border border-clay/40 bg-clay/10 px-4 py-3 text-[0.85rem] text-ink"
        >
          Ce lien a expiré ou a déjà servi. Demandez-en un nouveau ci-dessous.
        </p>
      ) : null}
      {isSupabaseConfigured ? (
        <ForgotPasswordForm />
      ) : (
        <p className="text-[0.85rem] leading-relaxed text-ink-2">
          L’espace membre n’est pas encore ouvert.
        </p>
      )}
    </AuthCard>
  );
}
