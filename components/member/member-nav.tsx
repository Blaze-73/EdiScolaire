"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  LayoutDashboard,
  Library,
  LogOut,
  Loader2,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const links = [
  { href: "/espace", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/espace/bibliotheque", label: "Bibliothèque", icon: Library },
  { href: "/espace/compte", label: "Mon compte", icon: UserRound },
];

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function MemberNav({
  name,
  role,
  active,
}: {
  name: string;
  role: string;
  active: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const [leaving, setLeaving] = useState(false);

  async function signOut() {
    const supabase = getBrowserSupabase();
    setLeaving(true);
    await supabase?.auth.signOut();
    router.replace("/");
    router.refresh();
  }

  const isAdmin = role === "admin";
  const roleText = isAdmin
    ? "Administrateur"
    : role === "ecole"
      ? "Abonnement école"
      : "Compte enseignant";

  return (
    <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
      <div className="member-halo relative overflow-hidden rounded-card border border-line bg-paper p-5 shadow-card">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-[0.85rem] font-medium text-paper"
          >
            {initialsOf(name)}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-[1rem] leading-tight tracking-[-0.01em] text-ink">
              {name}
            </p>
            <p className="mt-0.5 text-[0.75rem] text-ink-3">{roleText}</p>
          </div>
        </div>

        <p
          className={cn(
            "mt-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-medium",
            isAdmin || active ? "bg-sage/20 text-ink" : "bg-saffron-3 text-ink",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isAdmin || active ? "bg-sage" : "bg-ochre",
            )}
          />
          {isAdmin ? "Accès complet" : active ? "Accès ouvert" : "En attente"}
        </p>
      </div>

      <nav aria-label="Navigation de l’espace membre" className="mt-4">
        <ul className="no-scrollbar -mx-1 flex snap-x gap-1.5 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
          {links.map((link) => {
            const current =
              link.href === "/espace"
                ? pathname === "/espace"
                : pathname.startsWith(link.href);

            return (
              <li key={link.href} className="shrink-0 snap-start lg:w-full">
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "relative inline-flex w-full items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2.5 text-[0.86rem] font-medium transition-colors duration-200",
                    current ? "text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink",
                  )}
                >
                  {current ? (
                    <motion.span
                      aria-hidden="true"
                      layoutId="member-nav-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                    />
                  ) : null}
                  <link.icon
                    className={cn(
                      "relative z-10 h-4 w-4 shrink-0",
                      current ? "text-paper" : "text-ink-3",
                    )}
                    aria-hidden="true"
                  />
                  <span className="relative z-10">{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line-soft pt-4">
        {isAdmin ? (
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 text-[0.8rem] text-ink-2 transition-colors hover:text-ink"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Administration
          </Link>
        ) : null}

        <button
          type="button"
          onClick={signOut}
          disabled={leaving}
          className="inline-flex items-center gap-2 text-[0.8rem] text-ink-3 transition-colors hover:text-ink disabled:opacity-60"
        >
          {leaving ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <LogOut className="h-4 w-4" aria-hidden="true" />
          )}
          Se déconnecter
        </button>
      </div>
    </aside>
  );
}
