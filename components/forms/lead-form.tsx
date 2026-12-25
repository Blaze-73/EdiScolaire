"use client";

import { useState } from "react";
import { ArrowUpRight, Check, ChevronDown, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export type LeadField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  options?: string[];
  required?: boolean;
  placeholder?: string;
  span?: 1 | 2;
};

export function LeadForm({
  intent,
  fields,
  submitLabel = "Envoyer la demande",
  note,
  defaults,
  context,
  channel = site.whatsapp,
  className,
}: {
  intent: string;
  fields: LeadField[];
  submitLabel?: string;
  note?: string;
  /** Valeurs préremplies, par nom de champ. */
  defaults?: Record<string, string>;
  /** Ligne de contexte ajoutée au message (offre choisie, tarif…). */
  context?: string;
  /** Numéro WhatsApp qui reçoit la demande. */
  channel?: string;
  className?: string;
}) {
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = fields
      .map((field) => {
        const value = String(data.get(field.name) ?? "").trim();
        return value ? `${field.label} : ${value}` : null;
      })
      .filter(Boolean);

    const composed = [
      `Bonjour Ecolic,`,
      `Demande : ${intent}.`,
      ...(context ? [context] : []),
      "",
      ...lines,
    ].join("\n");
    setMessage(composed);
    window.open(whatsappLink(composed, channel), "_blank", "noopener,noreferrer");
  }

  if (message) {
    return (
      <div className={cn("rounded-card border border-line bg-paper p-6 md:p-8", className)}>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-saffron-3 text-ink">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 font-display text-[1.4rem] leading-tight tracking-[-0.02em] text-ink">
          Votre demande est prête.
        </h2>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">
          WhatsApp devrait s’être ouvert avec votre message. S’il ne l’est pas,
          utilisez l’un des liens ci-dessous.
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={whatsappLink(message, channel)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.9rem] font-medium text-paper hover:bg-sage"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ouvrir WhatsApp
          </a>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(
              `Demande · ${intent}`,
            )}&body=${encodeURIComponent(message)}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/30 bg-paper/60 px-5 py-2.5 text-[0.9rem] text-ink hover:border-ink/55 hover:bg-paper-2 dark:border-ink/40 dark:bg-paper-2/60 dark:hover:border-ink/65 dark:hover:bg-paper-3/70"
          >
            Envoyer par e-mail
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <button
          type="button"
          onClick={() => setMessage(null)}
          className="mt-4 text-[0.8rem] text-ink-3 underline underline-offset-4 hover:text-ink"
        >
          Modifier ma demande
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("rounded-card border border-line bg-paper p-6 md:p-8", className)}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.span === 2 ? "sm:col-span-2" : undefined}>
            <label
              htmlFor={`field-${field.name}`}
              className="block text-[0.78rem] font-medium uppercase tracking-[0.08em] text-ink-2"
            >
              {field.label}
              {field.required ? (
                <span aria-hidden="true" className="ms-1 text-saffron-2">
                  *
                </span>
              ) : null}
            </label>

            {field.type === "textarea" ? (
              <textarea
                id={`field-${field.name}`}
                name={field.name}
                required={field.required}
                placeholder={field.placeholder}
                defaultValue={defaults?.[field.name]}
                rows={4}
                className="mt-2 w-full rounded-lg border border-ink/25 bg-paper-2/50 px-3.5 py-3 text-[0.92rem] text-ink placeholder:text-ink-3 focus:border-ochre focus:bg-paper focus:outline-none dark:border-ink/35 dark:bg-paper-2/70 dark:focus:bg-paper-2"
              />
            ) : field.type === "select" ? (
              <div className="relative mt-2">
                <select
                  id={`field-${field.name}`}
                  name={field.name}
                  required={field.required}
                  defaultValue={defaults?.[field.name] ?? ""}
                  className="w-full appearance-none rounded-lg border border-ink/25 bg-paper-2/50 py-3 ps-3.5 pe-10 text-[0.92rem] text-ink focus:border-ochre focus:bg-paper focus:outline-none dark:border-ink/35 dark:bg-paper-2/70 dark:focus:bg-paper-2"
                >
                  <option value="" disabled>
                    Choisir…
                  </option>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3"
                  aria-hidden="true"
                />
              </div>
            ) : (
              <input
                id={`field-${field.name}`}
                name={field.name}
                type={field.type ?? "text"}
                required={field.required}
                placeholder={field.placeholder}
                defaultValue={defaults?.[field.name]}
                className="mt-2 w-full rounded-lg border border-ink/25 bg-paper-2/50 px-3.5 py-3 text-[0.92rem] text-ink placeholder:text-ink-3 focus:border-ochre focus:bg-paper focus:outline-none dark:border-ink/35 dark:bg-paper-2/70 dark:focus:bg-paper-2"
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink px-6 py-3 text-[0.92rem] font-medium text-paper transition-colors hover:bg-sage"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {submitLabel}
        </button>
        <p className="text-[0.75rem] leading-relaxed text-ink-3">
          {note ?? "Vos informations servent uniquement à traiter votre demande."}
        </p>
      </div>
    </form>
  );
}
