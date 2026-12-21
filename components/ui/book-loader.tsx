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
  size = "md",
}: {
  label?: string;
  className?: string;
  centered?: boolean;
  size?: "md" | "lg";
}) {
  return (
    <span
      role="status"
      className={cn(
        "inline-flex items-center gap-3",
        size === "lg" && "gap-4",
        centered && "fixed inset-x-0 top-1/2 -translate-y-1/2 justify-center",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("book-loader", size === "lg" && "book-loader--lg")}
      >
        <span className="book-loader__cover" />
        <span className="book-loader__page book-loader__page--1" />
        <span className="book-loader__page book-loader__page--2" />
        <span className="book-loader__page book-loader__page--3" />
      </span>
      <span className={cn("text-ink-3", size === "lg" ? "text-[0.95rem]" : "text-[0.82rem]")}>
        {label}
      </span>
    </span>
  );
}
