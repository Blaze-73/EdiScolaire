import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { safeNext } from "@/lib/supabase/session";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Accédez à votre bibliothèque Ecolic.",
  robots: { index: false, follow: false },
};

export default async function ConnexionPage({
  searchParams,
}: {
  searchParams: Promise<{ suite?: string; erreur?: string }>;
}) {
  const { suite, erreur } = await searchParams;
  const next = safeNext(suite);
  const signupHref = next === "/espace" ? "/inscription" : `/inscription?suite=${encodeURIComponent(next)}`;

  return (
    <AuthCard
      title="Connexion"
      lead="Votre bibliothèque, vos fiches et vos téléchargements."
      footer={
        <>
          Pas encore de compte ?{" "}
          <Link
            href={signupHref}
            className="font-medium text-ink underline decoration-saffron-2/60 underline-offset-4 hover:decoration-saffron-2"
          >
            Créer un compte
          </Link>
        </>
      }
    >
      {isSupabaseConfigured ? (
        <>
          {erreur === "lien-expire" ? (
            <p
              role="alert"
              className="mb-4 rounded-lg border border-clay/40 bg-clay/10 px-4 py-3 text-[0.85rem] text-ink"
            >
              Ce lien a expiré ou a déjà servi. Demandez-en un nouveau depuis
              « Mot de passe oublié ? ».
            </p>
          ) : null}
          <LoginForm next={next} />
          <p className="mt-4 text-center text-[0.8rem] text-ink-3">
            <Link
              href="/mot-de-passe-oublie"
              className="underline underline-offset-4 hover:text-ink"
            >
              Mot de passe oublié ?
            </Link>
          </p>
        </>
      ) : (
        <p className="text-[0.85rem] leading-relaxed text-ink-2">
          L’espace membre n’est pas encore ouvert. Renseignez les variables Supabase
          dans <code className="text-ink">.env.local</code> pour l’activer.
        </p>
      )}
    </AuthCard>
  );
}
