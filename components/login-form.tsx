"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";

export function LoginForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-card border border-line bg-paper p-6 md:p-8">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-saffron-3 text-ink">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-ink">
          L&apos;espace membre ouvre bientôt.
        </h2>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">
          Les comptes sont créés à l&apos;ouverture de votre abonnement. En attendant, écrivez-nous :
          nous ouvrons les accès au fur et à mesure.
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.9rem] font-medium text-paper hover:bg-sage"
          >
            Demander mon accès
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full border border-line px-5 py-2.5 text-[0.9rem] text-ink hover:bg-paper-2"
          >
            Revenir
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-card border border-line bg-paper p-6 md:p-8"
    >
      <h2 className="font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-ink">
        Se connecter
      </h2>
      <p className="mt-1.5 text-[0.85rem] text-ink-2">
        Accédez à vos ressources et à vos téléchargements.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="email"
            className="block text-[0.75rem] font-medium uppercase tracking-[0.08em] text-ink-3"
          >
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="vous@exemple.ma"
            className="mt-2 w-full rounded-lg border border-line bg-paper-2/40 px-3.5 py-3 text-[0.92rem] text-ink placeholder:text-ink-3/70 focus:border-saffron-2 focus:bg-paper focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block text-[0.75rem] font-medium uppercase tracking-[0.08em] text-ink-3"
          >
            Mot de passe
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="mt-2 w-full rounded-lg border border-line bg-paper-2/40 px-3.5 py-3 text-[0.92rem] text-ink focus:border-saffron-2 focus:bg-paper focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-ink px-6 py-3 text-[0.92rem] font-medium text-paper transition-colors hover:bg-sage"
      >
        Se connecter
      </button>

      <p className="mt-4 text-[0.75rem] leading-relaxed text-ink-3">
        L&apos;espace membre s&apos;ouvre avec les premiers abonnements. Pas encore de compte ?
        Demandez votre accès — nous créons les comptes manuellement.
      </p>
    </form>
  );
}
