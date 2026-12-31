import Link from "next/link";
import { ArrowRight, Download, FileText, Lock } from "lucide-react";
import type { Resource } from "@/content/types";
import { isPublic } from "@/lib/content-access";
import { resourceHref } from "@/lib/catalogue";

/** Document de la bibliothèque : une ligne de fichier, icône PDF, titre, puis actions. */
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
    <article className="group flex items-center gap-2.5 rounded-card border border-line bg-paper px-3.5 py-2 shadow-card transition-colors duration-200 hover:border-ink/25 hover:bg-paper-2/50 sm:gap-3 sm:px-4">
      <span
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.45rem] bg-clay/10 text-clay ring-1 ring-clay/25 transition-colors duration-200 group-hover:bg-clay group-hover:text-white"
      >
        <FileText className="h-4 w-4" strokeWidth={1.8} />
      </span>

      <h3 className="min-w-0 flex-1 font-display text-[0.98rem] leading-snug tracking-[-0.02em] text-ink">
        <Link
          href={href}
          className="decoration-saffron-2/60 underline-offset-4 hover:underline"
        >
          {resource.title}
        </Link>
      </h3>

      {canOpen ? (
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={href}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[0.78rem] font-medium text-paper transition-colors duration-200 hover:bg-sage"
          >
            {free && !unlocked ? "Aperçu" : "Lire"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          {!free ? (
            <a
              href={`/api/telecharger/${resource.slug}`}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors duration-200 hover:border-saffron-2 hover:bg-saffron-3"
              aria-label={`Télécharger ${resource.title}`}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-[0.72rem] text-ink-3">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Abonnement
        </span>
      )}
    </article>
  );
}
