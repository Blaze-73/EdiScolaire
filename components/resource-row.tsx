import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookCover } from "@/components/book-cover";
import { cycles, domaines } from "@/content/taxonomy";
import type { Resource } from "@/content/types";
import { priceLabel, resourceHref } from "@/lib/catalogue";
import { isPublic } from "@/lib/content-access";
import { cn, titleText } from "@/lib/utils";

/** Une fiche se présente en ligne : couverture, titre, repères, lien. */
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
      <div className="w-16 shrink-0 sm:w-20">
        <BookCover resource={resource} size="sm" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.66rem] uppercase tracking-[0.1em] text-ink-3">
          {resource.niveau ? (
            <>
              <span>{resource.niveau}</span>
              <span aria-hidden="true">·</span>
            </>
          ) : null}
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

        <h3 className="mt-1.5 font-display text-[1.02rem] font-semibold leading-snug tracking-[-0.02em] text-ink decoration-saffron-2/60 underline-offset-4 group-hover:underline">
          {titleText(resource.title)}
        </h3>

        <p className="mt-1 line-clamp-2 text-[0.85rem] leading-relaxed text-ink-2">
          {resource.summary}
        </p>

        <span className="mt-2 inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-ink-2 transition-colors group-hover:text-ink sm:hidden">
          {free ? "Voir l’aperçu" : priceLabel(resource)}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>

      <span className="mt-1 hidden shrink-0 items-center gap-1.5 text-[0.8rem] font-medium text-ink-2 transition-colors group-hover:text-ink sm:inline-flex">
        {free ? "Voir l’aperçu" : "Découvrir"}
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
