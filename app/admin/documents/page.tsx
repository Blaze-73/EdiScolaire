import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Pencil, Plus } from "lucide-react";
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

  const { envoye, cree, retire, supprime, erreur, doc } = await searchParams;
  const documents = await getAllResources();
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
    documents.find((item) => item.slug === slug)?.title ?? slug;

  return (
    <main className="shell max-w-4xl py-10 md:py-14">
      <header className="rise flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-micro font-semibold uppercase text-ink-2">Administration</p>
          <h1 className="mt-3 text-h2 text-ink">Les documents.</h1>
        </div>
        <ButtonLink href="/admin/documents/nouveau" size="sm">
          <Plus className="h-4 w-4" aria-hidden="true" />
          Nouveau document
        </ButtonLink>
      </header>

      <p className="mt-3 max-w-2xl text-[0.92rem] leading-relaxed text-ink-2">
        Créez une fiche, modifiez son titre ou son niveau, envoyez son PDF. Le site et la
        bibliothèque des abonnés se mettent à jour tout de suite.
      </p>

      <div className="rise rise-2 mt-6 rounded-card border border-line bg-paper p-5 shadow-card">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-[0.92rem] font-medium text-ink">
            {uploaded} PDF en ligne · {total - uploaded} sans fichier
          </p>
          <p className="text-[0.78rem] text-ink-3">{percent} %</p>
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
            className="h-full rounded-full bg-sage transition-[width] duration-500 ease-out-quart"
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
            className="shrink-0 rounded-full border border-line bg-paper/90 px-3.5 py-1.5 text-[0.78rem] text-ink-2 transition-colors duration-200 hover:border-ink/25 hover:text-ink"
          >
            {kinds[kind].label}
            <span className="ms-1.5 text-ink-3">{items.length}</span>
          </a>
        ))}
      </nav>

      {!total ? (
        <div className="mt-8 rounded-card border border-line bg-paper p-6 text-center shadow-card">
          <p className="font-display text-[1.2rem] text-ink">Le catalogue est vide.</p>
          <p className="mt-2 text-[0.88rem] text-ink-2">
            Créez le premier document : il s’affiche tout de suite sur le site.
          </p>
          <div className="mt-5 flex justify-center">
            <ButtonLink href="/admin/documents/nouveau">Nouveau document</ButtonLink>
          </div>
        </div>
      ) : null}

      {sections.map(({ kind, items }) => (
        <section key={kind} id={kind} className="mt-8 scroll-mt-28">
          <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink-2">
            {kinds[kind].plural}
          </h2>
          <ul className="mt-4 grid gap-3">
            {items.map((item) => (
              <DocumentRow
                key={item.slug}
                slug={item.slug}
                title={item.title}
                meta={`${item.niveau} · ${documentPath(item)}`}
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
  slug,
  title,
  meta,
  isOnline,
  highlighted,
}: {
  slug: string;
  title: string;
  meta: string;
  isOnline: boolean;
  highlighted: boolean;
}) {
  return (
    <li
      className={cn(
        "rounded-card border bg-paper p-5 shadow-card transition-colors duration-200",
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
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-[0.75rem] text-ink transition-colors hover:bg-paper-2"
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
