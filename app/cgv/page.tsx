import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description:
    "Conditions de vente des livrets, fiches et abonnements Ecolic : prix, paiement, livraison, licence d’usage et résiliation.",
  alternates: { canonical: "/cgv" },
};

export default function CgvPage() {
  return (
    <LegalPage
      title="Conditions générales de vente"
      updated="décembre 2026"
      sections={[
        {
          heading: "1. Objet",
          body: [
            "Les présentes conditions régissent la vente de contenus pédagogiques numériques (livrets, fiches, documents d’exploitation, formations) et la souscription aux abonnements proposés par Ecolic.",
            "Toute commande implique l’acceptation sans réserve des présentes conditions.",
          ],
        },
        {
          heading: "2. Offres et prix",
          body: [
            `L’abonnement enseignant / parent est proposé à ${site.pricing.teacher}\u00A0DH par an et l’abonnement école à ${site.pricing.school}\u00A0DH par an, au tarif en vigueur.`,
            "Les livrets peuvent également être achetés à l’unité, au prix indiqué sur leur fiche.",
            "Les prix sont exprimés en dirhams marocains. Ecolic se réserve le droit de modifier ses tarifs, les abonnements en cours restant au prix souscrit jusqu’à leur prochaine échéance.",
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
            "Les moyens de paiement acceptés sont le virement bancaire et le paiement en espèces auprès de nos bureaux. Une facture est remise sur demande.",
            "Les abonnements écoles font l’objet d’une facture établie au nom de l’établissement.",
          ],
        },
        {
          heading: "5. Livraison des contenus numériques",
          body: [
            "Les contenus sont fournis au format PDF. L’accès à la bibliothèque est ouvert depuis l’espace membre du client dès la confirmation du règlement et l’activation de son compte. Les commandes sur mesure restent envoyées par WhatsApp ou par e-mail dans un délai de 24 heures ouvrées.",
            "Aucun support physique n’est expédié.",
          ],
        },
        {
          heading: "6. Licence d’utilisation",
          body: [
            "L’achat d’un support ou la souscription d’un abonnement confère un droit d’usage personnel, non exclusif et non transférable.",
            "L’enseignant peut imprimer et utiliser les documents pour ses propres classes. La revente, la diffusion publique, le partage sur des plateformes ou la modification suivie d’une rediffusion sont interdits.",
            "Un abonnement école est souscrit au nom de l’établissement : l’accès numérique est partagé par l’équipe enseignante concernée, dans la limite du nombre d’enseignants prévu par l’offre. La communication des identifiants en dehors de l’établissement est interdite ; elle entraîne la suspension de l’accès sans remboursement.",
            "Les identifiants sont personnels et confidentiels. Toute utilisation simultanée anormale peut faire l’objet d’une vérification.",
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
            "Ecolic met en œuvre les moyens nécessaires pour assurer la qualité pédagogique et l’exactitude de ses contenus. Les supports constituent des outils d’accompagnement : l’enseignant reste responsable de leur adaptation à sa classe et à son programme.",
          ],
        },
        {
          heading: "10. Droit applicable",
          body: [
            "Les présentes conditions sont soumises au droit marocain. En cas de litige, une solution amiable sera recherchée en priorité.",
            `Pour toute question : ${site.email} · ${site.phone}.`,
          ],
        },
      ]}
    />
  );
}
