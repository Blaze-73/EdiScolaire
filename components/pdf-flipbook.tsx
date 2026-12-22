"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";

const FLIP_MS = 700;
const shadow =
  "shadow-[0_1px_1px_rgba(18,33,31,0.10),0_10px_24px_-12px_rgba(18,33,31,0.45),0_40px_60px_-40px_rgba(18,33,31,0.55)]";

type Direction = "next" | "prev";

export function PdfFlipbook({
  src,
  title,
  previewPages,
  totalPages,
  lockedNotice,
}: {
  src: string;
  title: string;
  /** Nombre de pages visibles avant de bloquer l’aperçu. */
  previewPages?: number;
  /** Nombre réel de pages, quand le fichier servi ne contient que l’aperçu. */
  totalPages?: number;
  /** Message affiché quand le lecteur demande la page suivante de l’aperçu. */
  lockedNotice?: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const docRef = useRef<PDFDocumentProxy | null>(null);
  const taskRef = useRef<PDFDocumentLoadingTask | null>(null);
  const cache = useRef<Map<number, string>>(new Map());
  const turning = useRef(false);
  const timer = useRef<number | null>(null);

  const reduce = useReducedMotion();
  const [numPages, setNumPages] = useState(0);
  const [page, setPage] = useState(1);
  const [ratio, setRatio] = useState(1 / Math.SQRT2);
  const [images, setImages] = useState<Record<number, string>>({});
  const [prefetched, setPrefetched] = useState<number[]>([]);
  const [width, setWidth] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [flip, setFlip] = useState<{ from: number; to: number; dir: Direction } | null>(null);
  const [locked, setLocked] = useState(false);
  const noticeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocked(false);
  }, [src]);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf/pdf.worker.min.mjs";

        // Un seul téléchargement du PDF. pdf.js demande sinon le fichier par
        // tranches de 64 Ko : chaque requête repassait par le contrôle
        // d'abonnement et le stockage, et l'ouverture d'un livret devenait
        // très lente (ou échouait en cours de route).
        const response = await fetch(src);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const buffer = await response.arrayBuffer();
        if (cancelled) return;

        const head = new Uint8Array(buffer, 0, Math.min(4, buffer.byteLength));
        if (head.length < 4 || String.fromCharCode(...head) !== "%PDF") {
          throw new Error("Réponse inattendue");
        }

        const task = pdfjs.getDocument({ data: new Uint8Array(buffer) });
        taskRef.current = task;
        const doc = await task.promise;
        if (cancelled) return;
        docRef.current = doc;
        setNumPages(doc.numPages);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();

    return () => {
      cancelled = true;
      docRef.current = null;
      void taskRef.current?.destroy();
      taskRef.current = null;
    };
  }, [src]);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;

    const measure = () => {
      const next = Math.round(node.getBoundingClientRect().width);
      if (next > 0) setWidth(next);
    };

    // Mesure immédiate : un onglet en arrière-plan ne reçoit pas de ResizeObserver.
    measure();
    const frame = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const renderPage = useCallback(
    async (number: number) => {
      const doc = docRef.current;
      if (!doc || !width) return null;
      const pdfPage = await doc.getPage(number);
      const base = pdfPage.getViewport({ scale: 1 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixels = Math.min(width, 720) * dpr;
      const viewport = pdfPage.getViewport({ scale: pixels / base.width });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const context = canvas.getContext("2d");
      if (!context) return null;
      await pdfPage.render({ canvasContext: context, viewport, canvas }).promise;
      return {
        url: canvas.toDataURL("image/jpeg", 0.86),
        ratio: viewport.width / viewport.height,
      };
    },
    [width],
  );

  // Rend la page courante et ses voisines, pour que le feuilletage soit instantané.
  useEffect(() => {
    if (!numPages || !width) return;
    let cancelled = false;

    (async () => {
      try {
      for (const number of [page, page + 1, page - 1]) {
        if (cancelled || number < 1 || number > numPages) continue;
        if (cache.current.has(number)) continue;
        const rendered = await renderPage(number);
        if (cancelled || !rendered) continue;
        cache.current.set(number, rendered.url);
        setImages((current) => ({ ...current, [number]: rendered.url }));
        setPrefetched((current) => [...current, number]);
        if (number === 1) setRatio(rendered.ratio);
      }
      } catch {
        // Une page qui ne se rend pas laisse le lecteur sur le PDF téléchargeable.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [page, numPages, width, renderPage]);

  const total = totalPages ?? numPages;
  const limit = previewPages ? Math.min(previewPages, total || previewPages) : total;
  const hasMore = Boolean(previewPages) && total > limit;
  const atPreviewEnd = hasMore && page >= limit;

  const go = useCallback(
    (dir: Direction) => {
      if (turning.current) return;
      if (dir === "next" && atPreviewEnd) {
        setLocked(true);
        return;
      }
      const target = dir === "next" ? page + 1 : page - 1;
      if (target < 1 || target > numPages) return;
      if (!cache.current.has(target)) return;

      if (reduce) {
        setPage(target);
        return;
      }

      turning.current = true;
      setFlip({ from: page, to: target, dir });
      timer.current = window.setTimeout(() => {
        setPage(target);
        setFlip(null);
        turning.current = false;
      }, FLIP_MS);
    },
    [page, numPages, reduce, atPreviewEnd],
  );

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (locked) noticeRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [locked]);

  const basePage = flip ? (flip.dir === "next" ? flip.to : flip.from) : page;
  const leafPage = flip ? (flip.dir === "next" ? flip.from : flip.to) : null;
  const baseUrl = images[basePage];
  const leafUrl = leafPage ? images[leafPage] : undefined;
  const canPrev = page > 1 && prefetched.includes(page - 1);
  const canNext = atPreviewEnd ? true : page < limit && prefetched.includes(page + 1);

  return (
    <div className="mx-auto w-full max-w-[36rem]">
      <div
        role="group"
        aria-label={`Feuilleter ${title}`}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            go("next");
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            go("prev");
          }
        }}
        className="rounded-[0.9rem] outline-none focus-visible:ring-2 focus-visible:ring-saffron-2 focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
      >
        <div ref={wrapRef}>
          <motion.div
            drag={flip ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            dragMomentum={false}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              const swipe = info.offset.x;
              const speed = info.velocity.x;
              if (swipe < -48 || speed < -450) go("next");
              else if (swipe > 48 || speed > 450) go("prev");
            }}
            className={`relative touch-pan-y overflow-hidden rounded-[4px] border border-ink/10 bg-paper-2 select-none ${shadow}`}
            style={{ aspectRatio: String(ratio), perspective: "1400px", transformStyle: "preserve-3d" }}
          >
            {baseUrl ? (
              <img
                src={baseUrl}
                alt={`${title}, page ${basePage}`}
                className="block h-full w-full object-contain"
                draggable={false}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-ink-3">
                <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
                <span className="sr-only">Chargement du livret…</span>
              </div>
            )}

            {flip && leafUrl ? (
              <motion.img
                key={`${flip.dir}-${flip.from}-${flip.to}`}
                src={leafUrl}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="absolute inset-0 h-full w-full origin-left object-contain [backface-visibility:hidden]"
                initial={{ rotateY: flip.dir === "next" ? 0 : -105 }}
                animate={{ rotateY: flip.dir === "next" ? -105 : 0 }}
                transition={{ duration: FLIP_MS / 1000, ease: [0.22, 0.61, 0.36, 1] }}
              />
            ) : null}

            {flip ? (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/35 via-ink/5 to-transparent"
                initial={{ opacity: 0 }}
                animate={{ opacity: flip.dir === "next" ? [0, 0.5, 0] : [0.5, 0, 0] }}
                transition={{ duration: FLIP_MS / 1000, ease: "easeInOut" }}
              />
            ) : null}
          </motion.div>
        </div>
      </div>

      {status === "error" ? (
        <p className="mt-5 text-center text-[0.88rem] text-ink-2">
          Le livret n’a pas pu s’afficher ici. Vous pouvez le télécharger ci-dessous.
        </p>
      ) : null}

      <div className="mt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => go("prev")}
          disabled={!canPrev}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-paper-2 disabled:pointer-events-none disabled:opacity-40"
          aria-label="Page précédente"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <p aria-live="polite" className="text-[0.82rem] text-ink-3 tabular-nums">
          Page {page} sur {total || "…"}
        </p>

        <button
          type="button"
          onClick={() => go("next")}
          disabled={!canNext}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:bg-paper-2 disabled:pointer-events-none disabled:opacity-40"
          aria-label="Page suivante"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-3 text-center text-[0.75rem] text-ink-3">
        Balayez la page vers la gauche ou la droite, ou utilisez les flèches (et ← → au
        clavier).
      </p>

      {locked && lockedNotice ? (
        <div ref={noticeRef} role="status" className="mt-6">
          {lockedNotice}
        </div>
      ) : null}
    </div>
  );
}
