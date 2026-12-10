import type { Metadata } from "next";
import Link from "next/link";
import { Download, Lock } from "lucide-react";
import { BookCover } from "@/components/book-cover";
import { kinds } from "@/content/taxonomy";
import { byKind } from "@/lib/catalogue";
import { isGated } from "@/lib/content-access";
import { getAccount } from "@/lib/supabase/session";
import type { ResourceKind } from "@/content/types";

export const metadata: Metadata = {
  title: "Bibliothèque",
  robots: { index: false, follow: false },
};

const order: ResourceKind[] = ["livret", "fiche", "cours", "formation"];

export default async function BibliothequePage() {
  const account = await getAccount();

  return (
    <div>
      <p className="text-micro font-semibold uppercase text-ink-2">Bibliothèque</p>
      <h1 className="mt-3 text-h2 text-ink">Tout le catalogue.</h1>
      <p className="mt-3 max-w-xl text-[0.92rem] leading-relaxed text-ink-2">
        Lisez en ligne ou téléchargez le PDF. Vos téléchargements sont conservés dans
        votre historique.
      </p>

      {!account?.active ? (
        <p className="mt-6 rounded-lg border border-line bg-paper-2/60 px-4 py-3 text-[0.85rem] text-ink-2">
          Votre accès est en attente d’activation : les documents s’ouvriront dès la
          confirmation du paiement.
        </p>
      ) : null}

      <div className="mt-10 space-y-12">
        {order.map((kind) => {
          const items = byKind(kind).filter((resource) => isGated(resource));
          if (!items.length) return null;

          return (
            <section key={kind}>
              <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <h2 className="font-display text-[1.25rem] tracking-[-0.02em] text-ink">
                  {kinds[kind].label}
                </h2>
                <span className="text-[0.75rem] uppercase tracking-[0.1em] text-ink-3">
                  {items.length} documents
                </span>
              </div>

              <ul className="mt-2">
                {items.map((resource) => (
                  <li
                    key={resource.slug}
                    className="flex items-center gap-4 border-b border-line-soft py-4"
                  >
                    <div className="hidden w-12 shrink-0 sm:block">
                      <BookCover resource={resource} size="sm" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/espace/lire/${resource.slug}`}
                        className="text-[0.95rem] font-medium text-ink decoration-saffron-2/60 underline-offset-4 hover:underline"
                      >
                        {resource.title}
                      </Link>
                      <p className="mt-0.5 text-[0.78rem] text-ink-3">
                        {resource.niveau} · {resource.pages} pages
                      </p>
                    </div>

                    {account?.active ? (
                      <div className="flex shrink-0 items-center gap-2">
                        <Link
                          href={`/espace/lire/${resource.slug}`}
                          className="rounded-full bg-ink px-4 py-2 text-[0.8rem] font-medium text-paper transition-colors hover:bg-sage"
                        >
                          Lire
                        </Link>
                        <a
                          href={`/api/telecharger/${resource.slug}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-paper-2"
                          aria-label={`Télécharger ${resource.title}`}
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    ) : (
                      <Lock className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
