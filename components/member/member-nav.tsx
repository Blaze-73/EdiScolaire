"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Library, LogOut, Loader2, ShieldCheck, UserRound } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const links = [
  { href: "/espace", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/espace/bibliotheque", label: "Bibliothèque", icon: Library },
  { href: "/espace/compte", label: "Mon compte", icon: UserRound },
];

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
  const [leaving, setLeaving] = useState(false);

  async function signOut() {
    const supabase = getBrowserSupabase();
    setLeaving(true);
    await supabase?.auth.signOut();
    router.replace("/");
    router.refresh();
  }

  return (
    <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
      <div className="rounded-card border border-line bg-paper-2/60 p-4">
        <p className="text-[0.95rem] font-medium leading-tight text-ink">{name}</p>
        <p className="mt-1 text-[0.78rem] text-ink-3">
          {role === "admin"
            ? "Administrateur"
            : role === "ecole"
              ? "Abonnement école"
              : "Compte enseignant"}
        </p>
        {role === "admin" ? null : (
          <p
            className={cn(
              "mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-medium",
              active ? "bg-sage/20 text-ink" : "bg-saffron-3 text-ink",
            )}
          >
            <span
              aria-hidden="true"
              className={cn("h-1.5 w-1.5 rounded-full", active ? "bg-sage" : "bg-ochre")}
            />
            {active ? "Accès ouvert" : "En attente"}
          </p>
        )}
      </div>

      <nav aria-label="Navigation de l’espace membre" className="mt-3">
        <ul className="flex flex-row flex-wrap gap-1 lg:flex-col">
          {links.map((link) => {
            const current =
              link.href === "/espace"
                ? pathname === "/espace"
                : pathname.startsWith(link.href);
            return (
              <li key={link.href} className="shrink-0">
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "inline-flex w-full items-center gap-2.5 rounded-full px-3.5 py-2.5 text-[0.88rem] transition-colors",
                    current
                      ? "bg-ink text-paper"
                      : "text-ink-2 hover:bg-paper-2 hover:text-ink",
                  )}
                >
                  <link.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {role === "admin" ? (
          <Link
            href="/admin"
            className="mt-1 inline-flex w-full items-center gap-2.5 rounded-full px-3.5 py-2 text-[0.82rem] text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink"
          >
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            Administration
          </Link>
        ) : null}
      </nav>

      <button
        type="button"
        onClick={signOut}
        disabled={leaving}
        className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 text-[0.82rem] text-ink-3 transition-colors hover:text-ink disabled:opacity-60"
      >
        {leaving ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <LogOut className="h-4 w-4" aria-hidden="true" />
        )}
        Se déconnecter
      </button>
    </aside>
  );
}
