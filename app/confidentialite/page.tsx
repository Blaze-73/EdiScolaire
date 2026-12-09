import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Quelles données Ecolic collecte, pourquoi, combien de temps et comment exercer vos droits.",
  alternates: { canonical: "/confidentialite" },
};

export default function ConfidentialitePage() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      updated="décembre 2026"
      sections={[
        {
          heading: "1. Données collectées",
          body: [
            "Nous collectons uniquement les données nécessaires au traitement de votre demande ou de votre abonnement : nom, adresse e-mail, numéro de téléphone, établissement, cycles et niveaux enseignés, contenu des messages envoyés.",
            "Lorsque vous ouvrez un compte, nous conservons également votre adresse e-mail de connexion, votre nom, votre rôle (enseignant ou établissement), l’état de votre abonnement et l’historique des documents téléchargés. Le mot de passe n’est jamais conservé en clair : seul son empreinte chiffrée est stockée par notre prestataire d’authentification.",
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
            "Le traitement repose sur l’exécution du contrat (abonnement, commande), sur votre consentement (communications) et sur l’intérêt légitime d’Ecolic (amélioration des contenus).",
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
            "Vos données ne sont ni vendues ni louées. Elles peuvent être traitées par nos prestataires techniques (hébergement, envoi d’e-mails) dans la limite de leurs missions.",
            "Le compte et l’accès à la bibliothèque reposent sur Supabase, qui agit comme sous-traitant : hébergement de la base de comptes et des fichiers PDF, dans des centres de données situés en Europe (Paris). Ce transfert de données hors du Maroc est déclaré auprès de la CNDP, conformément à la loi 09-08.",
            "Les paiements, virements et factures sont traités directement par Ecolic ; aucun numéro de carte bancaire n’est collecté ni conservé sur le site.",
          ],
        },
        {
          heading: "6. Cookies",
          body: [
            "Le site n’utilise pas de cookies publicitaires. Seuls des cookies techniques nécessaires à son fonctionnement peuvent être déposés. Une mesure d’audience anonymisée peut être utilisée pour améliorer le site.",
          ],
        },
        {
          heading: "7. Vos droits",
          body: [
            "Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation et d’opposition sur vos données.",
            `Pour exercer ces droits, écrivez-nous à ${site.email} ou appelez le ${site.phone}. Nous répondons dans un délai de 30 jours.`,
            "La suppression de votre compte entraîne celle de votre profil, de votre abonnement et de votre historique de téléchargements. Elle se demande depuis « Mon compte » ou par e-mail.",
          ],
        },
        {
          heading: "8. Sécurité",
          body: [
            "Les fichiers ne sont jamais exposés publiquement : ils sont stockés dans un espace privé et chaque lecture passe par un lien signé, valable deux minutes, délivré uniquement à un abonné actif après vérification côté serveur. Les sessions sont protégées par un cookie chiffré ; vous pouvez à tout moment changer votre mot de passe, ce qui déconnecte les autres appareils.",
          ],
        },
      ]}
    />
  );
}
