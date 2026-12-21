import { BookLoader } from "@/components/ui/book-loader";

/** Attente entre deux pages du site. */
export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center px-6">
      <div className="rounded-card border border-line bg-paper px-6 py-5 shadow-card">
        <BookLoader size="lg" label="Veuillez patienter…" />
      </div>
    </div>
  );
}
