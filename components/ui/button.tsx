import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "saffron" | "sage" | "clay" | "ghost" | "light" | "cream";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-200 ease-out-quart disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-sage",
  outline:
    "border border-ink/30 bg-paper/60 text-ink hover:border-ink/55 hover:bg-paper-2 dark:border-ink/40 dark:bg-paper-2/60 dark:hover:border-ink/65 dark:hover:bg-paper-3/70",
  saffron: "bg-saffron text-night hover:bg-saffron-2",
  sage: "bg-sage text-paper hover:bg-sage-2",
  clay: "bg-clay text-paper hover:bg-clay/90",
  ghost: "text-ink-2 hover:bg-paper-2 hover:text-ink",
  light: "bg-paper text-ink hover:bg-paper-2",
  cream: "bg-cream text-night hover:bg-saffron-3",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-[0.82rem]",
  md: "px-5 py-2.5 text-[0.9rem]",
  lg: "px-6 py-3.5 text-[0.95rem]",
};

export function buttonClass(options?: { variant?: Variant; size?: Size; className?: string }) {
  return cn(
    base,
    variants[options?.variant ?? "solid"],
    sizes[options?.size ?? "md"],
    options?.className,
  );
}

export function ButtonLink({
  href,
  children,
  variant = "solid",
  size = "md",
  className,
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass({ variant, size, className })}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={buttonClass({ variant, size, className })}>
      {children}
    </Link>
  );
}
