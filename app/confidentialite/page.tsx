import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Quelles données EdiScolaire collecte, pourquoi, combien de temps et comment exercer vos droits.",
  alternates: { canonical: "/confidentialite" },
};

export default function ConfidentialitePage() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      updated="novembre 2026"
      sections={[
        {
          heading: "1. Données collectées",
          body: [
            "Nous collectons uniquement les données nécessaires au traitement de votre demande ou de votre abonnement : nom, adresse e-mail, numéro de téléphone, établissement, cycles et niveaux enseignés, contenu des messages envoyés.",
            "Aucune donnée sensible n’est demandée ni conservée.",
          ],
        },
        {
          heading: "2. Finalités",
          body: [
            "Vos données servent à répondre à vos demandes, gérer votre abonnement, produire les supports sur mesure, établir les factures et vous informer des nouveautés si vous y avez consenti.",
          ],
        },
        {
          heading: "3. Base légale",
          body: [
            "Le traitement repose sur l’exécution du contrat (abonnement, commande), sur votre consentement (communications) et sur l’intérêt légitime d’EdiScolaire (amélioration des contenus).",
          ],
        },
        {
          heading: "4. Durée de conservation",
          body: [
            "Les données liées à un abonnement sont conservées pendant la durée de la relation contractuelle, puis pendant la durée légale de conservation des documents comptables.",
            "Les demandes restées sans suite sont supprimées au bout de 24 mois.",
          ],
        },
        {
          heading: "5. Destinataires",
          body: [
            "Vos données ne sont ni vendues ni louées. Elles peuvent être traitées par nos prestataires techniques (hébergement, envoi d’e-mails, paiement) dans la limite de leurs missions.",
          ],
        },
        {
          heading: "6. Cookies",
          body: [
            "Le site n’utilise pas de cookies publicitaires. Seuls des cookies techniques nécessaires au fonctionnement de l’espace personnel peuvent être déposés. Une mesure d’audience anonymisée peut être utilisée pour améliorer le site.",
          ],
        },
        {
          heading: "7. Vos droits",
          body: [
            "Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation et d’opposition sur vos données.",
            `Pour exercer ces droits, écrivez-nous à ${site.email} ou appelez le ${site.phone}. Nous répondons dans un délai de 30 jours.`,
          ],
        },
        {
          heading: "8. Sécurité",
          body: [
            "Les accès sont protégés par authentification, les fichiers sont stockés sur des espaces privés et les liens de téléchargement sont temporaires et nominatifs.",
          ],
        },
      ]}
    />
  );
}
