import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Parallax } from "@/components/parallax";
import { Eyebrow } from "@/components/ui/section";
import { buttonClass } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-night">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <Parallax speed={44} className="absolute inset-x-0 -inset-y-[8%]">
          <Image
            src="/images/landing-library.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </Parallax>
        <div className="absolute inset-0 bg-night/45 lg:hidden" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/92 via-night/68 to-night/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-night/20" />
      </div>

      <div className="shell relative py-14 md:py-20">
        <div
          className="max-w-[38rem] max-sm:mx-auto max-sm:text-center"
          style={{ textShadow: "0 1px 3px rgba(18,33,31,0.5)" }}
        >
          <Reveal>
            <Eyebrow className="text-[0.86rem] font-semibold tracking-[0.13em] text-cream/90 md:text-[0.9rem]">
              Partenaire de l’enseignant(e) et de l’école
            </Eyebrow>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-8 max-w-[34rem] text-[clamp(1.9rem,1.1rem+2.2vw,2.9rem)] max-sm:mx-auto leading-[1.12] tracking-[-0.03em] text-cream">
              Accompagner l’enseignant pour optimiser ses prestations en classe.
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-7 max-w-xl text-[0.98rem] leading-relaxed text-cream/85 max-sm:mx-auto">
              Le parascolaire est une dimension incontournable de l’enseignement-apprentissage :
              il consolide les acquis et remédie aux difficultés.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-7 max-w-xl font-display text-[1.02rem] leading-snug tracking-[-0.01em] text-cream italic max-sm:mx-auto">
              Nous sommes à vos côtés. Nous sommes à votre écoute.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-col gap-3 max-sm:items-center sm:flex-row sm:items-center">
              <Link href="/abonnement" className={buttonClass({ variant: "cream", size: "lg" })}>
                Découvrir l’abonnement
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
