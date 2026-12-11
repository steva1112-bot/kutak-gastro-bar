import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Values } from "@/components/sections/Values";
import { Offer } from "@/components/sections/Offer";
import { Bar } from "@/components/sections/Bar";
import { Gallery } from "@/components/sections/Gallery";
import { Reservation } from "@/components/sections/Reservation";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/ui/JsonLd";
import { getDictionary, type Locale } from "@/i18n/config";
import { pageMetadata, restaurantSchema } from "@/lib/seo";
import { site, telHref } from "@/content/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return pageMetadata({ locale, title: t.meta.title, description: t.meta.description });
}

export default async function HomePage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = getDictionary(locale);
  return (
    <>
      <JsonLd data={restaurantSchema(locale, t.meta.description)} />
      <Header locale={locale} t={t.nav} isHome />
      <main id="sadrzaj">
        <Hero locale={locale} t={t.hero} />
        <About locale={locale} t={t.about} />
        <Values t={t.values} />
        <Offer locale={locale} t={t.offer} />
        <Bar locale={locale} t={t.bar} />
        <Gallery locale={locale} t={t.gallery} />
        <Reservation locale={locale} t={t.reservation} />
        <Contact locale={locale} t={t.contact} />
      </main>
      <Footer locale={locale} t={t.footer} nav={t.nav} contact={t.contact} />
      <MobileBottomNav locale={locale} t={t.bottomNav} tel={telHref(site.phone)} isHome />
    </>
  );
}
