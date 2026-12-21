import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Pencil, Plus, Search } from "lucide-react";
import { deleteDocument, uploadDocument } from "./actions";
import { UploadForm } from "@/components/admin/upload-form";
import { ButtonLink } from "@/components/ui/button";
import { kinds } from "@/content/taxonomy";
import type { ResourceKind } from "@/content/types";
import { getAllResources } from "@/lib/catalogue";
import { documentPath } from "@/lib/content-access";
import { getServerSupabase } from "@/lib/supabase/server";
import { getAccount } from "@/lib/supabase/session";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Documents",
  robots: { index: false, follow: false },
};

const BUCKET = "ressources";
const FOLDERS = ["fiches", "livrets", "cours", "formations"];
const ORDER: ResourceKind[] = ["livret", "fiche", "cours", "formation"];

/** Une couleur par collection : les cartes ne se ressemblent plus. */
const kindStyle: Record<ResourceKind, { bar: string; chip: string; dot: string }> = {
  livret: { bar: "border-l-sage", chip: "bg-sage/12 text-ink", dot: "bg-sage" },
  fiche: { bar: "border-l-saffron-2", chip: "bg-saffron-3/80 text-ink", dot: "bg-saffron-2" },
  cours: { bar: "border-l-clay", chip: "bg-clay/12 text-ink", dot: "bg-clay" },
  formation: { bar: "border-l-ink-3", chip: "bg-paper-2 text-ink", dot: "bg-ink-3" },
};

