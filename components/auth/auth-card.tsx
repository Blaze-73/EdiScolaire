import Link from "next/link";
import type { ReactNode } from "react";

export function AuthCard({
  title,
  lead,
  children,
  footer,
}: {
  title: string;
  lead: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="w-full max-w-[27rem]">
      <div className="rounded-card border border-line bg-paper p-6 md:p-8">
        <p className="text-micro font-semibold uppercase text-ink-2">Espace membre</p>
        <h1 className="mt-3 font-display text-[1.75rem] leading-tight tracking-[-0.03em] text-ink">
          {title}
        </h1>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">{lead}</p>
        <div className="mt-6">{children}</div>
      </div>

      {footer ? (
        <div className="mt-5 text-center text-[0.85rem] text-ink-2">{footer}</div>
      ) : null}

      <p className="mt-6 text-center text-[0.75rem] leading-relaxed text-ink-3">
        Un souci pour vous connecter ?{" "}
        <Link href="/contact" className="underline underline-offset-4 hover:text-ink">
          Écrivez-nous
        </Link>
        .
      </p>
    </div>
  );
}
