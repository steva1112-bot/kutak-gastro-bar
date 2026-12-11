import type { Metadata } from "next";
import { images } from "@/content/images";
import { site, siteUrl, telHref } from "@/content/site";
import type { Locale } from "@/i18n/config";

export function pageMetadata({
  locale,
  title,
  description,
  path = "",
}: {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${siteUrl}/${locale}${path}`;
  const og = `${siteUrl}${images.hero.src ?? "/images/logo-kutak.png"}`;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "sr-RS": `${siteUrl}/sr${path}`, en: `${siteUrl}/en${path}`, "x-default": `${siteUrl}/sr${path}` },
    },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title,
      description,
      locale: locale === "sr" ? "sr_RS" : "en_US",
      alternateLocale: locale === "sr" ? ["en_US"] : ["sr_RS"],
      images: [{ url: og, alt: images.hero.alt[locale] }],
    },
    twitter: { card: "summary_large_image", title, description, images: [og] },
    robots: { index: true, follow: true },
  };
}

/** Schema.org Restaurant — uključuje samo podatke koji su potvrđeni u site.ts */
export function restaurantSchema(locale: Locale, description: string) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: site.name,
    description,
    url: `${siteUrl}/${locale}`,
    logo: `${siteUrl}/images/logo-kutak.png`,
    image: images.hero.src ? [`${siteUrl}${images.hero.src}`] : undefined,
    hasMenu: `${siteUrl}/${locale}/jelovnik`,
    acceptsReservations: true,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: site.country,
      ...(site.streetAddress ? { streetAddress: site.streetAddress } : {}),
      ...(site.postalCode ? { postalCode: site.postalCode } : {}),
    },
  };
  if (site.phone) data.telephone = telHref(site.phone)!.replace("tel:", "");
  if (site.email) data.email = site.email;
  if (site.geo) data.geo = { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng };
  if (site.servesCuisine.length) data.servesCuisine = site.servesCuisine;
  if (site.openingHours.length)
    data.openingHoursSpecification = site.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.schemaDays,
      opens: h.opens,
      closes: h.closes,
    }));
  const sameAs = [site.instagram, site.facebook].filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  if (site.googleMapsUrl) data.hasMap = site.googleMapsUrl;
  return JSON.parse(JSON.stringify(data));
}
