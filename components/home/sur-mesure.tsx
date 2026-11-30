import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section";
import { Reveal } from "@/components/reveal";

export function SurMesure() {
  return (
    <section aria-labelledby="sur-mesure-titre" className="shell py-16 md:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-card border border-line bg-paper-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full opacity-70 blur-2xl"
            style={{
              background:
                "radial-gradient(circle at center, var(--color-saffron-3) 0%, transparent 70%)",
            }}
          />
          <div className="relative grid gap-8 px-6 py-10 md:grid-cols-12 md:items-center md:px-12 md:py-14">
            <div className="md:col-span-7">
              <Eyebrow>Sur mesure</Eyebrow>
              <h2 id="sur-mesure-titre" className="mt-4 text-h2">
                Un besoin précis{"\u00A0"}?{" "}
                <span className="mark-saffron">Nous écrivons le livret.</span>
              </h2>
              <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink-2">
                Un niveau, une notion, un profil d’élèves : décrivez votre besoin, nous
                concevons le support et vous le recevez en PDF, paginé pour l’impression.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9 md:justify-self-end">
              <ButtonLink href="/demande" size="lg">
                Décrire mon besoin
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
