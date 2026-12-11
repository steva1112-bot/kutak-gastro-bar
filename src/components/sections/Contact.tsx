import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { Botanical } from "../ui/Botanical";
import { FacebookIcon, InstagramIcon } from "../ui/SocialIcons";
import { directionsHref, mapEmbedSrc, site, telHref } from "@/content/site";
import type { Dict, Locale } from "@/i18n/config";

export function Contact({ locale, t }: { locale: Locale; t: Dict["contact"] }) {
  const tel = telHref(site.phone);
  const dir = directionsHref();
  const embed = mapEmbedSrc();
  const soon = <span className="italic text-ink-soft/60">{t.soon}</span>;

  const rows = [
    {
      icon: MapPin,
      label: t.address,
      value: site.streetAddress ? (
        <>
          {site.streetAddress}
          <br />
          {site.postalCode ? `${site.postalCode} ` : ""}
          {site.city}
        </>
      ) : (
        <>
          {soon}
          <br />
          {site.city}
        </>
      ),
    },
    { icon: Phone, label: t.phone, value: tel ? <a href={tel} className="link-underline">{site.phone}</a> : soon },
    { icon: Mail, label: t.email, value: site.email ? <a href={`mailto:${site.email}`} className="link-underline">{site.email}</a> : soon },
    {
      icon: Clock,
      label: t.hours,
      value: site.openingHours.length ? (
        <dl className="space-y-1">
          {site.openingHours.map((h) => (
            <div key={h.days.sr} className="flex justify-between gap-6">
              <dt>{h.days[locale]}</dt>
              <dd className="tabular-nums">{h.hours}</dd>
            </div>
          ))}
        </dl>
      ) : (
        soon
      ),
    },
  ];

  return (
    <section id="kontakt" aria-labelledby="kontakt-naslov" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <Botanical className="pointer-events-none absolute -left-10 top-24 w-44 text-gold/35" />
      <div className="container-lux relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="kontakt-naslov" eyebrow={t.eyebrow} title={t.title} />
          <ul className="mt-12 divide-y divide-forest/10 border-y border-forest/10">
            {rows.map((r, i) => (
              <Reveal as="li" key={r.label} delay={i * 0.07} className="flex gap-5 py-5">
                <r.icon aria-hidden strokeWidth={1.1} className="mt-0.5 h-6 w-6 shrink-0 text-gold-dark" />
                <div className="flex-1">
                  <p className="eyebrow !text-[0.62rem] text-forest/70">{r.label}</p>
                  <div className="mt-1.5 text-[1.02rem] text-ink">{r.value}</div>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-6">
            {dir ? (
              <a href={dir} target="_blank" rel="noopener noreferrer" className="btn-gold">
                <Navigation aria-hidden className="h-4 w-4" strokeWidth={1.5} />
                {t.directions}
              </a>
            ) : (
              <span className="btn cursor-not-allowed border border-forest/20 text-forest/40" aria-disabled="true" title={t.soon}>
                <Navigation aria-hidden className="h-4 w-4" strokeWidth={1.5} />
                {t.directions}
              </span>
            )}
            <div className="flex items-center gap-3" aria-label={t.social}>
              {[
                { href: site.instagram, Icon: InstagramIcon, name: "Instagram" },
                { href: site.facebook, Icon: FacebookIcon, name: "Facebook" },
              ].map(({ href, Icon, name }) =>
                href ? (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/25 text-forest transition-colors hover:border-gold hover:bg-gold hover:text-forest-deep">
                    <Icon className="h-5 w-5" />
                  </a>
                ) : (
                  <span key={name} title={`${name} — ${t.soon}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 text-forest/35">
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{`${name} — ${t.soon}`}</span>
                  </span>
                ),
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative h-[380px] overflow-hidden border border-forest/10 bg-cream-dark sm:h-[480px] lg:h-full lg:min-h-[560px]">
            {embed ? (
              <iframe
                title={t.mapTitle}
                src={embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale-[0.4] sepia-[0.15]"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-10 text-center" style={{ background: "radial-gradient(70% 70% at 50% 40%, rgba(198,163,109,0.18), transparent 70%), repeating-linear-gradient(0deg, transparent 0 46px, rgba(16,40,30,0.05) 46px 47px), repeating-linear-gradient(90deg, transparent 0 46px, rgba(16,40,30,0.05) 46px 47px)" }}>
                <MapPin aria-hidden strokeWidth={1} className="h-12 w-12 text-gold-dark" />
                <p className="font-serif text-2xl text-forest">{site.city}</p>
                <p className="max-w-xs text-sm text-ink-soft">{t.mapSoon}</p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
