import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Period = "monthly" | "yearly";

const plans = [
  {
    id: "enseignant",
    name: "Enseignant",
    tagline: "Tous les domaines du français.",
    price: { monthly: site.pricing.teacher, yearly: site.pricing.teacherYearly },
    cta: { label: "Choisir" },
    featured: false,
  },
  {
    id: "ecole",
    name: "École",
    tagline: "Pour l’établissement.",
    price: { monthly: site.pricing.school, yearly: site.pricing.schoolYearly },
    cta: { label: "Choisir" },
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
        const href = `/contact?offre=${plan.id}&periode=${
          period === "monthly" ? "mensuel" : "annuel"
        }#demande`;
        return (
          <div
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-card p-6 max-sm:text-center md:p-8",
              plan.featured
                ? "bg-ink text-paper"
                : "border border-line bg-paper/60 text-ink",
            )}
          >
            {plan.featured ? (
              <span className="absolute -top-2.5 start-6 rounded-full bg-saffron px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-ink max-sm:start-1/2 max-sm:-translate-x-1/2">
                Recommandé pour les écoles
              </span>
            ) : null}

            <div className="flex items-baseline justify-between gap-4 max-sm:flex-col max-sm:items-center max-sm:gap-1">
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

            <p className="mt-6 flex items-baseline gap-0 max-sm:justify-center">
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
                {"\u00A0"}DH / {period === "monthly" ? "mois" : "an"}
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

            <div className="mt-auto pt-8">
              <ButtonLink
                href={href}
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
