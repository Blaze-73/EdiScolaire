import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";

export default function NotFound() {
  return (
    <main id="contenu" className="shell py-20 md:py-28">
      <div className="max-w-2xl">
        <Eyebrow>Erreur 404</Eyebrow>
        <h1 className="mt-5 text-display text-ink">
          Cette page a changé de <span className="italic">cahier</span>.
        </h1>
        <p className="mt-5 max-w-lg text-lead text-ink-2">
          Le lien est peut-être ancien, ou la page n’existe pas encore. Voici par où
          reprendre.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/librairie" size="lg">
            Voir la librairie
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/" variant="outline" size="lg">
            Retour à l’accueil
          </ButtonLink>
        </div>

        <nav aria-label="Liens utiles" className="mt-12 border-t border-line pt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.88rem] text-ink-2">
            <li>
              <Link href="/fiches" className="link-underline">
                Extraits gratuits
              </Link>
            </li>
            <li>
              <Link href="/cours" className="link-underline">
                Cours
              </Link>
            </li>
            <li>
              <Link href="/abonnement" className="link-underline">
                Abonnement
              </Link>
            </li>
            <li>
              <Link href="/contact" className="link-underline">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </main>
  );
}
