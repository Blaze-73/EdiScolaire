import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { importDocument } from "../actions";
import { BulkUploadForm } from "@/components/admin/bulk-upload-form";
import { ButtonLink } from "@/components/ui/button";
import { getAccount } from "@/lib/supabase/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Envoyer plusieurs PDF",
  robots: { index: false, follow: false },
};

export default async function ImporterDocumentsPage() {
  const account = await getAccount();
  if (!account) redirect("/connexion?suite=/admin/documents/importer");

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
        <h1 className="mt-3 text-h2 text-ink">Envoyer plusieurs PDF.</h1>
        <p className="mt-3 max-w-2xl text-[0.92rem] leading-relaxed text-ink-2">
          Choisissez le type, le cycle et le niveau une fois, puis ajoutez tous vos PDF.
          Chaque fichier crée son document, avec le nom du fichier comme titre, et il
          apparaît tout de suite sur le site. Sa première page devient la couverture et
          l’aperçu public.
        </p>
      </header>

      <div className="mt-6">
        <BulkUploadForm action={importDocument} />
      </div>
    </main>
  );
}
