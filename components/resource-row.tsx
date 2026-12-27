import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookCover } from "@/components/book-cover";
import type { Resource } from "@/content/types";
import { resourceHref } from "@/lib/catalogue";
import { cn, titleText } from "@/lib/utils";

/** Une fiche se présente en ligne, comme un fichier dans l’explorateur : vignette et titre. */
export function ResourceRow({
  resource,
  className,
}: {
  resource: Resource;
  className?: string;
}) {
  return (
    <Link
      href={resourceHref(resource)}
      className={cn(
        "group flex items-center gap-4 rounded-card border border-line bg-paper px-4 py-3 transition-colors duration-200 hover:border-ink/25 hover:bg-paper-2/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-2 sm:px-5",
        className,
      )}
    >
      <div className="w-10 shrink-0 sm:w-12">
        <BookCover resource={resource} size="sm" />
      </div>

      <h3 className="min-w-0 flex-1 font-display text-[1.02rem] font-semibold leading-snug tracking-[-0.02em] text-ink decoration-saffron-2/60 underline-offset-4 group-hover:underline">
        {titleText(resource.title)}
      </h3>

      <ArrowRight
        className="h-4 w-4 shrink-0 text-ink-3 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5 group-hover:text-ink"
        aria-hidden="true"
      />
    </Link>
  );
}
