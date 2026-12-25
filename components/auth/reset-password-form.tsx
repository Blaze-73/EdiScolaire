"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { errorClass, hintClass, inputClass, labelClass } from "./styles";

/**
 * Le lien de réinitialisation ouvre cette page avec une session ouverte.
 * Si le lien portait un jeton dans l'ancre (#access_token), le client le
 * récupère tout seul : on vérifie donc la session après le montage.
 */
export function ResetPasswordForm({ signedIn }: { signedIn: boolean }) {
  const router = useRouter();
  const [ready, setReady] = useState(signedIn);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (signedIn) return;
    const supabase = getBrowserSupabase();
    if (!supabase) return;

    let alive = true;
    supabase.auth.getSession().then(({ data }) => {
      if (alive && data.session) setReady(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) setReady(true);
    });

    return () => {
      alive = false;
      listener.subscription.unsubscribe();
    };
  }, [signedIn]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getBrowserSupabase();
    if (!supabase) return;

    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirmation = String(form.get("confirmation") ?? "");

    if (password.length < 8) {
      setError("Choisissez un mot de passe d’au moins 8 caractères.");
      return;
    }
    if (password !== confirmation) {
      setError("Les deux mots de passe diffèrent.");
      return;
    }

    setPending(true);
    setError(null);

    const { error: updateError } = await supabase.auth.updateUser({ password });

    setPending(false);

    if (updateError) {
      setError(
        updateError.message.toLowerCase().includes("session")
          ? "Le lien a expiré. Demandez un nouveau lien."
          : "Le mot de passe n’a pas pu être modifié. Demandez un nouveau lien.",
      );
      return;
    }

    setDone(true);
    router.refresh();
  }

  if (done) {
    return (
      <div>
        <h2 className="font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-ink">
          Mot de passe modifié.
        </h2>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">
          Vous pouvez maintenant vous connecter avec ce mot de passe.
        </p>
        <Link
          href="/connexion?suite=/espace"
          className="mt-5 inline-flex rounded-full bg-ink px-6 py-3 text-[0.92rem] font-medium text-paper transition-colors hover:bg-sage"
        >
          Aller à la connexion
        </Link>
      </div>
    );
  }

  if (!ready) {
    return (
      <div>
        <h2 className="font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-ink">
          Ce lien n’est plus valable.
        </h2>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">
          Un lien de réinitialisation s’utilise une seule fois et expire vite. Demandez-en
          un nouveau, puis ouvrez-le dans le même navigateur.
        </p>
        <Link
          href="/mot-de-passe-oublie"
          className="mt-5 inline-flex rounded-full bg-ink px-6 py-3 text-[0.92rem] font-medium text-paper transition-colors hover:bg-sage"
        >
          Recevoir un nouveau lien
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="password" className={labelClass}>
          Nouveau mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="confirmation" className={labelClass}>
          Confirmation
        </label>
        <input
          id="confirmation"
          name="confirmation"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className={inputClass}
        />
      </div>

      <p className={hintClass}>8 caractères minimum.</p>

      {error ? (
        <p role="alert" className={errorClass}>
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[0.95rem] font-medium text-paper transition-colors hover:bg-sage disabled:opacity-60"
      >
        {pending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        Enregistrer le mot de passe
      </button>
    </form>
  );
}
