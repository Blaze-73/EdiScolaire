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
          ? "border-ink bg-ink text-paper"
          : "border-line bg-transparent text-ink-2 hover:border-ink/25 hover:text-ink",
      )}
    >
      {children}
    </Link>
  );
}

export function CatalogueFilters({
  basePath,
  cycle,
  domaine,
  availableDomaines,
  showDomaines = true,
}: {
  basePath: string;
  cycle?: string;
  domaine?: string;
  availableDomaines: Domaine[];
  showDomaines?: boolean;
}) {
  return (
    <div className="space-y-3">
      <div
        className="-my-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          marginInline: "calc(var(--gutter) * -1)",
          paddingInline: "var(--gutter)",
        }}
      >
        <div className="flex items-center gap-2">
          <span className="me-1 sr-only text-micro uppercase text-ink-3 sm:not-sr-only">
            Cycle
          </span>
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
        </div>
      </div>

      {showDomaines && availableDomaines.length ? (
        <div
          className="-my-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{
            marginInline: "calc(var(--gutter) * -1)",
            paddingInline: "var(--gutter)",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="me-1 sr-only text-micro uppercase text-ink-3 sm:not-sr-only">
              Domaine
            </span>
            <Pill href={withParams(basePath, { cycle })} active={!domaine}>
              Tous
            </Pill>
            {availableDomaines.map((item) => (
              <Pill
                key={item}
                href={withParams(basePath, { cycle, domaine: item })}
                active={domaine === item}
              >
                {domaines[item]}
              </Pill>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
