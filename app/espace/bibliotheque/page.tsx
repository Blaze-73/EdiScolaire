import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { LibraryCard } from "@/components/member/library-card";
import { kinds } from "@/content/taxonomy";
import type { ResourceKind } from "@/content/types";
import { byKind } from "@/lib/catalogue";
import { isGated } from "@/lib/content-access";
import { getAccount } from "@/lib/supabase/session";

export const metadata: Metadata = {
  title: "Bibliothèque",
  robots: { index: false, follow: false },
};

const order: ResourceKind[] = ["livret", "fiche", "cours", "formation"];

export default async function BibliothequePage() {
  const account = await getAccount();
  const unlocked = Boolean(account?.active);

  const sections = (
    await Promise.all(
      order.map(async (kind) => ({
        kind,
        items: (await byKind(kind)).filter((resource) => isGated(resource)),
      })),
    )
  ).filter((section) => section.items.length > 0);

  const total = sections.reduce((count, section) => count + section.items.length, 0);

  return (
    <div>
      <header className="rise">
        <p className="text-micro font-semibold uppercase text-ink-2">Bibliothèque</p>
        <h1 className="mt-3 text-h2 text-ink">Tout le catalogue.</h1>
        <p className="mt-3 max-w-xl text-[0.92rem] leading-relaxed text-ink-2">
          Lisez en ligne ou téléchargez le PDF. Vos téléchargements sont conservés dans
          votre historique.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-paper-2/50 px-3.5 py-1.5 text-[0.78rem] text-ink-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-saffron-2" />
          {total} documents · {sections.length} collections
        </p>
      </header>

      {!unlocked ? (
        <div className="mt-6 flex flex-col gap-3 rounded-card border border-line bg-paper p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2.5 text-[0.85rem] leading-relaxed text-ink-2">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ochre" aria-hidden="true" />
            Votre accès est en attente d’activation : les documents s’ouvriront dès la
            confirmation du paiement.
          </p>
          <Link
            href="/espace"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-ink px-4 py-2 text-[0.8rem] font-medium text-paper transition-colors hover:bg-sage sm:self-auto"
          >
            Activer mon accès
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      <nav
        aria-label="Collections"
        className="no-scrollbar sticky top-16 z-20 -mx-1 mt-6 flex gap-2 overflow-x-auto bg-paper/85 px-1 py-3 backdrop-blur-sm md:top-20 lg:top-4"
      >
        {sections.map(({ kind, items }) => (
          <a
            key={kind}
            href={`#${kind}`}
            className="shrink-0 rounded-full border border-line bg-paper/90 px-3.5 py-1.5 text-[0.78rem] text-ink-2 transition-colors duration-200 hover:border-ink/25 hover:text-ink"
          >
            {kinds[kind].label}
            <span className="ms-1.5 text-ink-3">{items.length}</span>
          </a>
        ))}
      </nav>

      <div className="mt-4 space-y-10">
        {sections.map(({ kind, items }, index) => (
          <section
            key={kind}
            id={kind}
            aria-labelledby={`titre-${kind}`}
            className={`rise rise-${Math.min(index + 2, 5)} scroll-mt-28`}
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <h2
                id={`titre-${kind}`}
                className="font-display text-[1.25rem] tracking-[-0.02em] text-ink"
              >
                {kinds[kind].label}
              </h2>
              <span className="text-[0.75rem] uppercase tracking-[0.1em] text-ink-3">
                {items.length} documents
              </span>
            </div>

            <ul className="mt-4 grid gap-3">
              {items.map((resource) => (
                <li key={resource.slug}>
                  <LibraryCard resource={resource} unlocked={unlocked} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
