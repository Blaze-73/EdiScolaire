"use client";

import { useState, type ChangeEvent } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Paperclip, Upload } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Action = (formData: FormData) => void | Promise<void>;

function SubmitButton({
  label,
  pendingLabel,
  variant = "saffron",
  icon,
}: {
  label: string;
  pendingLabel: string;
  variant?: "saffron" | "outline" | "clay";
  icon?: "upload" | "trash";
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        buttonClass({ variant, size: "sm" }),
        "shrink-0 max-sm:w-full",
      )}
    >
      {pending ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
      ) : icon === "upload" ? (
        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
      ) : null}
      {pending ? pendingLabel : label}
    </button>
  );
}

/** Sélecteur de PDF + bouton d'envoi, avec attente visible pendant l'upload. */
export function UploadForm({
  slug,
  title,
  isOnline,
  action,
  deleteAction,
}: {
  slug: string;
  title: string;
  isOnline: boolean;
  action: Action;
  deleteAction: Action;
}) {
  const [fileName, setFileName] = useState<string | null>(null);

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setFileName(event.currentTarget.files?.[0]?.name ?? null);
  }

  return (
    <div className="mt-4 flex flex-col gap-2 border-t border-line-soft pt-4 sm:flex-row sm:items-center">
      <form
        action={action}
        className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center"
      >
        <input type="hidden" name="slug" value={slug} />
        <label
          className={cn(
            "flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-full border border-dashed px-3.5 py-2.5 text-[0.8rem] transition-colors duration-200",
            "focus-within:border-saffron-2 focus-within:bg-saffron-3/40",
            fileName
              ? "border-saffron-2/60 bg-saffron-3/30 text-ink"
              : "border-line bg-paper-2/40 text-ink-2 hover:border-saffron-2 hover:bg-saffron-3/30",
          )}
        >
          <Paperclip className="h-3.5 w-3.5 shrink-0 text-ink-3" aria-hidden="true" />
          <span className="truncate">{fileName ?? "Choisir un PDF"}</span>
          <input
            type="file"
            name="file"
            accept="application/pdf,.pdf"
            required
            onChange={onChange}
            aria-label={`Fichier PDF de ${title}`}
            className="sr-only"
          />
        </label>
        <SubmitButton
          label={isOnline ? "Remplacer" : "Envoyer"}
          pendingLabel="Envoi…"
          icon="upload"
        />
      </form>

      {isOnline ? (
        <form action={deleteAction} className="sm:shrink-0">
          <input type="hidden" name="slug" value={slug} />
          <SubmitButton label="Retirer" pendingLabel="Retrait…" variant="clay" />
        </form>
      ) : null}
    </div>
  );
}
