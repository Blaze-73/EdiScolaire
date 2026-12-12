import Link from "next/link";
import { cycles, domaines } from "@/content/taxonomy";
import type { Cycle, Domaine } from "@/content/types";
import { cn, withParams } from "@/lib/utils";

function Pill({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={cn(
        "shrink-0 rounded-full border px-3.5 py-1.5 text-[0.8rem] transition-colors duration-200",
        active
          ? "border-saffron-2 bg-saffron text-ink shadow-[0_1px_0_rgba(18,33,31,0.12)]"
          : "border-line bg-transparent text-ink-2 hover:border-ink/25 hover:bg-paper-2/60 hover:text-ink",
      )}
    >
      {children}
    </Link>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      className="-my-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      style={{
        marginInline: "calc(var(--gutter) * -1)",
        paddingInline: "var(--gutter)",
      }}
    >
      <div className="flex items-center gap-2">
        <span className="me-1 sr-only text-micro uppercase text-ink-3 sm:not-sr-only">
          {label}
        </span>
        {children}
      </div>
    </div>
  );
}

export function CatalogueFilters({
  basePath,
  cycle,
  domaine,
  niveau,
  availableDomaines,
  availableNiveaux = [],
  showDomaines = true,
}: {
  basePath: string;
  cycle?: string;
  domaine?: string;
  niveau?: string;
  availableDomaines: Domaine[];
  availableNiveaux?: string[];
  showDomaines?: boolean;
}) {
  // Le niveau n'a de sens qu'à l'intérieur d'un cycle : on ne l'affiche que là.
  const showNiveaux = Boolean(cycle) && availableNiveaux.length > 1;

  return (
    <div className="space-y-3">
      <Row label="Cycle">
        <Pill href={withParams(basePath, { domaine })} active={!cycle}>
          Tous
        </Pill>
        {cycles.map((item) => (
          <Pill
            key={item.id}
            href={withParams(basePath, { cycle: item.id as Cycle, domaine })}
            active={cycle === item.id}
          >
            {item.label}
          </Pill>
        ))}
      </Row>

      {showNiveaux ? (
        <Row label="Niveau">
          <Pill
            href={withParams(basePath, { cycle, domaine })}
            active={!niveau}
          >
            Tous les niveaux
          </Pill>
          {availableNiveaux.map((item) => (
            <Pill
              key={item}
              href={withParams(basePath, { cycle, domaine, niveau: item })}
              active={niveau === item}
            >
              {item}
            </Pill>
          ))}
        </Row>
      ) : null}

      {showDomaines && availableDomaines.length ? (
        <Row label="Domaine">
          <Pill
            href={withParams(basePath, { cycle, niveau })}
            active={!domaine}
          >
            Tous
          </Pill>
          {availableDomaines.map((item) => (
            <Pill
              key={item}
              href={withParams(basePath, { cycle, niveau, domaine: item })}
              active={domaine === item}
            >
              {domaines[item]}
            </Pill>
          ))}
        </Row>
      ) : null}
    </div>
  );
}
