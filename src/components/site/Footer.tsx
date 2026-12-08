import whiteMarkAsset from "@/assets/massar-logo-mark-white.png.asset.json";
import { useLanguage } from "@/lib/i18n/language-context";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/i18n/translations";

export function Footer() {
  const { t } = useLanguage();
  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#pillars", label: t.nav.pillars },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex gap-4">
          <img
            src={whiteMarkAsset.url}
            alt=""
            width={400}
            height={385}
            loading="lazy"
            className="h-16 w-auto shrink-0"
          />
          <div className="min-w-0">
            <p className="font-display text-lg leading-snug font-bold">{t.brand.fullName}</p>
            <p className="mt-2 text-sm text-primary-foreground/70">{t.brand.slogan}</p>
          </div>
        </div>
        <ul className="space-y-3 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-primary-foreground/80 hover:text-gold">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="text-sm text-primary-foreground/80">
          <p className="leading-relaxed">{t.contact.address}</p>
          <a href={PHONE_TEL} dir="ltr" className="mt-3 inline-block font-bold hover:text-gold">
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-primary-foreground/60">
          © <span dir="ltr">2026</span> {t.brand.fullName}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
