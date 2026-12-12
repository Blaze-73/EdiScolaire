import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createDocument } from "../actions";
import { DocumentForm } from "@/components/admin/document-form";
import { ButtonLink } from "@/components/ui/button";
import { getAccount } from "@/lib/supabase/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Nouveau document",
  robots: { index: false, follow: false },
};

export default async function NouveauDocumentPage() {
  const account = await getAccount();
  if (!account) redirect("/connexion?suite=/admin/documents/nouveau");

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
        <h1 className="mt-3 text-h2 text-ink">Nouveau document.</h1>
        <p className="mt-3 max-w-2xl text-[0.92rem] leading-relaxed text-ink-2">
          La fiche apparaît tout de suite sur le site et dans la bibliothèque des abonnés.
          Vous pouvez ajouter le PDF maintenant ou plus tard.
        </p>
      </header>

      <div className="mt-6">
        <DocumentForm action={createDocument} submitLabel="Créer le document" />
      </div>
    </main>
  );
}
