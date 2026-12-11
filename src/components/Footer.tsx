import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Logo } from "./ui/Logo";
import { Wave } from "./ui/Wave";
import { FacebookIcon, InstagramIcon } from "./ui/SocialIcons";
import { site, telHref } from "@/content/site";
import type { Dict, Locale } from "@/i18n/config";
import { withBase } from "@/lib/base";

export function Footer({ locale, t, nav, contact }: { locale: Locale; t: Dict["footer"]; nav: Dict["nav"]; contact: Dict["contact"] }) {
  const base = withBase(`/${locale}`);
  const links = [
    { label: nav.home, href: base },
    { label: nav.about, href: `${base}#o-nama` },
    { label: nav.menu, href: `${base}/jelovnik` },
    { label: nav.bar, href: `${base}#bar` },
    { label: nav.gallery, href: `${base}#galerija` },
    { label: nav.contact, href: `${base}#kontakt` },
    { label: nav.reserve, href: `${base}#rezervacija` },
  ];
  const tel = telHref(site.phone);
  const soon = <span className="italic text-warm-white/40">{contact.soon}</span>;
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-forest-deep pb-[calc(7rem+env(safe-area-inset-bottom))] text-warm-white lg:pb-10">
      <div className="absolute inset-x-0 top-0 -translate-y-[calc(100%-1px)]">
        <Wave fill="var(--color-forest-deep)" />
      </div>
      <div aria-hidden className="grain absolute inset-0" />
      <div className="container-lux relative">
        <div className="flex flex-col items-center border-b border-gold/15 py-16 text-center sm:py-20">
          <Logo className="w-[180px] sm:w-[220px]" />
          <p className="display mt-10 text-4xl sm:text-5xl lg:text-6xl">
            {t.tagline} <span className="text-gold">KUTAK.</span>
          </p>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label={t.nav}>
            <h3 className="eyebrow !text-[0.65rem] text-gold">{t.nav}</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-warm-white/75 sm:grid-cols-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline transition-colors hover:text-warm-white">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="eyebrow !text-[0.65rem] text-gold">{t.contact}</h3>
            <ul className="mt-5 space-y-3 text-sm text-warm-white/75">
              <li>{site.streetAddress ?? soon}{site.streetAddress ? `, ${site.city}` : <>, {site.city}</>}</li>
              <li>{tel ? <a href={tel} className="link-underline hover:text-warm-white">{site.phone}</a> : soon}</li>
              <li>{site.email ? <a href={`mailto:${site.email}`} className="link-underline hover:text-warm-white">{site.email}</a> : soon}</li>
            </ul>
          </div>
          <div>
            <h3 className="eyebrow !text-[0.65rem] text-gold">{contact.hours}</h3>
            <ul className="mt-5 space-y-2 text-sm text-warm-white/75">
              {site.openingHours.length
                ? site.openingHours.map((h) => (
                    <li key={h.days.sr} className="flex justify-between gap-4"><span>{h.days[locale]}</span><span className="tabular-nums">{h.hours}</span></li>
                  ))
                : <li>{soon}</li>}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow !text-[0.65rem] text-gold">{t.follow}</h3>
            <div className="mt-5 flex gap-3">
              {[
                { href: site.instagram, Icon: InstagramIcon, name: "Instagram" },
                { href: site.facebook, Icon: FacebookIcon, name: "Facebook" },
              ].map(({ href, Icon, name }) =>
                href ? (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="flex h-11 w-11 items-center justify-center rounded-full border border-warm-white/20 transition-colors hover:border-gold hover:text-gold">
                    <Icon className="h-5 w-5" />
                  </a>
                ) : (
                  <span key={name} title={`${name} — ${contact.soon}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-warm-white/10 text-warm-white/30">
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{`${name} — ${contact.soon}`}</span>
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-gold/15 py-8 text-xs text-warm-white/50 sm:flex-row">
          <p>© {year} {site.name}. {t.rights}</p>
          <div className="flex items-center gap-6">
            <Link href={`/${locale}/privatnost`} className="link-underline hover:text-warm-white">{t.privacy}</Link>
            <a href="#top" aria-label={t.backToTop} className="flex h-9 w-9 items-center justify-center rounded-full border border-warm-white/20 transition-colors hover:border-gold hover:text-gold">
              <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
