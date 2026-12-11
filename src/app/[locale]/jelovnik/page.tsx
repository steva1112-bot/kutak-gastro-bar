import type { Metadata } from "next";
import { ArrowLeft, Bike } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Reveal } from "@/components/ui/Reveal";
import { Botanical } from "@/components/ui/Botanical";
import { JsonLd } from "@/components/ui/JsonLd";
import { ALLERGENS, currency, dishGallery, formatPrice, menu, type Allergen, type MenuItem } from "@/content/menu";
import { DishGallery } from "@/components/DishGallery";
import { site, siteUrl, telHref } from "@/content/site";
import { getDictionary, type Locale } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { withBase } from "@/lib/base";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, title: t.meta.menuTitle, description: t.meta.menuDescription, path: "/jelovnik" });
}

export default async function MenuPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  const m = t.menuPage;
  const usedAllergens = new Set<Allergen>(menu.flatMap((c) => c.items.flatMap((i) => i.allergens ?? [])));
  const hasItems = menu.some((c) => c.items.length > 0);
  const tel = telHref(site.phone);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: t.meta.menuTitle,
    url: `${siteUrl}/${locale}/jelovnik`,
    inLanguage: locale,
    hasMenuSection: menu
      .filter((c) => c.items.length)
      .map((c) => ({
        "@type": "MenuSection",
        name: c.title[locale],
        hasMenuItem: c.items.map((i) => ({
          "@type": "MenuItem",
          name: i.name[locale],
          ...(i.description ? { description: i.description[locale] } : {}),
          ...(i.price != null ? { offers: { "@type": "Offer", price: i.price, priceCurrency: "RSD" } } : {}),
        })),
      })),
  };

  return (
    <>
      {hasItems && <JsonLd data={schema} />}
      <Header locale={locale} t={t.nav} />
      <main id="sadrzaj" className="bg-cream">
        {/* Uvod */}
        <section className="relative overflow-hidden bg-forest-deep pb-20 pt-36 text-warm-white sm:pb-24 sm:pt-44">
          <div aria-hidden className="grain absolute inset-0" />
          <Botanical flip className="pointer-events-none absolute -right-6 top-24 w-40 text-gold/25 sm:w-56" />
          <div className="container-lux relative">
            <a href={withBase(`/${locale}`)} className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-warm-white/60 transition-colors hover:text-gold">
              <ArrowLeft aria-hidden className="h-4 w-4" strokeWidth={1.5} /> {m.back}
            </a>
            <Reveal>
              <p className="eyebrow mt-10 flex items-center gap-4 text-gold">
                {m.eyebrow}
                <span aria-hidden className="h-px w-16 bg-gold/70" />
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="display mt-5 text-5xl sm:text-7xl">{m.title}</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-lg font-serif text-xl italic text-warm-white/75">{m.intro}</p>
            </Reveal>
          </div>
        </section>

        <DishGallery
          locale={locale}
          eyebrow={m.galleryEyebrow}
          title={m.galleryTitle}
          items={dishGallery}
          labels={{ open: t.gallery.open, close: t.gallery.close, prev: t.gallery.prev, next: t.gallery.next, counter: t.gallery.counter }}
        />

        {/* Kategorije — lepljiva traka */}
        <nav aria-label={m.categories} className="sticky top-[62px] z-30 border-b border-forest/10 bg-cream/95 backdrop-blur-md lg:top-[70px]">
          <ul className="container-lux flex gap-7 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {menu.map((c) => (
              <li key={c.id} className="shrink-0">
                <a href={`#${c.id}`} className="link-underline text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-forest/80 transition-colors hover:text-forest">
                  {c.title[locale]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-lux grid gap-16 py-16 sm:py-20 lg:grid-cols-12">
          <div className="space-y-20 lg:col-span-8">
            {menu.map((c, ci) => (
              <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`} className="scroll-mt-40">
                <Reveal>
                  <div className="flex items-baseline gap-5 border-b border-gold/50 pb-4">
                    <span className="font-serif text-lg italic text-gold-dark">{String(ci + 1).padStart(2, "0")}</span>
                    <h2 id={`${c.id}-h`} className="display text-4xl text-ink sm:text-5xl">{c.title[locale]}</h2>
                  </div>
                </Reveal>
                {c.note && <p className="mt-4 text-sm italic text-ink-soft">{c.note[locale]}</p>}
                {c.items.length ? (
                  c.compact ? (
                    <ul className="mt-6 grid gap-x-10 gap-y-1 sm:grid-cols-2">
                      {c.items.map((it) => (
                        <li key={it.name.sr} className="flex items-center gap-3 border-b border-forest/10 py-3">
                          <span className="font-serif text-lg text-ink">
                            {it.name[locale]}
                          </span>
                          <span aria-hidden className="mx-1 flex-1 translate-y-[-4px] border-b border-dotted border-forest/25" />
                          <Price item={it} locale={locale} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                  <ul className="mt-6 divide-y divide-forest/10">
                    {c.items.map((it) => (
                      <li key={it.name.sr} className="flex gap-4 py-5 sm:gap-6">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-3">
                            <h3 className="font-serif text-[1.35rem] leading-snug text-ink sm:text-[1.45rem]">
                              {it.name[locale]}
                            </h3>
                            {it.tags?.map((tag) => (
                              <span key={tag} className="rounded-[2px] border border-gold/60 px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                                {m.tags[tag]}
                              </span>
                            ))}
                            <span aria-hidden className="mx-1 hidden flex-1 translate-y-[-4px] border-b border-dotted border-forest/25 sm:block" />
                            <span className="ml-auto sm:ml-0"><Price item={it} locale={locale} /></span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm leading-relaxed text-ink-soft">
                            {it.description && <p className="max-w-xl">{it.description[locale]}</p>}
                            <div className="flex items-center gap-3">
                              {it.portion && <span>{it.portion}</span>}
                              {it.allergens?.length ? (
                                <span className="text-xs text-gold-dark" aria-label={`${m.allergens}: ${it.allergens.map((a) => ALLERGENS[a][locale]).join(", ")}`}>
                                  {it.allergens.map((a) => ALLERGENS[a].code).join(", ")}
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  )
                ) : (
                  <p className="mt-6 border border-dashed border-gold/50 bg-warm-white/60 px-6 py-8 text-center font-serif text-lg italic text-ink-soft">
                    {c.drinks ? m.drinksSoon : m.empty}
                  </p>
                )}
              </section>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-40">
              <div className="border border-forest/10 bg-warm-white p-7">
                <h2 className="eyebrow !text-[0.65rem] text-forest">{m.notes}</h2>
                <p className="mt-4 text-sm text-ink-soft">{m.pricesNote}</p>
                {usedAllergens.size > 0 && (
                  <>
                    <h3 className="eyebrow mt-6 border-t border-forest/10 pt-5 !text-[0.65rem] text-forest">{m.allergens}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">{m.allergenNote}</p>
                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
                      {(Object.keys(ALLERGENS) as Allergen[]).filter((a) => usedAllergens.has(a)).map((a) => (
                        <li key={a}>
                          <span className="mr-2 inline-block w-5 font-semibold tabular-nums text-gold-dark">{ALLERGENS[a].code}</span>
                          {ALLERGENS[a][locale]}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {tel && (
                  <a href={tel} className="mt-6 flex items-center gap-3 border-t border-forest/10 pt-5 text-forest transition-colors hover:text-gold-dark">
                    <Bike aria-hidden className="h-5 w-5 text-gold-dark" strokeWidth={1.4} />
                    <span>
                      <span className="eyebrow block !text-[0.6rem] text-forest/70">{m.delivery}</span>
                      <span className="font-serif text-xl">{site.phone}</span>
                    </span>
                  </a>
                )}
              </div>
              <a href={withBase(`/${locale}#rezervacija`)} className="btn-gold w-full">{t.nav.reserve}</a>
            </div>
          </aside>
        </div>
      </main>
      <Footer locale={locale} t={t.footer} nav={t.nav} contact={t.contact} />
      <MobileBottomNav locale={locale} t={t.bottomNav} tel={telHref(site.phone)} />
    </>
  );
}

function Price({ item, locale }: { item: MenuItem; locale: Locale }) {
  if (item.price != null) return <span className="shrink-0 font-semibold tabular-nums text-forest">{formatPrice(item.price, locale)}</span>;
  if (item.priceLabel) return <span className="shrink-0 whitespace-nowrap font-semibold tabular-nums text-forest">{item.priceLabel} {currency}</span>;
  return null;
}

