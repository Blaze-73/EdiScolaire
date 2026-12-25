"use client";

import { useEffect, useState } from "react";
import { RotateCw, WifiOff } from "lucide-react";

/**
 * Bandeau « pas de connexion ». Il apparaît quand le navigateur perd le
 * réseau et disparaît au retour. Le site n'a aucune autre dépendance : cette
 * page reste lisible hors ligne, c'est le chargement des suivantes qui bloque.
 */
export function OfflineNotice() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);

    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);

    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-[60] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5"
    >
      <div className="mx-auto flex max-w-2xl flex-wrap items-center gap-x-3 gap-y-2 rounded-card border border-clay/40 bg-paper px-4 py-3 shadow-lift">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-clay/10">
          <WifiOff className="h-4 w-4 text-clay" aria-hidden="true" />
        </span>
        <p className="min-w-0 flex-1 text-[0.85rem] leading-snug text-ink">
          Pas de connexion. Vérifiez votre réseau : la page se rechargera au retour.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/30 bg-paper/60 px-3.5 py-1.5 text-[0.8rem] font-medium text-ink transition-colors hover:border-ink/55 hover:bg-paper-2 dark:border-ink/40 dark:bg-paper-2/60 dark:hover:border-ink/65 dark:hover:bg-paper-3/70"
        >
          <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
          Réessayer
        </button>
      </div>
    </div>
  );
}
