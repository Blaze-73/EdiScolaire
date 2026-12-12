import { BookLoader } from "@/components/ui/book-loader";

/** Attente de la liste des documents. */
export default function AdminDocumentsLoading() {
  return (
    <main className="shell max-w-4xl py-10 md:py-14">
      <div className="h-3 w-24 rounded bg-line-soft" />
      <div className="mt-4 h-8 w-64 rounded bg-line-soft" />
      <div className="mt-10 rounded-card border border-line bg-paper p-8 shadow-card">
        <BookLoader label="Ouverture du catalogue…" />
      </div>
      <div className="mt-6 space-y-3">
        <div className="h-24 animate-pulse rounded-card border border-line bg-paper-2/50" />
        <div className="h-24 animate-pulse rounded-card border border-line bg-paper-2/50" />
      </div>
    </main>
  );
}
