import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={cn("h-8 w-8", className)}
    >
      {/* Livre ouvert : la page de gauche, puis celle de droite, plus claire. */}
      <path
        d="M15.1 8.5C12.4 6.8 9 6.1 4.8 6.6a1.4 1.4 0 0 0-1.2 1.4v15.4a1.4 1.4 0 0 0 1.6 1.4c3.9-.5 7.1.2 9.9 1.9z"
        fill="currentColor"
      />
      <path
        d="M16.9 8.5c2.7-1.7 6.1-2.4 10.3-1.9A1.4 1.4 0 0 1 28.4 8v15.4a1.4 1.4 0 0 1-1.6 1.4c-3.9-.5-7.1.2-9.9 1.9z"
        fill="currentColor"
        opacity="0.72"
      />
      {/* Signet safran : la marque de la maison d'édition. */}
      <path d="M17.5 2.6h4.8v10.6l-2.4-1.9-2.4 1.9z" fill="var(--color-saffron)" />
    </svg>
  );
}

export function Logo({
  className,
  href = "/",
  showWordmark = true,
  inverted = false,
  size = "default",
}: {
  className?: string;
  href?: string;
  showWordmark?: boolean;
  inverted?: boolean;
  size?: "default" | "lg";
}) {
  const large = size === "lg";

  return (
    <Link
      href={href}
      aria-label="Ecolic, accueil"
      className={cn(
        "group inline-flex items-center gap-2.5 transition-opacity hover:opacity-85",
        large && "gap-2.5 sm:gap-3",
        inverted ? "text-cream" : "text-ink",
        className,
      )}
    >
      <LogoMark
        className={cn(
          "shrink-0 transition-transform duration-500 ease-out-quart group-hover:-rotate-3",
          large ? "h-10 w-10 sm:h-10 sm:w-10 md:h-11 md:w-11" : "h-8 w-8",
          inverted ? "text-saffron" : "text-clay",
        )}
      />
      {showWordmark ? (
        <span
          className={cn(
            "font-display leading-none font-semibold tracking-[-0.035em]",
            large
              ? "text-[2.25rem] sm:text-[2.1rem] md:text-[2.25rem]"
              : "text-[1.45rem]",
            inverted
              ? "text-cream"
              : "bg-gradient-to-r from-saffron-2 via-clay to-pole-librairie bg-clip-text text-transparent dark:to-pole-librairie-bright",
          )}
        >
          Ecolic
          <span
            className={
              inverted ? "text-saffron" : "text-pole-fiches dark:text-pole-fiches-bright"
            }
          >
            .
          </span>
        </span>
      ) : null}
    </Link>
  );
}