export default async function AdminDocumentsPage({
  searchParams,
}: {
  searchParams: Promise<{
    envoye?: string;
    cree?: string;
    retire?: string;
    supprime?: string;
    erreur?: string;
    doc?: string;
    q?: string;
  }>;
}) {
  const account = await getAccount();
  if (!account) redirect("/connexion?suite=/admin/documents");

  if (account.profile.role !== "admin") {
    return (
      <main className="shell max-w-2xl py-16">
        <p className="text-micro font-semibold uppercase text-ink-2">Administration</p>
        <h1 className="mt-3 text-h2 text-ink">Cette page est réservée aux administrateurs.</h1>
        <div className="mt-6">
          <ButtonLink href="/espace" size="lg">
            Mon espace
          </ButtonLink>
        </div>
      </main>
    );
  }

  const { envoye, cree, retire, supprime, erreur, doc, q } = await searchParams;
  const allDocuments = await getAllResources();
  const query = (q ?? "").trim();
  const needle = query.toLowerCase();
  // Recherche simple : titre, niveau, slug ou collection.
  const documents = needle
    ? allDocuments.filter((item) =>
        [item.title, item.niveau, item.slug, kinds[item.kind].label]
          .join(" ")
          .toLowerCase()
          .includes(needle),
      )
    : allDocuments;
  const supabase = await getServerSupabase();

  // Un PDF est « en ligne » dès qu'un objet porte son chemin dans le bucket.
  const online = new Set<string>();
  let listingFailed = false;

  if (supabase) {
    for (const folder of FOLDERS) {
      const { data, error } = await supabase.storage.from(BUCKET).list(folder, { limit: 200 });
      if (error) {
        listingFailed = true;
        console.error(`storage.list ${folder}:`, error.message);
        continue;
      }
      for (const object of data ?? []) online.add(`${folder}/${object.name}`);
    }
  } else {
    listingFailed = true;
  }

  const total = documents.length;
  const uploaded = documents.filter((item) => online.has(documentPath(item))).length;
  const percent = total ? Math.round((uploaded / total) * 100) : 0;

  const sections = ORDER.map((kind) => ({
    kind,
    items: documents.filter((item) => item.kind === kind),
  })).filter((section) => section.items.length > 0);

  const titleOf = (slug: string | undefined) =>
    allDocuments.find((item) => item.slug === slug)?.title ?? slug;

  return (
    <main className="shell max-w-4xl py-10 md:py-14">
      <header className="rise flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-micro font-semibold uppercase text-ink-2">Administration</p>
          <h1 className="mt-3 text-h2 text-ink">Les documents.</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ButtonLink href="/admin" variant="outline" size="md">
            Les comptes
          </ButtonLink>
          <ButtonLink href="/admin/documents/nouveau" variant="saffron" size="md" className="group">
            <Plus
              className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:rotate-90"
              aria-hidden="true"
            />
            Nouveau document
          </ButtonLink>
        </div>
      </header>

      <p className="mt-3 max-w-2xl text-[0.92rem] leading-relaxed text-ink-2">
        Créez une fiche, modifiez son titre ou son niveau, envoyez son PDF. Le site et la
        bibliothèque des abonnés se mettent à jour tout de suite.
      </p>

      <form
        action="/admin/documents"
        method="get"
        role="search"
        className="mt-6 flex max-w-md items-center gap-2"
      >
        <label htmlFor="admin-recherche" className="sr-only">
          Rechercher un document
        </label>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 transition-colors focus-within:border-saffron-2">
          <Search className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
          <input
            id="admin-recherche"
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Titre, niveau, collection…"
            className="min-w-0 flex-1 bg-transparent text-[0.88rem] text-ink outline-none placeholder:text-ink-3"
          />
        </div>
        <button
          type="submit"
          className="shrink-0 rounded-full border border-ink/15 bg-ink px-4 py-2 text-[0.8rem] font-medium text-paper transition-colors hover:bg-ink/90"
        >
          Chercher
        </button>
      </form>

      {query ? (
        <p className="mt-3 flex flex-wrap items-baseline gap-x-3 text-[0.85rem] text-ink-2">
          {documents.length} résultat{documents.length > 1 ? "s" : ""} pour « {query} »
          <Link
            href="/admin/documents"
            className="underline decoration-line underline-offset-4 hover:text-ink"
          >
            Effacer la recherche
          </Link>
        </p>
      ) : null}

      <div className="rise rise-2 mt-6 rounded-card border border-saffron-2/25 bg-saffron-3/60 p-5 shadow-card">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-[0.92rem] font-medium text-ink">
            {uploaded} PDF en ligne · {total - uploaded} sans fichier
          </p>
          <p className="text-[0.78rem] font-medium text-ochre">{percent} %</p>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={uploaded}
          aria-label="Documents en ligne"
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-line-soft"
        >
          <div
            className="h-full rounded-full bg-saffron-2 transition-[width] duration-500 ease-out-quart"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {erreur ? (
        <p className="mt-6 rounded-card border border-clay/40 bg-clay/10 px-4 py-3 text-[0.85rem] text-ink">
          {erreur}
        </p>
      ) : null}

      {cree ? (
        <p className="mt-6 rounded-card border border-sage/40 bg-sage/10 px-4 py-3 text-[0.85rem] text-ink">
          « {titleOf(cree)} » est créé. Vous pouvez lui envoyer son PDF.
        </p>
      ) : null}

      {envoye ? (
        <p className="mt-6 rounded-card border border-sage/40 bg-sage/10 px-4 py-3 text-[0.85rem] text-ink">
          « {titleOf(envoye)} » est en ligne.
        </p>
      ) : null}

      {retire ? (
        <p className="mt-6 rounded-card border border-line bg-paper-2 px-4 py-3 text-[0.85rem] text-ink">
          Le PDF de « {titleOf(retire)} » a été retiré. La fiche reste dans le catalogue.
        </p>
      ) : null}

      {supprime ? (
        <p className="mt-6 rounded-card border border-line bg-paper-2 px-4 py-3 text-[0.85rem] text-ink">
          « {titleOf(supprime)} » a été supprimé du catalogue.
        </p>
      ) : null}

      {listingFailed ? (
        <p className="mt-6 rounded-card border border-clay/40 bg-clay/10 px-4 py-3 text-[0.85rem] text-ink">
          La liste des fichiers n’a pas pu être lue. Vérifiez que le fichier{" "}
          <code>supabase/migrations/0005_storage_admin.sql</code> a bien été exécuté.
        </p>
      ) : null}

      <nav
        aria-label="Sections de documents"
        className="no-scrollbar sticky top-16 z-20 -mx-1 mt-6 flex gap-2 overflow-x-auto bg-paper/85 px-1 py-3 backdrop-blur-sm md:top-20"
      >
        {sections.map(({ kind, items }) => (
          <a
            key={kind}
            href={`#${kind}`}
            className={cn(
              "shrink-0 rounded-full border border-line px-3.5 py-1.5 text-[0.78rem] transition-colors duration-200 hover:border-ink/25 hover:text-ink",
              kindStyle[kind].chip,
            )}
          >
            {kinds[kind].label}
            <span className="ms-1.5 opacity-60">{items.length}</span>
          </a>
        ))}
      </nav>

      {!total ? (
        <div className="mt-8 rounded-card border border-line bg-paper p-6 text-center shadow-card">
          <p className="font-display text-[1.2rem] text-ink">
            {query ? `Aucun document ne correspond à « ${query} ».` : "Le catalogue est vide."}
          </p>
          <p className="mt-2 text-[0.88rem] text-ink-2">
            {query
              ? "Essayez le nom d’une collection, un niveau ou un mot du titre."
              : "Créez le premier document : il s’affiche tout de suite sur le site."}
          </p>
          <div className="mt-5 flex justify-center gap-2">
            {query ? (
              <ButtonLink href="/admin/documents" variant="outline">
                Tout afficher
              </ButtonLink>
            ) : null}
            <ButtonLink href="/admin/documents/nouveau">Nouveau document</ButtonLink>
          </div>
        </div>
      ) : null}

      {sections.map(({ kind, items }) => (
        <section key={kind} id={kind} className="mt-8 scroll-mt-28">
          <h2 className="flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink-2">
            <span
              aria-hidden="true"
              className={cn("h-2 w-2 rounded-full", kindStyle[kind].dot)}
            />
            {kinds[kind].plural}
            <span className="text-ink-3">{items.length}</span>
          </h2>
          <ul className="mt-4 grid gap-3">
            {items.map((item) => (
              <DocumentRow
                key={item.slug}
                kind={kind}
                slug={item.slug}
                title={item.title}
                meta={`${item.niveau || "Sans niveau"} · ${documentPath(item)}`}
                isOnline={online.has(documentPath(item))}
                highlighted={doc === item.slug}
              />
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-10 text-[0.82rem] text-ink-3">
        <Link href="/admin" className="underline underline-offset-4">
          Retour aux comptes
        </Link>
      </p>
    </main>
  );
}

function DocumentRow({
  kind,
  slug,
  title,
  meta,
  isOnline,
  highlighted,
}: {
  kind: ResourceKind;
  slug: string;
  title: string;
  meta: string;
  isOnline: boolean;
  highlighted: boolean;
}) {
  return (
    <li
      className={cn(
        "rounded-card border border-l-4 bg-paper p-5 shadow-card transition-colors duration-200",
        kindStyle[kind].bar,
        highlighted && !isOnline ? "border-clay/50" : "border-line",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.98rem] font-medium text-ink">{title}</p>
          <p className="mt-0.5 break-all text-[0.78rem] text-ink-3">{meta}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.08em]",
              isOnline ? "bg-sage/20 text-ink" : "bg-saffron-3 text-ink",
            )}
          >
            <span
              aria-hidden="true"
              className={cn("h-1.5 w-1.5 rounded-full", isOnline ? "bg-sage" : "bg-ochre")}
            />
            {isOnline ? "En ligne" : "Sans PDF"}
          </span>
                      <Link
            href={`/admin/documents/${slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper-2/60 px-3 py-1 text-[0.75rem] text-ink transition-colors hover:border-saffron-2 hover:bg-saffron-3/60"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            Modifier
          </Link>
        </div>
      </div>

      <UploadForm
        slug={slug}
        title={title}
        isOnline={isOnline}
        action={uploadDocument}
        deleteAction={deleteDocument}
      />
    </li>
  );
}
