import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { SignupForm } from "@/components/auth/signup-form";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Créer un compte",
  description: "Créez votre compte Ecolic et accédez à toute la bibliothèque.",
  robots: { index: false, follow: false },
};

export default function InscriptionPage() {
  return (
    <AuthCard
      title="Créer mon compte"
      lead="Deux minutes. Votre accès s’ouvre dès le paiement confirmé."
      footer={
        <>
          Vous avez déjà un compte ?{" "}
          <Link
            href="/connexion"
            className="font-medium text-ink underline decoration-saffron-2/60 underline-offset-4 hover:decoration-saffron-2"
          >
            Se connecter
          </Link>
        </>
      }
    >
      {isSupabaseConfigured ? (
        <SignupForm />
      ) : (
        <p className="text-[0.85rem] leading-relaxed text-ink-2">
          L’espace membre n’est pas encore ouvert. Renseignez les variables Supabase
          dans <code className="text-ink">.env.local</code> pour l’activer.
        </p>
      )}
    </AuthCard>
  );
}
