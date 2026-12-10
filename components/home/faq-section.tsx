import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqList } from "@/components/faq-list";
import { Reveal } from "@/components/reveal";
import { faq } from "@/content/faq";
import { Eyebrow } from "@/components/ui/section";

export function FaqSection() {
  return (
    <section aria-labelledby="faq-titre" className="py-20 md:py-28">
      <div className="shell grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4 max-sm:text-center">
          <Reveal>
            <Eyebrow>Questions fréquentes</Eyebrow>
            <h2 id="faq-titre" className="mt-4 text-h2">
              Ce que les enseignants nous demandent.
            </h2>
            <Link
              href="/faq"
              className="group mt-6 inline-flex items-center gap-2 text-[0.9rem] font-medium text-ink"
            >
              Toutes les questions
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <Reveal delay={0.1}>
            <FaqList items={faq.slice(0, 4)} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
