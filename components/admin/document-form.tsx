"use client";

import { useState, type ChangeEvent } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Paperclip, Save } from "lucide-react";
import { allLevels, cycles, domaines, kinds } from "@/content/taxonomy";
import type { Cycle, Domaine, ResourceKind } from "@/content/types";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const label = "block text-[0.75rem] font-medium uppercase tracking-[0.08em] text-ink-3";
const field =
  "mt-1.5 w-full rounded-lg border border-line bg-paper-2/40 px-3.5 py-2.5 text-[0.9rem] text-ink transition-colors focus:border-saffron-2 focus:bg-paper focus:outline-none";

const tones = [
  { value: "paper", label: "Papier" },
  { value: "sage", label: "Sauge" },
  { value: "saffron", label: "Safran" },
  { value: "clay", label: "Terre" },
  { value: "ink", label: "Encre" },
];

export type DocumentFormValues = {
  title: string;
  kind: ResourceKind;
  cycle: Cycle;
  domaine: Domaine | "";
  niveau: string;
  summary: string;
  pages: number;
  price: number | null;
  tone: string;
  visibility: "public" | "abonnes";
  published_at: string;
};

function Submit({ label: text }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(buttonClass({ variant: "saffron", size: "lg" }), "max-sm:w-full")}
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <Save className="h-4 w-4" aria-hidden="true" />
      )}
      {pending ? "Enregistrement…" : text}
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
  const [fileName, setFileName] = useState<string | null>(null);

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setFileName(event.currentTarget.files?.[0]?.name ?? null);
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
          <select id="cycle" name="cycle" defaultValue={values?.cycle ?? "primaire"} className={field}>
            {cycles.map((cycle) => (
              <option key={cycle.id} value={cycle.id}>
                {cycle.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="domaine" className={label}>
            Domaine
          </label>
          <select id="domaine" name="domaine" defaultValue={values?.domaine ?? ""} className={field}>
            <option value="">Aucun (formation)</option>
            {(Object.keys(domaines) as Domaine[]).map((domaine) => (
              <option key={domaine} value={domaine}>
                {domaines[domaine]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="niveau" className={label}>
            Niveau
          </label>
          <input
            id="niveau"
            name="niveau"
            type="text"
            required
            defaultValue={values?.niveau ?? ""}
            placeholder="1re année primaire, Tronc commun…"
            list="niveaux"
            className={field}
          />
          <datalist id="niveaux">
            {allLevels.map((level) => (
              <option key={level} value={level} />
            ))}
          </datalist>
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

        <div>
          <label htmlFor="pages" className={label}>
            Pages
          </label>
          <input
            id="pages"
            name="pages"
            type="number"
            min={0}
            max={2000}
            defaultValue={values?.pages ?? 0}
            className={field}
          />
        </div>

        <div>
          <label htmlFor="price" className={label}>
            Prix à l’unité (DH)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min={0}
            max={99999}
            defaultValue={values?.price ?? ""}
            placeholder="Vide = inclus dans l’abonnement"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="tone" className={label}>
            Couleur de la couverture
          </label>
          <select id="tone" name="tone" defaultValue={values?.tone ?? "paper"} className={field}>
            {tones.map((tone) => (
              <option key={tone.value} value={tone.value}>
                {tone.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="published_at" className={label}>
            Date de parution
          </label>
          <input
            id="published_at"
            name="published_at"
            type="date"
            defaultValue={values?.published_at ?? new Date().toISOString().slice(0, 10)}
            className={field}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="visibility" className={label}>
            Accès
          </label>
          <select
            id="visibility"
            name="visibility"
            defaultValue={values?.visibility ?? "abonnes"}
            className={field}
          >
            <option value="abonnes">Réservé aux abonnés</option>
            <option value="public">Offert à tous (fiche gratuite)</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="file" className={label}>
            Fichier PDF
          </label>
          <label
            className={cn(
              "mt-1.5 flex min-w-0 cursor-pointer items-center gap-2.5 rounded-lg border border-dashed px-3.5 py-3 text-[0.85rem] transition-colors duration-200 focus-within:border-saffron-2",
              fileName
                ? "border-saffron-2/60 bg-saffron-3/30 text-ink"
                : "border-line bg-paper-2/40 text-ink-2 hover:border-saffron-2 hover:bg-saffron-3/30",
            )}
          >
            <Paperclip className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
            <span className="truncate">{fileName ?? "Choisir un PDF (facultatif)"}</span>
            <input
              id="file"
              type="file"
              name="file"
              accept="application/pdf,.pdf"
              onChange={onChange}
              className="sr-only"
            />
          </label>
          <p className="mt-1.5 text-[0.75rem] text-ink-3">
            {pdfHint ?? "25 Mo maximum. Sans fichier, le document reste listé comme « sans PDF »."}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line-soft pt-5">
        <Submit label={submitLabel} />
      </div>
    </form>
  );
}
