"use client";

import { useId, useRef } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Trash2 } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Action = (formData: FormData) => void | Promise<void>;

function ConfirmSubmit() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(buttonClass({ variant: "clay", size: "sm" }), "max-sm:w-full")}
    >
      {pending ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
      ) : (
        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      {pending ? "Suppression…" : "Supprimer définitivement"}
    </button>
  );
}

/**
 * Suppression définitive d'un document : le bouton ouvre une confirmation,
 * jamais d'action au premier clic. Le <dialog> natif rend la page inerte
 * derrière et Échap ferme.
 */
export function ConfirmDelete({
  slug,
  title,
  action,
  label = "Supprimer",
  className,
}: {
  slug: string;
  title: string;
  action: Action;
  label?: string;
  className?: string;
}) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  function open() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    cancelRef.current?.focus();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className={cn(
          buttonClass({
            variant: "outline",
            size: "sm",
            className: "border-clay/40 text-clay hover:border-clay/60 hover:bg-clay/10",
          }),
          "shrink-0 max-sm:w-full",
          className,
        )}
      >
        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
        {label}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-card border border-line bg-paper p-5 text-ink shadow-card backdrop:bg-night/50 sm:p-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <h2 id={titleId} className="font-display text-[1.2rem] text-ink">
          Supprimer ce document ?
        </h2>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-2">
          « {title} » quitte le catalogue. Son PDF et sa couverture sont effacés.
          Cette action ne se défait pas.
        </p>
        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={close}
            className={cn(buttonClass({ variant: "outline", size: "sm" }), "max-sm:w-full")}
          >
            Annuler
          </button>
          <form action={action} className="max-sm:w-full">
            <input type="hidden" name="slug" value={slug} />
            <ConfirmSubmit />
          </form>
        </div>
      </dialog>
    </>
  );
}
