import Link from "next/link";
import { cycles } from "@/content/taxonomy";
import type { Cycle } from "@/content/types";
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
          ? "border-saffron-2 bg-saffron text-night shadow-[0_1px_0_rgba(18,33,31,0.12)]"
          : "border-ink/25 bg-paper/60 text-ink-2 hover:border-ink/50 hover:bg-paper-2 hover:text-ink dark:border-ink/35 dark:bg-paper-2/60 dark:hover:border-ink/60 dark:hover:bg-paper-3/70",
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
        <span className="me-1 sr-only text-micro uppercase text-ink-2 sm:not-sr-only">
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
  niveau,
  availableNiveaux = [],
  allowedCycles,
}: {
  basePath: string;
  cycle?: string;
  niveau?: string;
  availableNiveaux?: string[];
  /** Cycles proposés dans le filtre ; tous par défaut. */
  allowedCycles?: Cycle[];
}) {
  const cycleChoices = allowedCycles
    ? cycles.filter((item) => allowedCycles.includes(item.id as Cycle))
    : cycles;
  // Filtre de niveau : les niveaux du cycle choisi.
  const niveaux = cycle ? availableNiveaux : [];
  const showNiveaux = niveaux.length > 0;

  return (
    <div className="space-y-3">
      <Row label="Cycle">
        <Pill href={withParams(basePath, {})} active={!cycle}>
          Tous
        </Pill>
        {cycleChoices.map((item) => (
          <Pill
            key={item.id}
            href={withParams(basePath, { cycle: item.id as Cycle })}
            active={cycle === item.id}
          >
            {item.label}
          </Pill>
        ))}
      </Row>

      {showNiveaux ? (
        <Row label="Niveau">
          <Pill href={withParams(basePath, { cycle })} active={!niveau}>
            Tous les niveaux
          </Pill>
          {niveaux.map((item) => (
            <Pill
              key={item}
              href={withParams(basePath, { cycle, niveau: item })}
              active={niveau === item}
            >
              {item}
            </Pill>
          ))}
        </Row>
      ) : null}
    </div>
  );
}
