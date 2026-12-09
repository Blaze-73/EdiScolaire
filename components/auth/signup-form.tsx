"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { errorClass, hintClass, inputClass, labelClass } from "./styles";

export function SignupForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [role, setRole] = useState<"enseignant" | "ecole">("enseignant");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getBrowserSupabase();
    if (!supabase) {
      setError("L’espace membre n’est pas encore configuré sur ce site.");
      return;
    }

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const fullName = String(form.get("full_name") ?? "").trim();
    const schoolName = String(form.get("school_name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();

    if (password.length < 8) {
      setError("Choisissez un mot de passe d’au moins 8 caractères.");
      return;
    }
    if (role === "ecole" && !schoolName) {
      setError("Indiquez le nom de votre établissement.");
      return;
    }

    setPending(true);
    setError(null);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role,
          school_name: schoolName || null,
          phone: phone || null,
        },
        emailRedirectTo: `${window.location.origin}/auth/callback?suite=/espace`,
      },
    });

    if (signUpError) {
      const message = signUpError.message.toLowerCase();
      setError(
        message.includes("already registered")
          ? "Un compte existe déjà avec cet e-mail. Connectez-vous ou demandez un nouveau mot de passe."
          : message.includes("password")
            ? "Ce mot de passe est refusé : choisissez-en un plus robuste."
            : "L’inscription a échoué. Réessayez dans un instant.",
      );
      setPending(false);
      return;
    }

    if (data.session) {
      router.replace("/espace");
      router.refresh();
      return;
    }

    setConfirmationSent(true);
    setPending(false);
  }

  if (confirmationSent) {
    return (
      <div>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-saffron-3 text-ink">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-ink">
          Votre compte est créé.
        </h2>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">
          Un e-mail de confirmation vient de partir. Ouvrez-le pour activer votre accès,
          puis revenez dans votre espace.
        </p>
        <p className="mt-3 text-[0.82rem] leading-relaxed text-ink-3">
          Rien reçu ? Vérifiez les indésirables, puis écrivez-nous : nous activons votre
          compte à la main.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="full_name" className={labelClass}>
          Nom complet
        </label>
        <input
          id="full_name"
          name="full_name"
          type="text"
          autoComplete="name"
          required
          placeholder="Prénom et nom"
          className={inputClass}
        />
      </div>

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

      <div>
        <label htmlFor="password" className={labelClass}>
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          className={inputClass}
        />
        <p className={hintClass}>8 caractères minimum.</p>
      </div>

      <div>
        <label htmlFor="role" className={labelClass}>
          Je m’inscris comme
        </label>
        <select
          id="role"
          name="role"
          value={role}
          onChange={(event) => setRole(event.target.value as "enseignant" | "ecole")}
          className={inputClass}
        >
          <option value="enseignant">Enseignant(e)</option>
          <option value="ecole">École / établissement</option>
        </select>
      </div>

      {role === "ecole" ? (
        <div>
          <label htmlFor="school_name" className={labelClass}>
            Établissement
          </label>
          <input
            id="school_name"
            name="school_name"
            type="text"
            required
            placeholder="Nom de l’école"
            className={inputClass}
          />
        </div>
      ) : null}

      <div>
        <label htmlFor="phone" className={labelClass}>
          Téléphone <span className="normal-case tracking-normal text-ink-3">(facultatif)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+212 …"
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
        Créer mon compte
      </button>

      <p className={hintClass}>
        Votre accès reste en attente jusqu’à la confirmation du paiement. Nous vous
        prévenons dès qu’il est ouvert.
      </p>
    </form>
  );
}
