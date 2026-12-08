import Link from "next/link";
import type { Dictionary, Locale } from "@/content";
import { hasLocale, localePrefix } from "@/content";
import { LanguageSwitch } from "./language-switch";
import { MobileNav } from "./mobile-nav";

export function SiteHeader({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const base = localePrefix(locale);
  const home = base || "/";
  const links = [
    { href: `${base || "/"}#work`, label: dict.nav.work },
    { href: `${base || "/"}#services`, label: dict.nav.services },
    { href: `${base || "/"}#about`, label: dict.nav.about },
    { href: `${base || "/"}#experience`, label: dict.nav.experience },
  ];
  const contactHref = `${base || "/"}#contact`;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/[0.06] bg-paper/80 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        {dict.nav.skip}
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link href={home} className="group flex items-baseline gap-2 text-[1.05rem] font-semibold tracking-tight text-ink">
          Adam Trabelsi
        </Link>

        <nav aria-label={dict.nav.mainLabel} className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-ink-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {hasLocale(dict.nav.switchLang) ? (
            <LanguageSwitch
              locale={locale}
              label={dict.nav.switchLabel}
              name={dict.nav.switchName}
              targetLang={dict.nav.switchLang}
            />
          ) : null}
          <a
            href={contactHref}
            className="hidden h-10 items-center rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-accent md:inline-flex"
          >
            {dict.nav.contact}
          </a>
          <MobileNav
            links={[...links, { href: contactHref, label: dict.nav.contact }]}
            menuLabel={dict.nav.menu}
            navLabel={dict.nav.mobileLabel}
            closeLabel={dict.nav.close}
          />
        </div>
      </div>
    </header>
  );
}
