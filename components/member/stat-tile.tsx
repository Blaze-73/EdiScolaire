import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Petite tuile de chiffre, commune au tableau de bord et à l'administration. */
export function StatTile({
  label,
  value,
  hint,
  icon: Icon,
  accent = "saffron",
  className,
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: LucideIcon;
  accent?: "saffron" | "sage" | "clay";
  className?: string;
}) {
  const accents = {
    saffron: "bg-saffron-3 text-ochre",
    sage: "bg-sage/15 text-sage",
    clay: "bg-clay/10 text-clay",
  } as const;

  return (
    <div
      className={cn(
        "rounded-card border border-line bg-paper p-4 shadow-card transition-shadow duration-300 ease-out-quart hover:shadow-lift",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-micro uppercase text-ink-3">{label}</p>
        {Icon ? (
          <span className={cn("grid h-7 w-7 place-items-center rounded-full", accents[accent])}>
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        ) : null}
      </div>
      <p className="mt-2 font-display text-[1.3rem] leading-tight tracking-[-0.02em] text-ink">
        {value}
      </p>
      {hint ? <p className="mt-1 text-[0.75rem] leading-snug text-ink-3">{hint}</p> : null}
    </div>
  );
}
