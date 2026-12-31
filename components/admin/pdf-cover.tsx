"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { ChevronLeft, ChevronRight, Image as ImageIcon, Loader2 } from "lucide-react";
import type { ResourceKind } from "@/content/types";
import { cn } from "@/lib/utils";

/** Largeur de l'image rendue : 720 px suffisent pour une couverture et un aperçu. */
const PAGE_WIDTH = 720;
/** Pages d'aperçu envoyées : la couverture (page 1) + les pages 2 à 5. */
export const PREVIEW_PAGE_LIMIT = 5;

async function loadPdfjs() {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf/pdf.worker.min.mjs";
  return pdfjs;
}

/** Dessine une page du PDF dans un canvas et renvoie l'image JPEG. */
async function renderPageBlob(doc: PDFDocumentProxy, pageNumber: number): Promise<Blob> {
  const pdfPage = await doc.getPage(pageNumber);
  const base = pdfPage.getViewport({ scale: 1 });
  const viewport = pdfPage.getViewport({ scale: PAGE_WIDTH / base.width });
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D indisponible");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  await pdfPage.render({ canvasContext: context, viewport, canvas }).promise;
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85),
  );
  if (!blob) throw new Error("Image vide");
  return blob;
}

export type PdfPreviewAssets = {
  pages: number;
  cover: File | null;
  extra: { name: string; file: File }[];
};

/**
 * Prépare la couverture et les pages d'aperçu d'un PDF envoyé en lot : la
 * première page devient la couverture, les suivantes complètent l'aperçu.
 * Une fiche n'a qu'une page d'aperçu ; les autres documents en ont cinq.
 */
export async function extractPdfPreview(
  file: File,
  kind: ResourceKind,
): Promise<PdfPreviewAssets> {
  const pdfjs = await loadPdfjs();
  const data = new Uint8Array(await file.arrayBuffer());
  const task = pdfjs.getDocument({ data });
  const doc = await task.promise;
  const pages = doc.numPages;
  const limit = Math.min(pages, kind === "fiche" ? 1 : PREVIEW_PAGE_LIMIT);
  const extra: { name: string; file: File }[] = [];
  let cover: File | null = null;

  try {
    for (let number = 1; number <= limit; number++) {
      const blob = await renderPageBlob(doc, number);
      if (number === 1) {
        cover = new File([blob], "couverture.jpg", { type: "image/jpeg" });
      } else {
        const name = `apercu-${number}.jpg`;
        extra.push({
          name,
          file: new File([blob], name, { type: "image/jpeg" }),
        });
      }
    }
  } finally {
    release(doc);
  }

  return { pages, cover, extra };
}

/** Libère un document PDF, quelle que soit la version de pdf.js. */
function release(doc: PDFDocumentProxy | null) {
  if (!doc) return;
  const closable = doc as unknown as {
    destroy?: () => Promise<void>;
    cleanup?: () => Promise<void>;
  };
  if (closable.destroy) void closable.destroy();
  else void closable.cleanup?.();
}

export type PdfCover = {
  preview: string | null;
  page: number;
  numPages: number;
  loading: boolean;
  error: string | null;
  coverFile: File | null;
  setPage: (page: number) => void;
};

/**
 * Prépare l'image de couverture à partir du PDF choisi : la page est dessinée
 * dans un canvas, puis envoyée comme fichier JPEG avec le formulaire.
 */
