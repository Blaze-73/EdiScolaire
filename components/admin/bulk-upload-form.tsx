"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Paperclip, Upload } from "lucide-react";
import type { ImportResult } from "@/app/admin/documents/actions";
import { extractPdfPreview } from "@/components/admin/pdf-cover";
import { buttonClass } from "@/components/ui/button";
import { cycles, kinds } from "@/content/taxonomy";
import type { Cycle, ResourceKind } from "@/content/types";
import { cn, plural } from "@/lib/utils";

const label = "block text-[0.75rem] font-medium uppercase tracking-[0.08em] text-ink-3";
const field =
  "mt-1.5 w-full rounded-lg border border-ink/25 bg-paper-2/50 px-3.5 py-2.5 text-[0.9rem] text-ink transition-colors focus:border-saffron-2 focus:bg-paper focus:outline-none disabled:opacity-60 dark:border-ink/35 dark:bg-paper-2/70 dark:focus:bg-paper-2";

type Outcome = { name: string; ok: boolean; error?: string };

/**
 * Envoi de plusieurs PDF en une fois : le type, le cycle et le niveau sont
 * choisis une seule fois, puis chaque fichier part l'un après l'autre.
 */
export function BulkUploadForm({
  action,
}: {
  action: (formData: FormData) => Promise<ImportResult>;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [kind, setKind] = useState<ResourceKind>("fiche");
  const [cycle, setCycle] = useState<Cycle>("primaire");
  const [niveau, setNiveau] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number; name: string } | null>(
    null,
  );
  const [outcomes, setOutcomes] = useState<Outcome[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const cycleLevels = cycles.find((item) => item.id === cycle)?.levels ?? [];

  function onCycleChange(event: ChangeEvent<HTMLSelectElement>) {
    const next = event.currentTarget.value as Cycle;
    setCycle(next);
    const nextLevels = cycles.find((item) => item.id === next)?.levels ?? [];
    if (niveau && !nextLevels.includes(niveau)) setNiveau("");
  }

  function onFilesChange(event: ChangeEvent<HTMLInputElement>) {
    setFiles(Array.from(event.currentTarget.files ?? []));
    setOutcomes(null);
    setError(null);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    if (!files.length) {
      setError("Choisissez au moins un fichier PDF.");
      return;
    }

    setBusy(true);
    setError(null);
    setOutcomes(null);
    const results: Outcome[] = [];

    for (let index = 0; index < files.length; index++) {
      const file = files[index];
      setProgress({ done: index, total: files.length, name: file.name });

      // Couverture et aperçu tirés du PDF avant l'envoi ; si la lecture échoue,
      // le PDF part quand même et l'administration pourra régénérer l'aperçu.
      let pages: number | null = null;
      let cover: File | null = null;
      let extra: { name: string; file: File }[] = [];
      try {
        const preview = await extractPdfPreview(file, kind);
        pages = preview.pages > 0 ? preview.pages : null;
        cover = preview.cover;
        extra = preview.extra;
      } catch (error) {
        console.error("apercu:", error);
      }

      const formData = new FormData();
      formData.set("kind", kind);
      formData.set("cycle", cycle);
      formData.set("niveau", niveau);
      if (pages) formData.set("pages", String(pages));
      if (cover) formData.set("cover", cover);
      for (const item of extra) formData.set(item.name, item.file);
      formData.set("file", file);

      let result: ImportResult;
      try {
        result = await action(formData);
      } catch {
        result = { ok: false, title: file.name, error: "Envoi interrompu. Réessayez." };
      }

      results.push({
        name: file.name,
        ok: result.ok,
        error: result.ok ? undefined : result.error,
      });
      setOutcomes([...results]);
    }

    setProgress(null);
    setBusy(false);
    setFiles([]);
    if (inputRef.current) inputRef.current.value = "";
  }

  const created = outcomes?.filter((item) => item.ok).length ?? 0;
  const failed = outcomes?.filter((item) => !item.ok) ?? [];

  return (
    <div className="grid gap-5">
      <form
        onSubmit={onSubmit}
        className="rounded-card border border-line bg-paper p-5 shadow-card sm:p-6"
      >
        <fieldset disabled={busy} className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="bulk-kind" className={label}>
                Type
              </label>
              <select
                id="bulk-kind"
                name="kind"
                value={kind}
                onChange={(event) => setKind(event.currentTarget.value as ResourceKind)}
                className={field}
              >
                {(Object.keys(kinds) as ResourceKind[]).map((item) => (
                  <option key={item} value={item}>
                    {kinds[item].label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="bulk-cycle" className={label}>
                Cycle
              </label>
              <select
                id="bulk-cycle"
                name="cycle"
                value={cycle}
                onChange={onCycleChange}
                className={field}
              >
                {cycles.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="bulk-niveau" className={label}>
                Niveau (facultatif)
              </label>
              <select
                id="bulk-niveau"
                name="niveau"
                value={niveau}
                onChange={(event) => setNiveau(event.currentTarget.value)}
                className={field}
              >
                <option value="">Sans niveau (tous niveaux)</option>
                {cycleLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <p className="-mt-2 text-[0.78rem] text-ink-2">
            Ces trois choix s’appliquent à tous les fichiers de l’envoi.
          </p>

          <div>
            <label htmlFor="bulk-files" className={label}>
              Fichiers PDF
            </label>
            <label
              className={cn(
                "mt-1.5 flex min-w-0 cursor-pointer items-center gap-2.5 rounded-lg border border-dashed px-3.5 py-3 text-[0.85rem] transition-colors duration-200 focus-within:border-saffron-2",
                files.length
                  ? "border-saffron-2/60 bg-saffron-3/30 text-ink"
                  : "border-line bg-paper-2/40 text-ink-2 hover:border-saffron-2 hover:bg-saffron-3/30",
              )}
            >
              <Paperclip className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
              <span className="truncate">
                {files.length
                  ? `${files.length} ${plural(files.length, "fichier", "fichiers")} choisi${files.length > 1 ? "s" : ""}`
                  : "Choisir des PDF (plusieurs à la fois)"}
              </span>
              <input
                ref={inputRef}
                id="bulk-files"
                type="file"
                name="files"
                accept="application/pdf,.pdf"
                multiple
                required
                onChange={onFilesChange}
                className="sr-only"
              />
            </label>
            <p className="mt-1.5 text-[0.75rem] text-ink-3">
              25 Mo maximum par fichier. Le nom de chaque fichier (sans « .pdf ») devient le
              titre du document. La première page devient la couverture et l’aperçu public.
            </p>

            {files.length ? (
              <ul className="mt-3 max-h-48 divide-y divide-line-soft overflow-y-auto rounded-lg border border-line bg-paper-2/40 text-[0.8rem] text-ink-2">
                {files.map((file, index) => (
                  <li key={`${file.name}-${index}`} className="truncate px-3 py-2">
                    {file.name}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-line-soft pt-5">
            <button
              type="submit"
              disabled={busy}
              className={cn(buttonClass({ variant: "saffron", size: "lg" }), "max-sm:w-full")}
            >
              {busy ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Upload className="h-4 w-4" aria-hidden="true" />
              )}
              {busy
                ? "Envoi en cours…"
                : files.length > 1
                  ? `Envoyer les ${files.length} PDF`
                  : "Envoyer les PDF"}
            </button>
            {progress ? (
              <p className="text-[0.82rem] text-ink-2" role="status">
                Envoi {progress.done + 1} sur {progress.total} :{" "}
                <span className="text-ink">{progress.name}</span>
              </p>
            ) : null}
          </div>
        </fieldset>
      </form>

      {error ? (
        <p className="rounded-card border border-clay/40 bg-clay/10 px-4 py-3 text-[0.85rem] text-ink">
          {error}
        </p>
      ) : null}

      {outcomes ? (
        <div
          className={cn(
            "rounded-card border px-4 py-4 text-[0.85rem] text-ink",
            failed.length ? "border-line bg-paper-2" : "border-sage/40 bg-sage/10",
          )}
          role="status"
        >
          <p>
            {created} {plural(created, "document créé et en ligne", "documents créés et en ligne")}
            {failed.length ? ` · ${failed.length} ${plural(failed.length, "fichier", "fichiers")} non envoyé${failed.length > 1 ? "s" : ""}` : ""}
          </p>
          {failed.length ? (
            <ul className="mt-3 grid gap-1.5 text-[0.8rem] text-ink-2">
              {failed.map((item, index) => (
                <li key={`${item.name}-${index}`} className="break-words">
                  <span className="text-ink">{item.name}</span> — {item.error}
                </li>
              ))}
            </ul>
          ) : null}
          <Link
            href="/admin/documents"
            className={cn(buttonClass({ variant: "outline", size: "sm" }), "mt-4")}
          >
            Voir les documents
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </div>
  );
}
