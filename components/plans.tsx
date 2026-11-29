import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Period = "monthly" | "yearly";

const plans = [
  {
    id: "enseignant",
    name: "Enseignant",
    tagline: "Pour un enseignant, tous les domaines du français.",
    price: { monthly: site.pricing.teacher, yearly: site.pricing.teacherYearly },
    features: [
      "Accès à toutes les ressources PDF",
      "Nouveautés publiées chaque mois",
      "Fiches de leçons et documents d’exploitation sans limite",
      "2 commandes sur mesure par mois",
      "Assistance par WhatsApp",
    ],
    cta: { label: "Choisir Enseignant", href: "/contact?offre=enseignant" },
    featured: false,
  },
  {
    id: "ecole",
    name: "École",
    tagline: "Pour l’établissement et son équipe.",
    price: { monthly: site.pricing.school, yearly: site.pricing.schoolYearly },
    features: [
      "Tout l’abonnement enseignant",
      "Jusqu’à 10 enseignants",
      "1 livret sur mesure par mois",
      "Une réunion pédagogique par an",
      "Facture au nom de l’établissement",
    ],
    cta: { label: "Demander un devis", href: "/ecoles" },
    featured: true,
  },
];

export function Plans({
  period = "monthly",
  className,
}: {
  period?: Period;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-5 md:grid-cols-2", className)}>
      {plans.map((plan) => {
        const amount = plan.price[period];
        return (
          <div
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-card p-6 md:p-8",
              plan.featured
                ? "bg-ink text-paper"
                : "border border-line bg-paper/60 text-ink",
            )}
          >
            {plan.featured ? (
              <span className="absolute -top-2.5 start-6 rounded-full bg-saffron px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-ink">
                Recommandé pour les écoles
              </span>
            ) : null}

            <div className="flex items-baseline justify-between gap-4">
              <h3
                className={cn(
                  "font-display text-[1.5rem] leading-none tracking-[-0.03em]",
                  plan.featured ? "text-paper" : "text-ink",
                )}
              >
                {plan.name}
              </h3>
              <span
                className={cn(
                  "text-micro uppercase",
                  plan.featured ? "text-paper/50" : "text-ink-3",
                )}
              >
                {period === "monthly" ? "Mensuel" : "Annuel"}
              </span>
            </div>

            <p
              className={cn(
                "mt-2 text-[0.9rem]",
                plan.featured ? "text-paper/70" : "text-ink-2",
              )}
            >
              {plan.tagline}
            </p>

            <p className="mt-6 flex items-baseline gap-1.5">
              <span
                className={cn(
                  "font-display text-[3rem] leading-none tracking-[-0.04em]",
                  plan.featured ? "text-paper" : "text-ink",
                )}
              >
                {amount}
              </span>
              <span
                className={cn(
                  "text-[0.9rem]",
                  plan.featured ? "text-paper/60" : "text-ink-3",
                )}
              >
                DH / {period === "monthly" ? "mois" : "an"}
              </span>
            </p>
            {period === "yearly" ? (
              <p
                className={cn(
                  "mt-1.5 text-[0.75rem]",
                  plan.featured ? "text-saffron" : "text-ochre",
                )}
              >
                Deux mois offerts
              </p>
            ) : (
              <p
                className={cn(
                  "mt-1.5 text-[0.75rem]",
                  plan.featured ? "text-paper/45" : "text-ink-3",
                )}
              >
                Sans engagement, résiliable à tout moment
              </p>
            )}

            <ul className="mt-7 space-y-2.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-[0.875rem]">
                  <Check
                    className={cn(
                      "mt-0.5 h-4 w-4 shrink-0",
                      plan.featured ? "text-saffron" : "text-saffron-2",
                    )}
                    aria-hidden="true"
                  />
                  <span className={plan.featured ? "text-paper/85" : "text-ink-2"}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-1">
              <ButtonLink
                href={plan.cta.href}
                variant={plan.featured ? "light" : "outline"}
                size="lg"
                className="w-full"
              >
                {plan.cta.label}
              </ButtonLink>
            </div>
          </div>
        );
      })}
    </div>
  );
}
