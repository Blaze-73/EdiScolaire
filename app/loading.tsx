import { BookLoader } from "@/components/ui/book-loader";

/** Attente entre deux pages du site. */
export default function Loading() {
  return (
    <div className="grid min-h-[55vh] place-items-center">
      <BookLoader label="La page arrive…" />
    </div>
  );
}
