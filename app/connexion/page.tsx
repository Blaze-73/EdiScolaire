import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";
import { Eyebrow } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Espace enseignant",
  description: "Accédez à vos livrets, fiches et séquences EdiScolaire.",
  alternates: { canonical: "/connexion" },
  robots: { index: false, follow: false },
};

const benefits = [
  "Toutes vos ressources au même endroit",
  "Vos téléchargements, disponibles à tout moment",
  "Vos commandes sur mesure et leur suivi",
  "Vos factures, prêtes à transmettre à l'établissement",
];

export default function ConnexionPage() {
  return (
    <main id="contenu" className="shell py-12 md:py-20">
      <div className="grid items-start gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6">
          <Eyebrow>Espace enseignant</Eyebrow>
          <h1 className="mt-5 max-w-lg text-h1 text-ink">
            Vos ressources, <span className="italic">quand vous en avez besoin</span>.
          </h1>
          <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-2">
            Un espace unique pour retrouver vos livrets, vos fiches et vos séquences — sans
            chercher dans une boîte mail.
          </p>

          <ul className="mt-8 space-y-3 border-t border-line pt-6">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-[0.9rem] text-ink-2">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-saffron-2" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
