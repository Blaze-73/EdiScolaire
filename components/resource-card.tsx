import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookCover } from "@/components/book-cover";
import { cycles, kinds } from "@/content/taxonomy";
import type { Resource } from "@/content/types";
import { priceLabel, resourceHref } from "@/lib/catalogue";
import { isPublic } from "@/lib/content-access";
import { cn, titleText } from "@/lib/utils";

export function ResourceCard({
  resource,
  size = "md",
  className,
}: {
  resource: Resource;
  size?: "sm" | "md";
  className?: string;
}) {
  const cycle = cycles.find((item) => item.id === resource.cycle)?.label ?? "";
  const kind = kinds[resource.kind].short ?? kinds[resource.kind].label;
  const free = isPublic(resource);

  return (
    <article className={cn("group relative flex flex-col", className)}>
      <Link
        href={resourceHref(resource)}
        className="flex h-full flex-col max-sm:items-center max-sm:text-center focus-visible:outline-none"
      >
        <div className="relative transition-transform duration-500 ease-out-quart group-hover:-translate-y-1.5">
          <BookCover resource={resource} size={size} />
          {free ? (
            <span className="absolute -top-2.5 -end-2 rounded-full bg-saffron px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-night shadow-sm">
              Aperçu
            </span>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-micro uppercase text-ink-3 max-sm:justify-center">
          <span className="min-w-0">{kind}</span>
          <span aria-hidden="true">·</span>
          <span className="min-w-0">{cycle}</span>
        </div>

        <h3 className="mt-2 font-display text-[1.06rem] font-semibold leading-snug tracking-[-0.02em] text-ink decoration-saffron-2/60 underline-offset-4 group-hover:underline">
          {titleText(resource.title)}
        </h3>

        {resource.summary ? (
          <p className="mt-1.5 line-clamp-2 text-[0.85rem] leading-relaxed text-ink-2">
            {resource.summary}
          </p>
        ) : null}

        <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line-soft pt-3 text-[0.8rem] max-sm:justify-center">
          <span className="font-medium text-ink">{priceLabel(resource)}</span>
          <span className="inline-flex items-center gap-1.5 text-ink-2 transition-colors group-hover:text-ink">
            {free ? "Aperçu" : "Découvrir"}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
