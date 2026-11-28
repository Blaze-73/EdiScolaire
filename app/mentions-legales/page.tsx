import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergement et propriété intellectuelle du site EdiScolaire.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: true, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      title="Mentions légales"
      updated="novembre 2026"
      sections={[
        {
          heading: "Éditeur du site",
          body: [
            `Le site ${site.url.replace("https://", "")} est édité par ${site.legalName}, structure pédagogique établie à ${site.city}, ${site.region}, ${site.country}.`,
            `Téléphone : ${site.phone} — E-mail : ${site.email}.`,
          ],
        },
        {
          heading: "Responsable de la publication",
          body: [
            `Le responsable de la publication est la direction de ${site.legalName}, joignable à l'adresse ${site.email}.`,
          ],
        },
        {
          heading: "Hébergement",
          body: [
            "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.",
            "Les contenus numériques (PDF) sont stockés sur une infrastructure sécurisée accessible uniquement aux personnes disposant d'un accès autorisé.",
          ],
        },
        {
          heading: "Propriété intellectuelle",
          body: [
            "L'ensemble des contenus présents sur ce site — livrets, fiches, séquences, formations, textes, illustrations, marque et logo — est la propriété exclusive d'EdiScolaire et est protégé par le droit d'auteur.",
            "Toute reproduction, revente, diffusion publique ou mise à disposition de tiers, totale ou partielle, sans autorisation écrite préalable est interdite.",
            "L'achat d'un support ou un abonnement confère un droit d'usage personnel et non exclusif, limité à la classe de l'enseignant ou à l'établissement concerné.",
          ],
        },
        {
          heading: "Liens externes",
          body: [
            "Le site peut contenir des liens vers des services tiers (WhatsApp, messagerie électronique). EdiScolaire n'exerce aucun contrôle sur ces services et décline toute responsabilité quant à leur contenu ou à leurs conditions d'utilisation.",
          ],
        },
        {
          heading: "Contact",
          body: [
            `Pour toute question relative au site ou à ses contenus : ${site.email} — ${site.phone}.`,
          ],
        },
      ]}
    />
  );
}
