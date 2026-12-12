import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ExternalLink, Trash2 } from "lucide-react";
import { deleteEntry, updateDocument } from "../actions";
import { DocumentForm } from "@/components/admin/document-form";
import { buttonClass } from "@/components/ui/button";
import { documentPath } from "@/lib/content-access";
import { getResource } from "@/lib/catalogue";
import { getServerSupabase } from "@/lib/supabase/server";
import { getAccount } from "@/lib/supabase/session";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Modifier un document",
  robots: { index: false, follow: false },
};

const BUCKET = "ressources";

export default async function EditDocumentPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ modifie?: string }>;
}) {
  const account = await getAccount();
  if (!account) redirect("/connexion?suite=/admin/documents");

  if (account.profile.role !== "admin") {
    return (
      <main className="shell max-w-2xl py-16">
        <p className="text-micro font-semibold uppercase text-ink-2">Administration</p>
        <h1 className="mt-3 text-h2 text-ink">Cette page est réservée aux administrateurs.</h1>
      </main>
    );
  }

  const { slug } = await params;
  const { modifie } = await searchParams;
  const resource = await getResource(slug);
  if (!resource) notFound();

  const path = documentPath(resource);
  const [folder, name] = path.split("/");

  let isOnline = false;
  const supabase = await getServerSupabase();
  if (supabase) {
    const { data } = await supabase.storage.from(BUCKET).list(folder, { limit: 200 });
    isOnline = Boolean(data?.some((object) => object.name === name));
  }

  return (
    <main className="shell max-w-3xl py-10 md:py-14">
      <Link
        href="/admin/documents"
        className="inline-flex items-center gap-2 text-[0.82rem] text-ink-2 transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Les documents
      </Link>

      <header className="mt-4">
        <p className="text-micro font-semibold uppercase text-ink-2">Administration</p>
        <h1 className="mt-3 text-h2 text-ink">{resource.title}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-2">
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
            {isOnline ? "PDF en ligne" : "Sans PDF"}
          </span>
          <Link
            href={`/espace/lire/${resource.slug}`}
            className="inline-flex items-center gap-1.5 text-[0.8rem] text-ink-2 underline-offset-4 hover:text-ink hover:underline"
          >
            Voir comme un abonné
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {modifie ? (
        <p
          role="status"
          className="mt-6 rounded-card border border-sage/40 bg-sage/10 px-4 py-3 text-[0.85rem] text-ink"
        >
          Modifications enregistrées. Le site est à jour.
        </p>
      ) : null}

      <div className="mt-6">
        <DocumentForm
          action={updateDocument}
          slug={resource.slug}
          submitLabel="Enregistrer"
          pdfHint={
            isOnline
              ? "Choisir un fichier remplace le PDF actuel."
              : "Aucun PDF pour l’instant : choisissez le fichier à publier."
          }
          values={{
            title: resource.title,
            kind: resource.kind,
            cycle: resource.cycle,
            domaine: resource.domaine ?? "",
            niveau: resource.niveau,
            summary: resource.summary,
            pages: resource.pages,
            price: resource.price ?? null,
            tone: resource.tone,
            visibility: resource.visibility ?? "abonnes",
            published_at: resource.publishedAt,
          }}
        />
      </div>

      <section className="mt-8 rounded-card border border-clay/30 bg-clay/5 p-5 sm:p-6">
        <h2 className="text-h3 text-ink">Supprimer ce document</h2>
        <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-2">
          La fiche quitte le catalogue, sa page publique est retirée, et le PDF est effacé
          du stockage. Cette action ne se défait pas.
        </p>
        <form action={deleteEntry} className="mt-4">
          <input type="hidden" name="slug" value={resource.slug} />
          <button
            type="submit"
            className={cn(buttonClass({ variant: "outline", size: "sm" }), "border-clay/40 hover:bg-clay/10")}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Supprimer définitivement
          </button>
        </form>
      </section>

      <p className="mt-8 text-[0.82rem] text-ink-3">
        <Link href="/admin/documents" className="underline underline-offset-4">
          Retour aux documents
        </Link>
      </p>
    </main>
  );
}
