import { cn } from "@/lib/utils";

/**
 * Le petit livre qui tourne pendant les chargements.
 * Purement décoratif : le texte « Chargement… » porte l'information.
 * Avec `prefers-reduced-motion`, l'animation s'arrête (règle globale).
 */
export function BookLoader({
  label = "Chargement…",
  className,
  centered = false,
}: {
  label?: string;
  className?: string;
  centered?: boolean;
}) {
  return (
    <span
      role="status"
      className={cn(
        "inline-flex items-center gap-3",
        centered && "fixed inset-x-0 top-1/2 -translate-y-1/2 justify-center",
        className,
      )}
    >
      <span aria-hidden="true" className="book-loader">
        <span className="book-loader__cover" />
        <span className="book-loader__page book-loader__page--1" />
        <span className="book-loader__page book-loader__page--2" />
        <span className="book-loader__page book-loader__page--3" />
      </span>
      <span className="text-[0.82rem] text-ink-3">{label}</span>
    </span>
  );
}
