import { Eyebrow } from "@/components/ui/section";

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <main id="contenu">
      <header className="border-b border-line">
        <div className="shell py-12 md:py-16">
          <Eyebrow>Informations légales</Eyebrow>
          <h1 className="mt-5 max-w-2xl text-h1 text-ink">{title}</h1>
          <p className="mt-4 text-[0.8rem] text-ink-3">Dernière mise à jour : {updated}</p>
        </div>
      </header>

      <div className="shell py-12 md:py-16">
        <div className="max-w-2xl space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-h3 text-ink">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[0.92rem] leading-relaxed text-ink-2">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
