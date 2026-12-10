import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";

const covers = [
  {
    src: "/images/2-post.jpeg",
    width: 396,
    height: 546,
    alt: "Couverture du livret « Lecture-diction — phrases et textes »",
    className: "w-[30%] -rotate-3",
    tilt: "group-hover:-rotate-1",
  },
  {
    src: "/images/1-post.jpeg",
    width: 292,
    height: 356,
    alt: "Couverture du livret « Les 3 moteurs de l’enfant »",
    className: "z-10 w-[36%]",
    tilt: "",
  },
  {
    src: "/images/3-post.jpeg",
    width: 521,
    height: 564,
    alt: "Couverture du livret « L’enfant, votre petit élève »",
    className: "w-[30%] rotate-3",
    tilt: "group-hover:rotate-1",
  },
];

export function CataloguePreview() {
  return (
    <section aria-labelledby="catalogue-titre" className="py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            className="max-sm:text-center"
            title={
              <span id="catalogue-titre">
                De quoi enseigner <span className="italic">dès demain matin</span>.
              </span>
            }
            lead="Un livret par notion, exercices et corrigés compris."
            action={
              <Link
                href="/librairie"
                className="group inline-flex items-center gap-2 text-[0.9rem] font-medium text-ink"
              >
                Toute la librairie
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            }
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-14 flex max-w-2xl items-end justify-center gap-3 md:mt-16 md:gap-5">
            {covers.map((cover) => (
              <Link
                key={cover.src}
                href="/librairie"
                aria-label={cover.alt}
                className={cn(
                  "group shrink-0 origin-bottom transition-[transform] duration-500 ease-out-quart hover:-translate-y-2",
                  cover.className,
                )}
              >
                <Image
                  src={cover.src}
                  alt=""
                  width={cover.width}
                  height={cover.height}
                  sizes="(min-width: 768px) 18rem, 30vw"
                  className={cn(
                    "h-auto w-full rounded-[4px] border border-ink/10 shadow-[0_1px_1px_rgba(18,33,31,0.10),0_10px_22px_-12px_rgba(18,33,31,0.45),0_28px_46px_-32px_rgba(18,33,31,0.55)] transition-transform duration-500 ease-out-quart",
                    cover.tilt,
                  )}
                />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
