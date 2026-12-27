import type { CSSProperties } from "react";
import Link from "next/link";
import {
  BookOpen,
  ClipboardList,
  FileText,
  GraduationCap,
  HandHeart,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section";
import { poles, type PillId } from "@/content/taxonomy";
import { cn } from "@/lib/utils";

/** Couleur et icône de chaque pôle, reprises de la plaquette. */
const accents: Record<
  string,
  {
    icon: LucideIcon;
    tab: string;
    tint: string;
    iconColor: string;
    iconHover: string;
    bar: string;
    halo: string;
  }
> = {
  fiches: {
    icon: FileText,
    tab: "bg-pole-fiches",
    tint: "bg-pole-fiches-tint",
    iconColor: "text-pole-fiches dark:text-pole-fiches-bright",
    iconHover: "group-hover:bg-pole-fiches",
    bar: "bg-pole-fiches",
    halo: "var(--color-pole-fiches)",
  },
  documents: {
    icon: ClipboardList,
    tab: "bg-pole-documents",
    tint: "bg-pole-documents-tint",
    iconColor: "text-pole-documents dark:text-pole-documents-bright",
    iconHover: "group-hover:bg-pole-documents",
    bar: "bg-pole-documents",
    halo: "var(--color-pole-documents)",
  },
  librairie: {
    icon: BookOpen,
    tab: "bg-pole-librairie",
    tint: "bg-pole-librairie-tint",
    iconColor: "text-pole-librairie dark:text-pole-librairie-bright",
    iconHover: "group-hover:bg-pole-librairie",
    bar: "bg-pole-librairie",
    halo: "var(--color-pole-librairie)",
  },
  formation: {
    icon: GraduationCap,
    tab: "bg-pole-formation",
    tint: "bg-pole-formation-tint",
    iconColor: "text-pole-formation dark:text-pole-formation-bright",
    iconHover: "group-hover:bg-pole-formation",
    bar: "bg-pole-formation",
    halo: "var(--color-pole-formation)",
  },
  conseil: {
    icon: HandHeart,
    tab: "bg-pole-conseil",
    tint: "bg-pole-conseil-tint",
    iconColor: "text-pole-conseil dark:text-pole-conseil-bright",
    iconHover: "group-hover:bg-pole-conseil",
    bar: "bg-pole-conseil",
    halo: "var(--color-pole-conseil)",
  },
};

const pills: Record<PillId, { label: string; className: string }> = {
  prescolaire: { label: "Préscolaire", className: "bg-cycle-prescolaire" },
  primaire: { label: "Primaire", className: "bg-cycle-primaire" },
  college: { label: "Collège", className: "bg-cycle-college" },
  lycee: { label: "Lycée", className: "bg-cycle-lycee" },
};

export function Poles() {
  return (
    <section aria-labelledby="poles-titre" className="border-t border-line py-12 md:py-16">
      <div className="shell">
        <Reveal>
          <SectionHeading
            className="max-sm:text-center"
            title={
              <span id="poles-titre">
                Nos ressources,{" "}
                <span className="italic">du support au conseil</span>.
              </span>
            }
            lead="Cinq familles de supports, par cycle et par domaine du français."
          />
        </Reveal>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 xl:grid-cols-5 xl:gap-4">
          {poles.map((pole, index) => {
            const accent = accents[pole.accent];
            const Icon = accent.icon;

            return (
              <li
                key={pole.id}
                className="min-w-0 max-sm:sticky"
                style={{ top: `calc(4.6rem + ${index} * 0.55rem)`, zIndex: index + 1 }}
              >
                <Reveal delay={index * 0.06} className="h-full">
                  <Link
                    href={pole.href}
                    style={{ "--pole": accent.halo } as CSSProperties}
                    className="pole-card sheen group relative flex h-full flex-col overflow-hidden rounded-[1rem] border bg-paper p-4 max-sm:shadow-[0_0.9rem_1.6rem_-1.1rem_rgba(18,33,31,0.45)] sm:px-4 sm:py-5"
                  >
                  <div className="relative z-10 flex items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper ring-1 ring-ink/10 sm:h-12 sm:w-12",
                        "transition-[background-color,transform,box-shadow] duration-500 ease-out-quart",
                        "group-hover:scale-[1.08] group-hover:ring-0 group-hover:shadow-[0_6px_12px_-6px_color-mix(in_oklch,var(--pole)_70%,transparent)]",
                        accent.iconHover,
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-6 w-6 transition-colors duration-300 sm:h-[1.4rem] sm:w-[1.4rem]",
                          "group-hover:text-white",
                          accent.iconColor,
                        )}
                        strokeWidth={1.9}
                      />
                    </span>
                    <div
                      className={cn(
                        "flex min-h-[2.5rem] flex-1 items-center rounded-[5px] px-3 py-2 sm:min-h-[3.6rem]",
                        "transition-[filter,box-shadow] duration-500 ease-out-quart",
                        "group-hover:brightness-[1.08] group-hover:shadow-[0_8px_16px_-14px_oklch(0.238_0.017_166/0.8)]",
                        accent.tab,
                      )}
                    >
                      <h3 className="w-full text-center text-[0.9rem] leading-[1.25] font-semibold tracking-[0.005em] text-white">
                        {pole.label}
                      </h3>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "relative z-10 mt-3 w-full flex-1 rounded-[8px] px-3.5 py-3",
                      accent.tint,
                    )}
                  >
                    <p className="text-center text-[0.85rem] leading-[1.6] text-ink-2 sm:text-left">
                      {pole.description}
                    </p>
                  </div>

                  <div className="relative z-10 flex w-full flex-nowrap justify-center gap-1 pt-5">
                    {pole.pills.map((pill) => (
                      <span
                        key={pill}
                        className={cn(
                          "whitespace-nowrap rounded-[3px] px-[0.3rem] py-[0.2rem] text-[0.52rem] font-semibold tracking-[0.02em] uppercase text-white",
                          pills[pill].className,
                        )}
                      >
                        {pills[pill].label}
                      </span>
                    ))}
                  </div>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-3.5 bottom-0 h-[2px] origin-left scale-x-0 rounded-full",
                      "transition-transform duration-500 ease-out-quart group-hover:scale-x-100",
                      accent.bar,
                    )}
                  />
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
