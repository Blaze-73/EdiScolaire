import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-line">
      <div className="shell py-12 md:py-16">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-h1 text-ink">{title}</h1>
          {lead ? <p className="mt-5 max-w-2xl text-lead text-ink-2">{lead}</p> : null}
        </Reveal>
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </header>
  );
}
