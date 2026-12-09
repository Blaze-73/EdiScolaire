import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Download, MessageCircle } from "lucide-react";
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
  const resource = getResource(slug);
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
  const resource = getResource(slug);
  if (!resource) notFound();

  // Les fiches offertes restent sur leur page publique.
  if (!isGated(resource)) redirect(resourceHref(resource));

  const account = await getAccount();
  if (!account?.active) {
    const message = `Bonjour Ecolic, je souhaite activer mon abonnement pour lire « ${resource.title} ». Mon compte : ${account?.user.email ?? ""}.`;

    return (
      <div className="max-w-xl">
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
          Offres : {site.pricing.teacher} DH / mois (enseignant) · {site.pricing.school} DH
          / mois (école).{" "}
          <Link href="/abonnement" className="underline underline-offset-4">
            Voir le détail
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div>
      <Link
        href="/espace/bibliotheque"
        className="inline-flex items-center gap-2 text-[0.82rem] text-ink-2 hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Bibliothèque
      </Link>

      <h1 className="mt-4 text-h2 text-ink">{resource.title}</h1>
      <p className="mt-2 text-[0.85rem] text-ink-3">
        {resource.niveau} · {resource.pages} pages · PDF
      </p>

      <div className="mt-8">
        <PdfFlipbook src={`/api/pdf/${resource.slug}`} title={resource.title} />
      </div>

      <div className="mt-10 flex flex-col items-center gap-3 border-t border-line pt-8 sm:flex-row sm:justify-center">
        <a
          href={`/api/telecharger/${resource.slug}`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[0.95rem] font-medium text-paper transition-colors hover:bg-sage"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Télécharger le PDF
        </a>
        <p className="text-[0.78rem] text-ink-3">
          Usage personnel et classes de l’abonné — partage interdit.
        </p>
      </div>
    </div>
  );
}
