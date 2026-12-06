import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroStack } from "@/components/hero-stack";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/ui/section";
import { buttonClass } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/images/landing-library.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-ink/45 lg:hidden" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/68 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20" />
      </div>

      <div className="shell relative grid items-center gap-12 pt-3 pb-14 lg:grid-cols-12 lg:gap-10 lg:pt-5 lg:pb-20">
        <div
          className="lg:col-span-6 xl:col-span-6"
          style={{ textShadow: "0 1px 3px rgba(18,33,31,0.5)" }}
        >
          <Reveal>
            <Eyebrow className="text-[0.8rem] font-semibold tracking-[0.13em] text-paper/90 md:text-[0.86rem]">
              Partenaire de l’enseignant(e) et de l’école
            </Eyebrow>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 max-w-[34rem] text-[clamp(1.58rem,1rem+1.85vw,2.4rem)] leading-[1.12] tracking-[-0.03em] text-paper">
              Accompagner l’enseignant pour optimiser ses prestations en classe.
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-paper/85">
              Le parascolaire est une dimension incontournable de l’enseignement-apprentissage :
              il consolide les acquis et remédie aux difficultés.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl font-display text-[1.02rem] leading-snug tracking-[-0.01em] text-paper italic">
              Nous sommes à vos côtés. Nous sommes à votre écoute.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <Link href="/abonnement" className={buttonClass({ variant: "light", size: "lg" })}>
                Découvrir l’abonnement
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/extrait"
                className={buttonClass({
                  variant: "ghost",
                  size: "lg",
                  className:
                    "border border-paper/35 text-paper hover:border-paper/60 hover:bg-paper/10 hover:text-paper",
                })}
              >
                Feuilleter un extrait
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <HeroStack />
        </div>
      </div>
    </section>
  );
}
