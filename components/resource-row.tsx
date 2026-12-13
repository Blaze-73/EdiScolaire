import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { cycles, domaines } from "@/content/taxonomy";
import type { Resource } from "@/content/types";
import { priceLabel, resourceHref } from "@/lib/catalogue";
import { isPublic } from "@/lib/content-access";
import { cn, titleText } from "@/lib/utils";

/** Une fiche se présente en ligne de texte : titre, repères, lien. Pas de couverture. */
export function ResourceRow({
  resource,
  className,
}: {
  resource: Resource;
  className?: string;
}) {
  const cycleLabel = cycles.find((item) => item.id === resource.cycle)?.label ?? "";
  const free = isPublic(resource);

  return (
    <Link
      href={resourceHref(resource)}
      className={cn(
        "group flex items-start gap-4 rounded-card border border-line bg-paper p-4 transition-colors duration-200 hover:border-ink/25 hover:bg-paper-2/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-2 sm:p-5",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay/10 text-clay ring-1 ring-clay/20"
      >
        <FileText className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.9} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.66rem] uppercase tracking-[0.1em] text-ink-3">
          <span>{resource.niveau}</span>
          <span aria-hidden="true">·</span>
          <span>{cycleLabel}</span>
          {resource.domaine ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{domaines[resource.domaine]}</span>
            </>
          ) : null}
          <span aria-hidden="true">·</span>
          <span>
            {resource.pages} page{resource.pages > 1 ? "s" : ""}
          </span>
        </div>

        <p className="mt-1.5 font-display text-[1.02rem] leading-snug tracking-[-0.02em] text-ink decoration-saffron-2/60 underline-offset-4 group-hover:underline">
          {titleText(resource.title)}
        </p>

        <p className="mt-1 line-clamp-2 text-[0.85rem] leading-relaxed text-ink-2">
          {resource.summary}
        </p>

        <span className="mt-2 inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-ink-2 transition-colors group-hover:text-ink sm:hidden">
          {free ? "Voir la fiche" : priceLabel(resource)}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <span className="mt-1 hidden shrink-0 items-center gap-1.5 text-[0.8rem] font-medium text-ink-2 transition-colors group-hover:text-ink sm:inline-flex">
        {free ? "Voir la fiche" : "Découvrir"}
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
