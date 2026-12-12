/**
 * Écran d'attente des pages de l'espace membre : la navigation affiche un
 * squelette tout de suite, au lieu de laisser la page précédente figée le
 * temps du rendu serveur.
 */
export default function EspaceLoading() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="h-3 w-24 rounded bg-line-soft" />
      <div className="mt-4 h-8 w-2/3 max-w-sm rounded bg-line-soft" />
      <div className="mt-8 h-36 rounded-card border border-line bg-paper-2/60" />
      <div className="mt-10 h-3 w-40 rounded bg-line-soft" />
      <div className="mt-5 space-y-3">
        <div className="h-4 w-full rounded bg-line-soft" />
        <div className="h-4 w-5/6 rounded bg-line-soft" />
        <div className="h-4 w-4/6 rounded bg-line-soft" />
      </div>
      <span className="sr-only">Chargement de votre espace…</span>
    </div>
  );
}
