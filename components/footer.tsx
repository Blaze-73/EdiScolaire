import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { contacts, footerNavigation, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="grain relative mt-24 overflow-hidden bg-night text-cream">
      <div className="h-1 w-full bg-saffron" aria-hidden="true" />

      <div className="shell grid gap-12 pt-16 pb-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5 lg:col-span-4">
          <Logo inverted />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-cream/70">
            Écrit pour la classe, avec celles et ceux qui la font vivre.
          </p>

          <address className="mt-8 space-y-3 text-[0.9rem] not-italic text-cream/75">
            {contacts.map((contact) => (
              <a
                key={contact.phone}
                href={contact.href}
                className="flex items-start gap-3 hover:text-cream"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                <span>
                  {contact.phone}
                  <span className="block text-[0.75rem] text-cream/45">{contact.label}</span>
                </span>
              </a>
            ))}
            <a href={`mailto:${site.email}`} className="flex items-start gap-3 hover:text-cream">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
              <span>{site.email}</span>
            </a>
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
              <span>{site.country}</span>
            </p>
          </address>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 md:col-start-6 lg:col-span-8">
          {footerNavigation.map((group) => (
            <div key={group.title}>
              <h2 className="text-micro uppercase text-cream/45">{group.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[0.9rem] text-cream/80 transition-colors hover:text-saffron"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="shell">
        <p
          aria-hidden="true"
          className="pointer-events-none -mb-3 select-none font-display text-[15vw] leading-[0.8] font-semibold tracking-[-0.05em] text-cream/[0.06] lg:-mb-6"
        >
          Ecolic
        </p>
      </div>

      <div className="border-t border-cream/12">
        <div className="shell flex flex-col gap-3 py-6 text-[0.78rem] text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Tous droits réservés.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li>
              <Link href="/mentions-legales" className="hover:text-cream">
                Mentions légales
              </Link>
            </li>
            <li>
              <Link href="/cgv" className="hover:text-cream">
                CGV
              </Link>
            </li>
            <li>
              <Link href="/confidentialite" className="hover:text-cream">
                Confidentialité
              </Link>
            </li>
            <li className="text-cream/35">Conçu pour la classe</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
