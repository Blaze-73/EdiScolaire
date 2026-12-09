"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { navigation, site, whatsappLink } from "@/lib/site";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [signedIn, setSignedIn] = useState(false);

  // Résolu côté navigateur : le layout reste statique et les pages marketing
  // ne deviennent pas dynamiques à cause de l'authentification.
  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) return;

    let mounted = true;
    void supabase.auth.getUser().then(({ data }) => {
      if (mounted) setSignedIn(Boolean(data.user));
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session?.user));
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <>
      <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300 ease-out-quart",
        scrolled || open
          ? "border-b border-line bg-paper"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4 md:h-20">
        <Logo size="lg" />

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex items-center rounded-full px-3.5 py-2 text-[0.9rem] transition-colors duration-200",
                      active
                        ? "text-ink"
                        : "text-ink-2 hover:bg-paper-2 hover:text-ink",
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 -bottom-0.5 h-px bg-saffron-2"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={signedIn ? "/espace" : "/connexion"}
            className="hidden items-center rounded-full px-3.5 py-2 text-[0.875rem] text-ink-2 transition-colors duration-200 hover:bg-paper-2 hover:text-ink md:inline-flex"
          >
            {signedIn ? "Mon espace" : "Connexion"}
          </Link>

          <Link
            href="/abonnement"
            className="group hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[0.8rem] font-medium text-paper transition-colors duration-200 hover:bg-sage min-[381px]:inline-flex md:hidden"
          >
            S’abonner
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <Link
            href="/abonnement"
            className="group hidden items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-[0.875rem] font-medium text-paper transition-colors duration-200 hover:bg-sage md:inline-flex"
          >
            S’abonner
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper/60 text-ink transition-colors hover:bg-paper-2 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto overscroll-contain border-t border-line bg-paper px-5 pt-6 pb-10 md:top-20 lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.045, delayChildren: 0.05 } },
              }}
              className="flex flex-col"
            >
              {navigation.map((item, index) => (
                <motion.li
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                    },
                  }}
                  className="border-b border-line-soft"
                >
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex items-baseline gap-3 py-4"
                  >
                    <span className="w-6 shrink-0 font-sans text-micro text-ink-3 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-display text-[1.9rem] leading-none tracking-[-0.03em]",
                        isActive(item.href) ? "text-ink" : "text-ink-2",
                      )}
                    >
                      {item.label}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            <div className="mt-8 space-y-3">
              <Link
                href="/abonnement"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[0.95rem] font-medium text-paper"
              >
                S’abonner
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/demande"
                className="flex w-full items-center justify-center rounded-full border border-line px-6 py-3.5 text-[0.95rem] text-ink"
              >
                Commander un livret sur mesure
              </Link>
            </div>

            <div className="mt-8 space-y-2 border-t border-line-soft pt-6 text-sm text-ink-2">
              <Link
                href={signedIn ? "/espace" : "/connexion"}
                className="flex items-center gap-2 py-1"
              >
                {signedIn ? "Mon espace" : "Connexion"}
              </Link>
              <a
                href={whatsappLink("Bonjour Ecolic, je souhaite des informations.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 py-1"
              >
                WhatsApp
              </a>
              <p className="pt-2 text-micro uppercase text-ink-3">{site.country}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
