"use client";

import { useRef, type ReactNode } from "react";
import { X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Image cliquable : elle s’ouvre en grand sur un fond assombri.
 * Le <dialog> natif rend la page inerte derrière, Échap ferme, et le focus
 * revient sur l’image après la fermeture.
 */
export function ImageZoom({
  src,
  alt,
  children,
  className,
  decorative = false,
}: {
  src: string;
  alt: string;
  children: ReactNode;
  className?: string;
  /** Copie décorative (aria-hidden) : retirée de l’ordre de tabulation. */
  decorative?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  function open() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    closeRef.current?.focus();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={open}
        aria-label={`Agrandir l’image : ${alt}`}
        aria-hidden={decorative || undefined}
        tabIndex={decorative ? -1 : undefined}
        className={cn(
          "group/zoom relative block cursor-zoom-in rounded-[3px]",
          className,
        )}
      >
        {children}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute end-1.5 bottom-1.5 grid h-7 w-7 place-items-center rounded-full border border-night/15 bg-cream/95 text-night shadow-sm transition-opacity duration-200 sm:opacity-0 sm:group-hover/zoom:opacity-100 sm:group-focus-visible/zoom:opacity-100"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="zoom-dialog"
        aria-label={`Image agrandie : ${alt}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onClose={() => triggerRef.current?.focus()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Fermer l’image agrandie"
          className="zoom-dialog__close inline-flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 bg-night/85 text-cream transition-colors hover:bg-night focus-visible:outline-cream"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="zoom-dialog__photo"
        />
      </dialog>
    </>
  );
}
