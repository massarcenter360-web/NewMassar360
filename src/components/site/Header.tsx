import { Menu, X } from "lucide-react";
import { useState } from "react";

import markAsset from "@/assets/massar-logo-mark.png.asset.json";
import { useLanguage } from "@/lib/i18n/language-context";
import { LANGUAGE_CODES, languages } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

export function Header() {
  const { t, lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#pillars", label: t.nav.pillars },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <img
            src={markAsset.url}
            alt=""
            width={400}
            height={385}
            className="h-12 w-auto shrink-0"
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-bold text-navy">
              {t.brand.name}
            </span>
            <span className="hidden truncate text-xs text-muted-foreground sm:block">
              {t.brand.tagline}
            </span>
          </span>
        </a>

        <nav aria-label={t.nav.menu} className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-sm font-semibold text-navy/80 transition-colors hover:text-teal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={t.nav.language}
            className="flex items-center rounded-full border border-border bg-card p-0.5"
          >
            {LANGUAGE_CODES.map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                title={languages[code].label}
                aria-label={languages[code].label}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-bold tracking-wide transition-colors",
                  lang === code
                    ? "bg-navy text-primary-foreground"
                    : "text-muted-foreground hover:text-navy",
                )}
              >
                {languages[code].short}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={t.nav.menu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="rounded-md p-2 text-navy md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label={t.nav.menu} className="border-t border-border bg-background md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm font-semibold text-navy"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
