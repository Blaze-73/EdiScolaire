import Link from "next/link";
import { ArrowRight, Download, Lock } from "lucide-react";
import { BookCover } from "@/components/book-cover";
import type { Resource } from "@/content/types";
import { kinds } from "@/content/taxonomy";
import { isPublic } from "@/lib/content-access";
import { resourceHref } from "@/lib/catalogue";

/** Document de la bibliothèque : couverture, repères, puis actions. */
export function LibraryCard({
  resource,
  unlocked,
}: {
  resource: Resource;
  unlocked: boolean;
}) {
  const free = isPublic(resource);
  const href =
    free && !unlocked ? resourceHref(resource) : `/espace/lire/${resource.slug}`;
  const canOpen = unlocked || free;

  return (
    <article className="card-hover group relative flex flex-col gap-4 rounded-card border border-line bg-paper p-4 shadow-card sm:flex-row sm:items-start sm:gap-5 sm:p-5">
      <div className="w-16 shrink-0 max-sm:mx-auto sm:w-[4.5rem]">
        <BookCover resource={resource} size="sm" />
      </div>

      <div className="min-w-0 flex-1 max-sm:text-center">
        <p className="text-micro uppercase text-ink-3">
          {kinds[resource.kind].short ?? kinds[resource.kind].label}
        </p>
        <h3 className="mt-1.5 font-display text-[1.02rem] leading-snug tracking-[-0.02em] text-ink">
          <Link href={href} className="decoration-saffron-2/60 underline-offset-4 hover:underline">
            {resource.title}
          </Link>
        </h3>
        <p className="mt-1 text-[0.78rem] text-ink-3">
          {[resource.niveau, `${resource.pages} pages`].filter(Boolean).join(" · ")}
        </p>
      </div>

      {canOpen ? (
        <div className="flex shrink-0 items-center gap-2 max-sm:w-full">
          <Link
            href={href}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[0.82rem] font-medium text-paper transition-colors duration-200 hover:bg-sage sm:flex-none"
          >
            {free && !unlocked ? "Aperçu" : "Lire"}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          {!free ? (
            <a
              href={`/api/telecharger/${resource.slug}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors duration-200 hover:border-saffron-2 hover:bg-saffron-3"
              aria-label={`Télécharger ${resource.title}`}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : (
        <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line px-3 py-1 text-[0.72rem] text-ink-3 max-sm:self-center">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Abonnement
        </span>
      )}
    </article>
  );
}
