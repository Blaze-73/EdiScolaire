import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description:
    "Conditions de vente des livrets, fiches et abonnements EdiScolaire : prix, paiement, livraison, licence d’usage et résiliation.",
  alternates: { canonical: "/cgv" },
};

export default function CgvPage() {
  return (
    <LegalPage
      title="Conditions générales de vente"
      updated="novembre 2026"
      sections={[
        {
          heading: "1. Objet",
          body: [
            "Les présentes conditions régissent la vente de contenus pédagogiques numériques (livrets, fiches, séquences, formations) et la souscription aux abonnements proposés par EdiScolaire.",
            "Toute commande implique l’acceptation sans réserve des présentes conditions.",
          ],
        },
        {
          heading: "2. Offres et prix",
          body: [
            `L’abonnement enseignant est proposé à ${site.pricing.teacher} DH par mois et l’abonnement école à ${site.pricing.school} DH par mois, au tarif de lancement en vigueur.`,
            "Les livrets peuvent également être achetés à l’unité, au prix indiqué sur leur fiche.",
            "Les prix sont exprimés en dirhams marocains. EdiScolaire se réserve le droit de modifier ses tarifs, les abonnements en cours restant au prix souscrit jusqu'à leur prochaine échéance.",
          ],
        },
        {
          heading: "3. Commande",
          body: [
            "La commande est passée en ligne, par WhatsApp ou par e-mail. Elle est confirmée après validation du paiement et, le cas échéant, réception des informations nécessaires à la production d’un support sur mesure.",
          ],
        },
        {
          heading: "4. Paiement",
          body: [
            "Les moyens de paiement acceptés sont le virement bancaire, le paiement en espèces auprès de nos bureaux et, lorsque disponible, le paiement par carte bancaire.",
            "Les abonnements écoles font l’objet d’une facture établie au nom de l’établissement.",
          ],
        },
        {
          heading: "5. Livraison des contenus numériques",
          body: [
            "Les contenus sont fournis au format PDF. Ils sont accessibles depuis l’espace personnel de l’abonné ou envoyés par WhatsApp ou par e-mail dans un délai de 24 heures ouvrées après confirmation du paiement.",
            "Aucun support physique n’est expédié.",
          ],
        },
        {
          heading: "6. Licence d’utilisation",
          body: [
            "L’achat d’un support ou la souscription d’un abonnement confère un droit d’usage personnel, non exclusif et non transférable.",
            "L’enseignant peut imprimer et utiliser les documents pour ses propres classes. La revente, la diffusion publique, le partage sur des plateformes ou la modification suivie d’une rediffusion sont interdits.",
            "Un abonnement école couvre les enseignants rattachés à l’établissement, dans la limite du nombre d’enseignants prévu par l’offre.",
          ],
        },
        {
          heading: "7. Droit de rétractation",
          body: [
            "S’agissant de contenus numériques fournis immédiatement, le client reconnaît que l’exécution de la commande commence dès la mise à disposition du fichier et renonce, dans cette mesure, à son droit de rétractation.",
            "Un support non conforme à sa description peut toutefois être corrigé ou remplacé sur simple demande.",
          ],
        },
        {
          heading: "8. Résiliation",
          body: [
            "L’abonnement est mensuel et sans engagement. La résiliation peut être demandée à tout moment par e-mail ou par WhatsApp et prend effet à la fin de la période en cours.",
            "Les fichiers déjà téléchargés restent utilisables dans le cadre de la licence accordée ; l’accès à la bibliothèque cesse à l’échéance.",
          ],
        },
        {
          heading: "9. Responsabilité",
          body: [
            "EdiScolaire met en œuvre les moyens nécessaires pour assurer la qualité pédagogique et l’exactitude de ses contenus. Les supports constituent des outils d’accompagnement : l’enseignant reste responsable de leur adaptation à sa classe et à son programme.",
          ],
        },
        {
          heading: "10. Droit applicable",
          body: [
            "Les présentes conditions sont soumises au droit marocain. En cas de litige, une solution amiable sera recherchée en priorité.",
            `Pour toute question : ${site.email} — ${site.phone}.`,
          ],
        },
      ]}
    />
  );
}
