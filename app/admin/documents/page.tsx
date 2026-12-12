import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { deleteDocument, uploadDocument } from "./actions";
import { UploadForm } from "@/components/admin/upload-form";
import { ButtonLink } from "@/components/ui/button";
import { resources } from "@/content/resources";
import type { Resource, ResourceKind } from "@/content/types";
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

const kindLabel: Record<ResourceKind, string> = {
  fiche: "Fiche de leçon",
  livret: "Livret",
  cours: "Document d’exploitation",
  formation: "Formation",
};

const sectionOrder: ResourceKind[] = ["fiche", "livret", "cours", "formation"];

export default async function AdminDocumentsPage({
  searchParams,
}: {
  searchParams: Promise<{ envoye?: string; supprime?: string; erreur?: string; doc?: string }>;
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

  const { envoye, supprime, erreur, doc } = await searchParams;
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

  const total = resources.length;
  const uploaded = resources.filter((resource) => online.has(documentPath(resource))).length;
  const percent = total ? Math.round((uploaded / total) * 100) : 0;

  const sections = sectionOrder.map((kind) => ({
    kind,
    items: resources.filter((resource) => resource.kind === kind),
  }));

  return (
    <main className="shell max-w-4xl py-10 md:py-14">
      <header className="rise">
        <p className="text-micro font-semibold uppercase text-ink-2">Administration</p>
        <h1 className="mt-3 text-h2 text-ink">Les documents.</h1>
        <p className="mt-3 max-w-2xl text-[0.92rem] leading-relaxed text-ink-2">
          Choisissez le fichier d’une ressource puis « Envoyer » : il remplace l’ancien si
          la ressource en avait déjà un. Le document s’ouvre tout de suite dans l’espace
          des abonnés.
        </p>
      </header>

      <div className="rise rise-2 mt-6 rounded-card border border-line bg-paper p-5 shadow-card">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-[0.92rem] font-medium text-ink">
            {uploaded} PDF en ligne sur {total}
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

      {envoye ? (
        <p className="mt-6 rounded-card border border-sage/40 bg-sage/10 px-4 py-3 text-[0.85rem] text-ink">
          « {resources.find((item) => item.slug === envoye)?.title ?? envoye} » est en ligne.
        </p>
      ) : null}

      {supprime ? (
        <p className="mt-6 rounded-card border border-line bg-paper-2 px-4 py-3 text-[0.85rem] text-ink">
          Le PDF de « {resources.find((item) => item.slug === supprime)?.title ?? supprime} »
          a été retiré.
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
            {kindLabel[kind]}
            <span className="ms-1.5 text-ink-3">{items.length}</span>
          </a>
        ))}
      </nav>

      {sections.map(({ kind, items }) => (
        <section key={kind} id={kind} className="mt-8 scroll-mt-28">
          <h2 className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink-2">
            {kindLabel[kind]}
          </h2>
          <ul className="mt-4 grid gap-3">
            {items.map((resource) => (
              <DocumentRow
                key={resource.slug}
                resource={resource}
                isOnline={online.has(documentPath(resource))}
                highlighted={doc === resource.slug}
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
  resource,
  isOnline,
  highlighted,
}: {
  resource: Resource;
  isOnline: boolean;
  highlighted: boolean;
}) {
  const path = documentPath(resource);

  return (
    <li
      className={cn(
        "rounded-card border bg-paper p-5 shadow-card transition-colors duration-200",
        highlighted && !isOnline ? "border-clay/50" : "border-line",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.98rem] font-medium text-ink">{resource.title}</p>
          <p className="mt-0.5 break-all text-[0.78rem] text-ink-3">
            {resource.niveau} · {path}
          </p>
        </div>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.08em]",
            isOnline ? "bg-sage/20 text-ink" : "bg-saffron-3 text-ink",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isOnline ? "bg-sage" : "bg-ochre",
            )}
          />
          {isOnline ? "En ligne" : "Manquant"}
        </span>
      </div>

      <UploadForm
        slug={resource.slug}
        title={resource.title}
        isOnline={isOnline}
        action={uploadDocument}
        deleteAction={deleteDocument}
      />
    </li>
  );
}
