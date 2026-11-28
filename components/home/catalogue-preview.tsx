import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ResourceCard } from "@/components/resource-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui/section";
import { featured } from "@/lib/catalogue";

export function CataloguePreview() {
  const picks = [...featured("livret", 2), ...featured("fiche", 1), ...featured("cours", 1)];

  return (
    <section aria-labelledby="catalogue-titre" className="py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="La librairie"
            title={
              <span id="catalogue-titre">
                Des supports prêts à être utilisés <span className="italic">demain matin</span>.
              </span>
            }
            lead="Chaque livret est une séquence complète : objectifs, activités, corrigés. Vous imprimez, vous enseignez."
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

        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:mt-14 md:grid-cols-4 md:gap-x-6">
          {picks.map((resource, index) => (
            <Reveal key={resource.slug} delay={index * 0.06}>
              <ResourceCard resource={resource} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