export function usePdfCover(file: File | null): PdfCover {
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [page, setPage] = useState(1);
  const [preview, setPreview] = useState<string | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const previewRef = useRef<string | null>(null);

  // Ouvre le PDF choisi.
  useEffect(() => {
    let cancelled = false;
    setDoc(null);
    setNumPages(0);
    setPage(1);
    setPreview(null);
    setCoverFile(null);
    setError(null);
    if (previewRef.current) {
      URL.revokeObjectURL(previewRef.current);
      previewRef.current = null;
    }
    if (!file) {
      setLoading(false);
      return;
    }

    setLoading(true);
    (async () => {
      try {
        const pdfjs = await loadPdfjs();
        const data = await file.arrayBuffer();
        const task = pdfjs.getDocument({ data });
        const loaded = await task.promise;
        if (cancelled) {
          release(loaded);
          return;
        }
        setDoc(loaded);
        setNumPages(loaded.numPages);
        setPage(1);
      } catch (err) {
        console.error("pdf cover:", err);
        if (!cancelled) {
          setError("Le PDF n’a pas pu être lu pour l’image de couverture.");
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [file]);

  // Libère le document quand il est remplacé.
  useEffect(() => {
    return () => {
      release(doc);
    };
  }, [doc]);

  // Dessine la page choisie et fabrique le fichier image.
  useEffect(() => {
    if (!doc) return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const blob = await renderPageBlob(doc, page);
        if (cancelled) return;

        const url = URL.createObjectURL(blob);
        if (previewRef.current) URL.revokeObjectURL(previewRef.current);
        previewRef.current = url;
        setPreview(url);
        setCoverFile(new File([blob], "couverture.jpg", { type: "image/jpeg" }));
        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          console.error("pdf cover:", err);
          setError("L’image de couverture n’a pas pu être préparée.");
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [doc, page]);

  // Libère la dernière image à la sortie de la page.
  useEffect(() => {
    return () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    };
  }, []);

  return {
    preview,
    page,
    numPages,
    loading,
    error,
    coverFile,
    setPage: (next: number) => {
      setPage((current) => {
        const max = numPages || 1;
        return Math.min(Math.max(1, next), max) || current;
      });
    },
  };
}

/** Aperçu de la page choisie et champs envoyés avec le formulaire. */
export function CoverPicker({
  cover,
  hint,
}: {
  cover: PdfCover;
  hint?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Le fichier image rejoint l'input caché : il part avec le formulaire.
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const transfer = new DataTransfer();
    if (cover.coverFile) transfer.items.add(cover.coverFile);
    input.files = transfer.files;
  }, [cover.coverFile]);

  if (!cover.loading && !cover.preview && !cover.error && cover.numPages === 0) {
    return null;
  }

  const arrow =
    "inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-paper-2 disabled:pointer-events-none disabled:opacity-40";

  return (
    <div className="mt-3 rounded-xl border border-line bg-paper-2/40 p-3.5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="relative mx-auto aspect-[3/4] w-[7.5rem] shrink-0 overflow-hidden rounded-md border border-line bg-paper-2 shadow-card sm:mx-0">
          {cover.preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cover.preview}
              alt="Aperçu de l’image de couverture"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-ink-3">
              {cover.loading ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              ) : (
                <ImageIcon className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-start">
          <p className="text-[0.85rem] font-medium text-ink">Image de couverture</p>
          <p className="mt-1 text-[0.78rem] leading-relaxed text-ink-2">
            {cover.error ??
              hint ??
              "Une page du PDF sert d’image de couverture. Choisissez la page qui représente le mieux le document."}
          </p>

          {cover.numPages > 0 ? (
            <div className="mt-3 flex items-center justify-center gap-2 sm:justify-start">
              <button
                type="button"
                onClick={() => cover.setPage(cover.page - 1)}
                disabled={cover.page <= 1 || cover.loading}
                className={arrow}
                aria-label="Page précédente"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-[7.5rem] text-center text-[0.8rem] text-ink-2 tabular-nums">
                Page {cover.page} sur {cover.numPages}
              </span>
              <button
                type="button"
                onClick={() => cover.setPage(cover.page + 1)}
                disabled={cover.page >= cover.numPages || cover.loading}
                className={arrow}
                aria-label="Page suivante"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {cover.numPages > 0 ? (
        <>
          <input
            ref={inputRef}
            type="file"
            name="cover"
            tabIndex={-1}
            aria-hidden="true"
            className="sr-only"
          />
          <input type="hidden" name="pages" value={cover.numPages} />
        </>
      ) : null}
    </div>
  );
}
