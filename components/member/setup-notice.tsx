export function SetupNotice() {
  return (
    <main id="contenu" className="shell py-16 md:py-24">
      <div className="mx-auto max-w-xl rounded-card border border-line bg-paper p-6 md:p-8">
        <p className="text-micro font-semibold uppercase text-ink-2">Espace membre</p>
        <h1 className="mt-3 font-display text-h2 text-ink">Encore une étape.</h1>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-2">
          Le site public fonctionne, mais l’espace membre n’a pas encore ses clés. Il
          faut créer le projet Supabase, exécuter le script SQL du dossier{" "}
          <code className="text-ink">supabase/migrations</code>, puis renseigner dans{" "}
          <code className="text-ink">.env.local</code> :
        </p>
        <ul className="mt-4 space-y-1.5 text-[0.85rem] text-ink-2">
          <li>
            <code className="text-ink">NEXT_PUBLIC_SUPABASE_URL</code>
          </li>
          <li>
            <code className="text-ink">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
          </li>
        </ul>
        <p className="mt-4 text-[0.85rem] leading-relaxed text-ink-3">
          Redémarrez le serveur ensuite : la bibliothèque s’ouvre pour les comptes dont
          l’abonnement est actif.
        </p>
      </div>
    </main>
  );
}
