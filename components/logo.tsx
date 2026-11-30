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
      <path d="M5.5 2.5h13.2l7.8 7.8v19.2H5.5z" fill="currentColor" />
      <path d="M18.7 2.5l7.8 7.8h-7.8z" fill="var(--color-saffron)" />
      <g fill="var(--color-paper)" opacity="0.92">
        <rect x="9.6" y="12.6" width="7.4" height="1.5" rx="0.75" />
        <rect x="9.6" y="16.6" width="12.2" height="1.5" rx="0.75" />
        <rect x="9.6" y="20.6" width="5.6" height="1.5" rx="0.75" />
        <rect x="9.6" y="24.6" width="9.4" height="1.5" rx="0.75" />
      </g>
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
      aria-label="EdiScolaire — accueil"
      className={cn(
        "group inline-flex items-center gap-2.5 transition-opacity hover:opacity-85",
        large && "gap-2.5 sm:gap-3",
        inverted ? "text-paper" : "text-ink",
        className,
      )}
    >
      <LogoMark
        className={cn(
          "shrink-0 transition-transform duration-500 ease-out-quart group-hover:-rotate-3",
          large ? "h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10" : "h-8 w-8",
        )}
      />
      {showWordmark ? (
        <span
          className={cn(
            "font-display leading-none font-semibold tracking-[-0.035em]",
            large ? "text-[1.32rem] sm:text-[1.5rem] md:text-[1.65rem]" : "text-[1.32rem]",
          )}
        >
          EdiScolaire<span className="text-saffron-2">.</span>
        </span>
      ) : null}
    </Link>
  );
}
