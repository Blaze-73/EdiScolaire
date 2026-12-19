import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Download, Lock, MessageCircle } from "lucide-react";
import { BookCover } from "@/components/book-cover";
import { PdfFlipbook } from "@/components/pdf-flipbook";
import { ButtonLink } from "@/components/ui/button";
import { getResource, resourceHref } from "@/lib/catalogue";
import { isGated } from "@/lib/content-access";
import { site, whatsappLink } from "@/lib/site";
import { getAccount } from "@/lib/supabase/session";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = await getResource(slug);
  return {
    title: resource ? resource.title : "Document",
    robots: { index: false, follow: false },
  };
}

export default async function LirePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resource = await getResource(slug);
  if (!resource) notFound();

  // Les fiches offertes restent sur leur page publique.
  if (!isGated(resource)) redirect(resourceHref(resource));

  const account = await getAccount();
  if (!account?.active) {
    const message = `Bonjour Ecolic, je souhaite activer mon abonnement pour lire « ${resource.title} ». Mon compte : ${account?.user.email ?? ""}.`;

    return (
      <div className="rise max-w-xl">
        <p className="text-micro font-semibold uppercase text-ink-2">Accès en attente</p>
        <h1 className="mt-3 text-h2 text-ink">Ce document s’ouvre avec l’abonnement.</h1>
        <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-2">
          « {resource.title} » fait partie de la bibliothèque réservée aux abonnés.
          Votre compte est prêt : il ne manque que la confirmation du paiement.
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <ButtonLink href={whatsappLink(message)} external size="lg">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Activer mon accès
          </ButtonLink>
          <ButtonLink href="/espace" variant="outline" size="lg">
            Retour au tableau de bord
          </ButtonLink>
        </div>
        <p className="mt-6 text-[0.82rem] text-ink-3">
          Offres : {site.pricing.teacher} DH / an (enseignant / parent) · {site.pricing.school} DH
          / an (école).{" "}
          <Link href="/abonnement" className="underline underline-offset-4">
            Voir le détail
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="rise">
      <Link
        href="/espace/bibliotheque"
        className="inline-flex items-center gap-2 text-[0.82rem] text-ink-2 transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Bibliothèque
      </Link>

      <header className="member-halo mt-4 overflow-hidden rounded-card border border-line bg-paper p-5 shadow-card sm:p-6">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="hidden w-[4.5rem] shrink-0 sm:block">
            <BookCover resource={resource} size="sm" />
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-h2 text-ink">{resource.title}</h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.82rem] text-ink-3">
              <span className="rounded-full border border-line bg-paper/70 px-2.5 py-0.5">
                {resource.niveau}
              </span>
              <span>{resource.pages} pages</span>
              <span aria-hidden="true">·</span>
              <span>PDF</span>
            </p>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
              <a
                href={`/api/telecharger/${resource.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.88rem] font-medium text-paper transition-colors duration-200 hover:bg-sage"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Télécharger le PDF
              </a>
              <p className="flex items-center gap-1.5 text-[0.75rem] leading-snug text-ink-3">
                <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Usage personnel et classes de l’abonné. Partage interdit.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="mt-6">
        <PdfFlipbook src={`/api/pdf/${resource.slug}`} title={resource.title} />
      </div>
    </div>
  );
}
