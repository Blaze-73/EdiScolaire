import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  inverted = false,
}: {
  children: ReactNode;
  className?: string;
  inverted?: boolean;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-micro uppercase",
        inverted ? "text-paper/55" : "text-ink-3",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-px w-7", inverted ? "bg-saffron" : "bg-saffron-2")}
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  align = "start",
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  align?: "start" | "center";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
        <Tag className={cn(Tag === "h1" ? "text-h1" : "text-h2", "text-ink")}>{title}</Tag>
        {lead ? <p className="mt-4 max-w-xl text-lead text-ink-2">{lead}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
