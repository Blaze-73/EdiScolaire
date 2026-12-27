import Link from "next/link";
import { FileText } from "lucide-react";
import type { Resource } from "@/content/types";
import { resourceHref } from "@/lib/catalogue";
import { cn, titleText } from "@/lib/utils";

/** Une fiche se présente en ligne, comme un fichier dans l’explorateur : icône PDF et titre. */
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
        "group flex items-center gap-3 rounded-card border border-line bg-paper px-4 py-3 transition-colors duration-200 hover:border-ink/25 hover:bg-paper-2/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-2 sm:gap-4 sm:px-5",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.5rem] bg-clay/10 text-clay ring-1 ring-clay/25 transition-colors duration-200 group-hover:bg-clay group-hover:text-white"
      >
        <FileText className="h-5 w-5" strokeWidth={1.8} />
      </span>

      <h3 className="min-w-0 flex-1 font-display text-[1.02rem] font-semibold leading-snug tracking-[-0.02em] text-ink decoration-saffron-2/60 underline-offset-4 group-hover:underline">
        {titleText(resource.title)}
      </h3>
    </Link>
  );
}
