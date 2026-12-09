"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { errorClass, hintClass, inputClass, labelClass } from "@/components/auth/styles";

type Feedback = { kind: "ok" | "error"; text: string } | null;

export function AccountForm({ fullName }: { fullName: string }) {
  const router = useRouter();
  const [savingName, setSavingName] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [nameFeedback, setNameFeedback] = useState<Feedback>(null);
  const [passwordFeedback, setPasswordFeedback] = useState<Feedback>(null);

  async function saveName(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getBrowserSupabase();
    if (!supabase) return;

    const form = new FormData(event.currentTarget);
    const value = String(form.get("full_name") ?? "").trim();
    if (!value) {
      setNameFeedback({ kind: "error", text: "Indiquez votre nom." });
      return;
    }

    setSavingName(true);
    setNameFeedback(null);

    const { data: userData } = await supabase.auth.getUser();
    const { error } = await supabase
      .from("profiles")
      .update({ full_name: value })
      .eq("id", userData.user?.id ?? "");

    setSavingName(false);
    setNameFeedback(
      error
        ? { kind: "error", text: "La modification n’a pas pu être enregistrée." }
        : { kind: "ok", text: "Nom mis à jour." },
    );
    if (!error) router.refresh();
  }

  async function savePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getBrowserSupabase();
    if (!supabase) return;

    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    const confirmation = String(form.get("confirmation") ?? "");

    if (password.length < 8) {
      setPasswordFeedback({
        kind: "error",
        text: "Choisissez un mot de passe d’au moins 8 caractères.",
      });
      return;
    }
    if (password !== confirmation) {
      setPasswordFeedback({ kind: "error", text: "Les deux mots de passe diffèrent." });
      return;
    }

    setSavingPassword(true);
    setPasswordFeedback(null);

    const { error } = await supabase.auth.updateUser({ password });

    setSavingPassword(false);
    setPasswordFeedback(
      error
        ? { kind: "error", text: "Le mot de passe n’a pas pu être modifié." }
        : { kind: "ok", text: "Mot de passe modifié." },
    );
    if (!error) (event.target as HTMLFormElement).reset();
  }

  return (
    <div className="space-y-8">
      <form onSubmit={saveName} className="rounded-card border border-line bg-paper p-6">
        <h2 className="font-display text-[1.15rem] tracking-[-0.02em] text-ink">
          Mon nom
        </h2>
        <div className="mt-4">
          <label htmlFor="full_name" className={labelClass}>
            Nom affiché
          </label>
          <input
            id="full_name"
            name="full_name"
            type="text"
            defaultValue={fullName}
            autoComplete="name"
            className={inputClass}
          />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={savingName}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.88rem] font-medium text-paper transition-colors hover:bg-sage disabled:opacity-60"
          >
            {savingName ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : null}
            Enregistrer
          </button>
          {nameFeedback ? (
            <p
              role="status"
              className={
                nameFeedback.kind === "ok"
                  ? "inline-flex items-center gap-1.5 text-[0.8rem] text-ink-2"
                  : "text-[0.8rem] text-clay"
              }
            >
              {nameFeedback.kind === "ok" ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : null}
              {nameFeedback.text}
            </p>
          ) : null}
        </div>
      </form>

      <form
        onSubmit={savePassword}
        className="rounded-card border border-line bg-paper p-6"
        noValidate
      >
        <h2 className="font-display text-[1.15rem] tracking-[-0.02em] text-ink">
          Mon mot de passe
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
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
        </div>
        <p className={hintClass}>8 caractères minimum.</p>

        {passwordFeedback ? (
          <p
            role="status"
            className={
              passwordFeedback.kind === "error" ? errorClass : "mt-4 text-[0.8rem] text-ink-2"
            }
          >
            {passwordFeedback.text}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={savingPassword}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[0.88rem] font-medium text-ink transition-colors hover:bg-paper-2 disabled:opacity-60"
        >
          {savingPassword ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : null}
          Modifier le mot de passe
        </button>
      </form>
    </div>
  );
}
