"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { errorClass, inputClass, labelClass } from "./styles";

export function ForgotPasswordForm() {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getBrowserSupabase();
    if (!supabase) {
      setError("L’espace membre n’est pas encore configuré sur ce site.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();

    setPending(true);
    setError(null);

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?suite=${encodeURIComponent("/reinitialiser-mot-de-passe")}`,
    });

    setPending(false);

    if (resetError) {
      setError("L’envoi a échoué. Réessayez dans un instant.");
      return;
    }

    // Même réponse dans tous les cas : on n'indique jamais si un compte existe.
    setSent(true);
  }

  if (sent) {
    return (
      <div>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-saffron-3 text-ink">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-ink">
          Vérifiez votre boîte mail.
        </h2>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">
          Si un compte existe avec cette adresse, un lien de réinitialisation vient
          d’être envoyé. Ouvrez-le dans ce navigateur : il vous demande un nouveau mot
          de passe.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="email" className={labelClass}>
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="vous@exemple.ma"
          className={inputClass}
        />
      </div>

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
        Recevoir le lien
      </button>
    </form>
  );
}
