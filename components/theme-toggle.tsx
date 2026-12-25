"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "ecolic-theme";
const EVENT = "ecolic-theme";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  window.dispatchEvent(new Event(EVENT));
}

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

/** Bouton qui bascule entre le thème clair et le thème sombre. */
export function ThemeToggle({
  withLabel = false,
  className,
}: {
  withLabel?: boolean;
  className?: string;
}) {
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const read = () =>
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    read();
    setReady(true);

    window.addEventListener(EVENT, read);

    // Tant que le visiteur n’a rien choisi, le site suit le réglage du système.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = (event: MediaQueryListEvent) => {
      if (storedTheme()) return;
      applyTheme(event.matches ? "dark" : "light");
    };
    media.addEventListener("change", onSystem);

    return () => {
      window.removeEventListener(EVENT, read);
      media.removeEventListener("change", onSystem);
    };
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Navigation privée : le choix reste actif pour la page en cours.
    }
    applyTheme(next);
    setTheme(next);
  }

  const label = theme === "dark" ? "Thème clair" : "Thème sombre";
  const Icon = theme === "dark" ? Sun : Moon;

  if (withLabel) {
    return (
      <button
        type="button"
        onClick={toggle}
        className={cn(
          "flex w-full items-center justify-between rounded-full border border-ink/25 bg-paper/60 px-5 py-3.5 text-[0.95rem] text-ink transition-colors hover:border-ink/50 hover:bg-paper-2",
          className,
        )}
      >
        {ready ? label : "Thème"}
        <Icon className="h-4 w-4" aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/25 bg-paper/80 text-ink transition-colors hover:border-ink/50 hover:bg-paper-2 dark:border-ink/35 dark:bg-paper-2/70 dark:hover:border-ink/55",
        className,
      )}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
