"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Images, Loader2 } from "lucide-react";
import type { ImportResult } from "@/app/admin/documents/actions";
import { extractPdfPreview } from "@/components/admin/pdf-cover";
import { buttonClass } from "@/components/ui/button";
import type { ResourceKind } from "@/content/types";
import { cn, plural } from "@/lib/utils";

/**
 * Documents envoyés sans couverture : un clic lit chaque PDF en ligne, dessine
 * sa première page et ses pages d'aperçu, puis les enregistre.
 */
export function MissingPreviews({
  items,
  action,
}: {
  items: { slug: string; kind: ResourceKind; title: string }[];
  action: (formData: FormData) => Promise<ImportResult>;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const [done, setDone] = useState(0);

  if (!items.length) return null;

  async function run() {
    if (busy) return;
    setBusy(true);
    setFailed([]);
    setDone(0);
    const errors: string[] = [];

    for (let index = 0; index < items.length; index++) {
      const item = items[index];
      setProgress({ done: index, total: items.length });
      try {
        const response = await fetch(`/api/pdf/${item.slug}`);
        if (!response.ok) throw new Error("PDF illisible");
        const blob = await response.blob();
        const asset = await extractPdfPreview(
          new File([blob], `${item.slug}.pdf`, { type: "application/pdf" }),
          item.kind,
        );
        if (!asset.cover) throw new Error("Couverture impossible");

        const formData = new FormData();
        formData.set("slug", item.slug);
        formData.set("pages", String(asset.pages));
        formData.set("cover", asset.cover);
        for (const extra of asset.extra) formData.set(extra.name, extra.file);

        const result = await action(formData);
        if (!result.ok) throw new Error(result.error ?? "Enregistrement impossible");
        setDone((count) => count + 1);
      } catch (error) {
        errors.push(
          `${item.title} — ${error instanceof Error ? error.message : "échec"}`,
        );
      }
    }

    setProgress(null);
    setBusy(false);
    setFailed(errors);
    router.refresh();
  }

  return (
    <div className="mt-6 rounded-card border border-line bg-paper p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.92rem] font-medium text-ink">
            {items.length} document{items.length > 1 ? "s" : ""} sans couverture ni aperçu
          </p>
          <p className="mt-1 text-[0.8rem] text-ink-2">
            La première page de chaque PDF devient sa couverture et son aperçu public.
          </p>
        </div>
        <button
          type="button"
          onClick={run}
          disabled={busy}
          className={cn(buttonClass({ variant: "outline", size: "sm" }), "shrink-0")}
        >
          {busy ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {busy && progress
            ? `Préparation ${progress.done + 1} sur ${progress.total}…`
            : `Créer ${items.length} ${plural(items.length, "couverture", "couvertures")}`}
        </button>
      </div>

      {done ? (
        <p className="mt-3 text-[0.82rem] text-ink-2" role="status">
          {done} {plural(done, "couverture créée", "couvertures créées")}.
        </p>
      ) : null}

      {failed.length ? (
        <ul className="mt-3 grid gap-1.5 text-[0.8rem] text-ink-2">
          {failed.map((message, index) => (
            <li key={`${message}-${index}`} className="break-words">
              {message}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
