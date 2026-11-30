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
    iconColor: "text-pole-fiches",
    iconHover: "group-hover:bg-pole-fiches",
    bar: "bg-pole-fiches",
    halo: "var(--color-pole-fiches)",
  },
  documents: {
    icon: ClipboardList,
    tab: "bg-pole-documents",
    tint: "bg-pole-documents-tint",
    iconColor: "text-pole-documents",
    iconHover: "group-hover:bg-pole-documents",
    bar: "bg-pole-documents",
    halo: "var(--color-pole-documents)",
  },
  librairie: {
    icon: BookOpen,
    tab: "bg-pole-librairie",
    tint: "bg-pole-librairie-tint",
    iconColor: "text-pole-librairie",
    iconHover: "group-hover:bg-pole-librairie",
    bar: "bg-pole-librairie",
    halo: "var(--color-pole-librairie)",
  },
  formation: {
    icon: GraduationCap,
    tab: "bg-pole-formation",
    tint: "bg-pole-formation-tint",
    iconColor: "text-pole-formation",
    iconHover: "group-hover:bg-pole-formation",
    bar: "bg-pole-formation",
    halo: "var(--color-pole-formation)",
  },
  conseil: {
    icon: HandHeart,
    tab: "bg-pole-conseil",
    tint: "bg-pole-conseil-tint",
    iconColor: "text-pole-conseil",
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
    <section aria-labelledby="poles-titre" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Notre catalogue"
            title={
              <span id="poles-titre">
                Nos pôles de ressources,{" "}
                <span className="italic">du support au conseil</span>.
              </span>
            }
            lead="Cinq familles de supports, classées par cycle et par domaine du français. La dernière ne vend rien : elle accompagne le travail réel."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:mt-14 xl:grid-cols-5 xl:gap-3.5">
          {poles.map((pole, index) => {
            const accent = accents[pole.accent];
            const Icon = accent.icon;

            return (
              <Reveal key={pole.id} delay={index * 0.06} className="h-full">
                <Link
                  href={pole.href}
                  style={{ "--pole": accent.halo } as CSSProperties}
                  className="pole-card group relative flex h-full flex-col overflow-hidden rounded-[1rem] border border-ink/10 bg-paper/55 p-3.5"
                >
                  <div className="relative z-10 ps-9">
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 start-0 flex items-center"
                    >
                      <span
                        className={cn(
                          "flex h-[1.85rem] w-[1.85rem] items-center justify-center rounded-full bg-paper ring-1 ring-ink/10",
                          "transition-[background-color,transform,box-shadow] duration-500 ease-out-quart",
                          "group-hover:scale-[1.08] group-hover:ring-0 group-hover:shadow-[0_6px_12px_-6px_color-mix(in_oklch,var(--pole)_70%,transparent)]",
                          accent.iconHover,
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-[1.05rem] w-[1.05rem] transition-colors duration-300",
                            "group-hover:text-white",
                            accent.iconColor,
                          )}
                          strokeWidth={1.9}
                        />
                      </span>
                    </span>
                    <div
                      className={cn(
                        "flex min-h-[2.2rem] items-center rounded-[4px] px-2.5 py-1.5",
                        "transition-[filter,box-shadow] duration-500 ease-out-quart",
                        "group-hover:brightness-[1.08] group-hover:shadow-[0_8px_16px_-14px_oklch(0.238_0.017_166/0.8)]",
                        accent.tab,
                      )}
                    >
                      <h3 className="text-[0.78rem] leading-[1.25] font-semibold tracking-[0.005em] text-white">
                        {pole.label}
                      </h3>
                    </div>
                  </div>

                  <div className={cn("relative z-10 mt-2.5 flex-1 rounded-[8px] px-3 py-2.5", accent.tint)}>
                    <p className="text-[0.78rem] leading-[1.55] text-ink-2">{pole.description}</p>
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-1.5 pt-4">
                    {pole.pills.map((pill) => (
                      <span
                        key={pill}
                        className={cn(
                          "rounded-[3px] px-1.5 py-[0.15rem] text-[0.58rem] font-semibold tracking-[0.04em] uppercase text-white",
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
