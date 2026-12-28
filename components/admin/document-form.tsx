"use client";

import { useState, type ChangeEvent } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Paperclip, Save } from "lucide-react";
import { CoverPicker, usePdfCover } from "@/components/admin/pdf-cover";
import { cycles, kinds } from "@/content/taxonomy";
import type { Cycle, ResourceKind } from "@/content/types";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const label = "block text-[0.75rem] font-medium uppercase tracking-[0.08em] text-ink-3";
const field =
  "mt-1.5 w-full rounded-lg border border-ink/25 bg-paper-2/50 px-3.5 py-2.5 text-[0.9rem] text-ink transition-colors focus:border-saffron-2 focus:bg-paper focus:outline-none dark:border-ink/35 dark:bg-paper-2/70 dark:focus:bg-paper-2";

export type DocumentFormValues = {
  title: string;
  kind: ResourceKind;
  cycle: Cycle;
  niveau: string;
  summary: string;
};

function Submit({ label: text, busy }: { label: string; busy?: boolean }) {
  const { pending } = useFormStatus();
  const waiting = pending || busy;

  return (
    <button
      type="submit"
      disabled={waiting}
      className={cn(buttonClass({ variant: "saffron", size: "lg" }), "max-sm:w-full")}
    >
      {waiting ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <Save className="h-4 w-4" aria-hidden="true" />
      )}
      {pending ? "Enregistrement…" : busy ? "Préparation de l’image…" : text}
    </button>
  );
}

export function DocumentForm({
  action,
  values,
  slug,
  submitLabel,
  pdfHint,
}: {
  action: (formData: FormData) => void | Promise<void>;
  values?: DocumentFormValues;
  slug?: string;
  submitLabel: string;
  pdfHint?: string;
}) {
  const [file, setFile] = useState<File | null>(null);
  const cover = usePdfCover(file);
  const [cycle, setCycle] = useState<Cycle>(values?.cycle ?? "primaire");
  const [niveau, setNiveau] = useState(values?.niveau ?? "");
  const cycleLevels = cycles.find((item) => item.id === cycle)?.levels ?? [];
  // Garde l’ancien niveau d’un document existant, même s’il n’est plus dans la liste.
  const niveauOptions =
    niveau && !cycleLevels.includes(niveau) ? [niveau, ...cycleLevels] : cycleLevels;

  function onCycleChange(event: ChangeEvent<HTMLSelectElement>) {
    const next = event.currentTarget.value as Cycle;
    setCycle(next);
    const nextLevels = cycles.find((item) => item.id === next)?.levels ?? [];
    if (niveau && !nextLevels.includes(niveau)) setNiveau("");
  }

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setFile(event.currentTarget.files?.[0] ?? null);
  }

  return (
    <form action={action} className="rounded-card border border-line bg-paper p-5 shadow-card sm:p-6">
      {slug ? <input type="hidden" name="slug" value={slug} /> : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="title" className={label}>
            Titre
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            minLength={3}
            defaultValue={values?.title ?? ""}
            placeholder="Lecture et compréhension · CE1"
            className={field}
          />
          {slug ? (
            <p className="mt-1.5 text-[0.75rem] text-ink-3">
              Adresse fixe : <code>documents/{slug}</code>
            </p>
          ) : (
            <p className="mt-1.5 text-[0.75rem] text-ink-3">
              L’adresse de la page est créée à partir du titre. Elle ne change plus
              ensuite.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="kind" className={label}>
            Type
          </label>
          <select id="kind" name="kind" defaultValue={values?.kind ?? "fiche"} className={field}>
            {(Object.keys(kinds) as ResourceKind[]).map((kind) => (
              <option key={kind} value={kind}>
                {kinds[kind].label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cycle" className={label}>
            Cycle
          </label>
          <select
            id="cycle"
            name="cycle"
            value={cycle}
            onChange={onCycleChange}
            className={field}
          >
            {cycles.map((cycle) => (
              <option key={cycle.id} value={cycle.id}>
                {cycle.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="niveau" className={label}>
            Niveau (facultatif)
          </label>
          <select
            id="niveau"
            name="niveau"
            value={niveau}
            onChange={(event) => setNiveau(event.currentTarget.value)}
            className={field}
          >
            <option value="">Sans niveau (tous niveaux)</option>
            {niveauOptions.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-[0.75rem] text-ink-3">
            La liste suit le cycle choisi. Laissez vide pour un document sans niveau.
          </p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="summary" className={label}>
            Résumé
          </label>
          <textarea
            id="summary"
            name="summary"
            rows={3}
            defaultValue={values?.summary ?? ""}
            placeholder="Une phrase claire : ce que l’élève travaille, ce que l’enseignant reçoit."
            className={field}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="file" className={label}>
            Fichier PDF
          </label>
          <label
            className={cn(
              "mt-1.5 flex min-w-0 cursor-pointer items-center gap-2.5 rounded-lg border border-dashed px-3.5 py-3 text-[0.85rem] transition-colors duration-200 focus-within:border-saffron-2",
              file
                ? "border-saffron-2/60 bg-saffron-3/30 text-ink"
                : "border-line bg-paper-2/40 text-ink-2 hover:border-saffron-2 hover:bg-saffron-3/30",
            )}
          >
            <Paperclip className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
            <span className="truncate">
              {file?.name ?? (slug ? "Choisir un PDF (facultatif)" : "Choisir un PDF")}
            </span>
            <input
              id="file"
              type="file"
              name="file"
              accept="application/pdf,.pdf"
              required={!slug}
              onChange={onChange}
              className="sr-only"
            />
          </label>
          <p className="mt-1.5 text-[0.75rem] text-ink-3">
            {pdfHint ?? "25 Mo maximum. Le PDF est obligatoire pour créer le document."}
          </p>
          <CoverPicker
            cover={cover}
            hint="Choisissez une page du PDF : elle devient l’image de couverture du document."
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line-soft pt-5">
        <Submit label={submitLabel} busy={cover.loading} />
      </div>
    </form>
  );
}
