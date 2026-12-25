"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { usePathname, useSearchParams } from "next/navigation";
import { BookLoader } from "@/components/ui/book-loader";

/**
 * Voile d’attente pendant un changement de page : il couvre tout l’écran,
 * mobile compris, et demande de patienter tant que la page suivante arrive.
 */
function RouteLoaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const key = `${pathname}?${searchParams.toString()}`;
  const [pending, setPending] = useState(false);
  const timer = useRef<number | null>(null);

  // La nouvelle page est là : on retire le voile.
  useEffect(() => {
    setPending(false);
    if (timer.current) window.clearTimeout(timer.current);
  }, [key]);

  useEffect(() => {
    function clear() {
      setPending(false);
      if (timer.current) window.clearTimeout(timer.current);
    }

    function onClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        return;
      }

      // Affiche le voile tout de suite, avant que la navigation ne démarre.
      flushSync(() => setPending(true));
      // La page suivante s’ouvre en haut : on remonte sous le voile pour que
      // l’écran d’attente ne s’affiche jamais au bas de la page précédente.
      window.scrollTo(0, 0);
      if (timer.current) window.clearTimeout(timer.current);
      // Filet de sécurité : le voile ne reste jamais bloqué.
      timer.current = window.setTimeout(() => setPending(false), 12000);
    }

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", clear);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", clear);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  if (!pending) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[70] grid place-items-center bg-paper/90 px-6 backdrop-blur-[3px]"
    >
      <div className="rise flex flex-col items-center gap-2 rounded-card border border-line bg-paper px-8 py-6 text-center shadow-card">
        <BookLoader size="lg" label="Veuillez patienter…" />
        <p className="text-[0.8rem] text-ink-3">La page se prépare.</p>
      </div>
    </div>
  );
}

export function RouteLoader() {
  return (
    <Suspense fallback={null}>
      <RouteLoaderInner />
    </Suspense>
  );
}
