import Link from "next/link";
import { cycles, matieres } from "@/content/taxonomy";
import type { Cycle, Matiere } from "@/content/types";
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
  matiere,
  availableMatieres,
  showMatieres = true,
}: {
  basePath: string;
  cycle?: string;
  matiere?: string;
  availableMatieres: Matiere[];
  showMatieres?: boolean;
}) {
  return (
    <div className="space-y-3">
      <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0">
        <div className="flex items-center gap-2">
          <span className="me-1 hidden text-micro uppercase text-ink-3 sm:block">Cycle</span>
          <Pill href={withParams(basePath, { matiere })} active={!cycle}>
            Tous
          </Pill>
          {cycles.map((item) => (
            <Pill
              key={item.id}
              href={withParams(basePath, { cycle: item.id as Cycle, matiere })}
              active={cycle === item.id}
            >
              {item.label}
            </Pill>
          ))}
        </div>
      </div>

      {showMatieres ? (
        <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0">
          <div className="flex items-center gap-2">
            <span className="me-1 hidden text-micro uppercase text-ink-3 sm:block">Matière</span>
            <Pill href={withParams(basePath, { cycle })} active={!matiere}>
              Toutes
            </Pill>
            {availableMatieres.map((item) => (
              <Pill
                key={item}
                href={withParams(basePath, { cycle, matiere: item })}
                active={matiere === item}
              >
                {matieres[item]}
              </Pill>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
