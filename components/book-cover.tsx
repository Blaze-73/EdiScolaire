import type { CoverTone, Resource } from "@/content/types";
import { cycles, domaines, kinds } from "@/content/taxonomy";
import { ImageZoom } from "@/components/ui/image-zoom";
import { cn, titleText } from "@/lib/utils";

const tones: Record<
  CoverTone,
  { surface: string; text: string; rule: string; fold: string; spine: string }
> = {
  paper: {
    surface: "bg-paper-2",
    text: "text-ink",
    rule: "border-ink/15",
    fold: "bg-ink/10",
    spine: "from-ink/12",
  },
  sage: {
    surface: "bg-sage",
    text: "text-paper",
    rule: "border-paper/25",
    fold: "bg-paper/15",
    spine: "from-black/25",
  },
  saffron: {
    surface: "bg-saffron",
    text: "text-night",
    rule: "border-night/20",
    fold: "bg-night/12",
    spine: "from-night/18",
  },
  clay: {
    surface: "bg-clay",
    text: "text-paper",
    rule: "border-paper/25",
    fold: "bg-paper/15",
    spine: "from-black/25",
  },
  ink: {
    surface: "bg-ink",
    text: "text-paper",
    rule: "border-paper/20",
    fold: "bg-paper/12",
    spine: "from-black/35",
  },
};

const sizes = {
  sm: { pad: "p-3", title: "text-[0.82rem]", meta: "text-[0.5rem]", gap: "gap-2" },
  md: { pad: "p-4", title: "text-[1rem]", meta: "text-[0.56rem]", gap: "gap-3" },
  lg: { pad: "p-6", title: "text-[1.45rem]", meta: "text-[0.62rem]", gap: "gap-4" },
};

export function BookCover({
  resource,
  size = "md",
  quiet = false,
  zoomable = false,
  className,
}: {
  resource: Pick<
    Resource,
    "title" | "kind" | "cycle" | "domaine" | "niveau" | "pages" | "tone" | "image"
  >;
  size?: keyof typeof sizes;
  /** Couverture d’arrière-plan : on masque le titre, qui serait coupé par la pile. */
  quiet?: boolean;
  /** Ouvre l’image en grand au clic (page de détail). */
  zoomable?: boolean;
  className?: string;
}) {
  const tone = tones[resource.tone];
  const scale = sizes[size];
  const cycleLabel = cycles.find((cycle) => cycle.id === resource.cycle)?.label ?? "";

  // Image prise dans le PDF : elle remplace la couverture dessinée.
  if (resource.image) {
    return (
      <div
        className={cn(
          "relative aspect-[210/297] overflow-hidden rounded-[3px] bg-paper-2",
          "shadow-[0_1px_1px_rgba(18,33,31,0.10),0_8px_18px_-10px_rgba(18,33,31,0.45),0_24px_40px_-30px_rgba(18,33,31,0.55)]",
          className,
        )}
      >
        {zoomable && !quiet ? (
          <ImageZoom
            src={resource.image}
            alt={`Couverture de ${resource.title}`}
            className="h-full w-full overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resource.image}
              alt={`Couverture de ${resource.title}`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </ImageZoom>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={resource.image}
            alt={quiet ? "" : `Couverture de ${resource.title}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-0 w-[7%] bg-gradient-to-r from-ink/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-[7%] w-px bg-white/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[3px] ring-1 ring-ink/10 ring-inset"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-[3/4] overflow-hidden rounded-[3px]",
        "shadow-[0_1px_1px_rgba(18,33,31,0.10),0_8px_18px_-10px_rgba(18,33,31,0.45),0_24px_40px_-30px_rgba(18,33,31,0.55)]",
        tone.surface,
        tone.text,
        className,
      )}
    >
      {/* spine */}
      <div
        aria-hidden="true"
        className={cn("absolute inset-y-0 start-0 w-[7%] bg-gradient-to-r to-transparent", tone.spine)}
      />
      <div aria-hidden="true" className="absolute inset-y-0 start-[7%] w-px bg-white/15" />

      {/* folded corner, echoing the logo */}
      <div
        aria-hidden="true"
        className={cn("absolute end-0 top-0 h-9 w-9", tone.fold)}
        style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}
      />

      {/* ruled texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, currentColor 0 1px, transparent 1px 26px)",
        }}
      />

      <div className={cn("relative flex h-full flex-col justify-between", scale.pad)}>
        <div
          className={cn(
            "flex items-center justify-between uppercase tracking-[0.18em] opacity-70",
            scale.meta,
          )}
        >
          <span>Ecolic</span>
          <span>{cycleLabel}</span>
        </div>

        {quiet ? (
          <div aria-hidden="true" />
        ) : (
          <div className={cn("flex flex-col", scale.gap)}>
            <span className={cn("uppercase tracking-[0.2em] opacity-60", scale.meta)}>
              {resource.domaine ? domaines[resource.domaine] : kinds[resource.kind].label}
            </span>
            <p className={cn("font-display leading-[1.1] font-medium tracking-[-0.02em]", scale.title)}>
              {titleText(resource.title)}
            </p>
          </div>
        )}

        <div
          className={cn(
            "flex items-center justify-between border-t pt-2 uppercase tracking-[0.16em] opacity-75",
            tone.rule,
            scale.meta,
          )}
        >
          <span>{resource.niveau}</span>
          <span>{resource.pages} p.</span>
        </div>
      </div>
    </div>
  );
}
