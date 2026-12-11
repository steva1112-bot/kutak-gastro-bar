/**
 * OSNOVNI PODACI O LOKALU
 * ------------------------------------------------------------------
 * Ovde unesite tačne podatke. Sva polja koja su `null` prikazuju se na
 * sajtu kao „Podatak uskoro“ i NE ulaze u SEO / Schema.org podatke.
 * Ništa od ovoga nije izmišljeno — popunite kada podaci budu potvrđeni.
 */

export type OpeningHours = {
  /** npr. "Ponedeljak – Petak" / "Monday – Friday" */
  days: { sr: string; en: string };
  /** npr. "08:00 – 23:00" */
  hours: string;
  /** Schema.org dani, npr. ["Monday","Tuesday"] */
  schemaDays: string[];
  opens: string;
  closes: string;
};

export const site = {
  name: "KUTAK Gastro Bar",
  shortName: "KUTAK",
  city: "Novi Sad",
  country: "RS",

  /** Ulica i broj, npr. "Ulica 1" */
  streetAddress: "Bulevar cara Lazara 19" as string | null,
  postalCode: null as string | null,

  /** Telefon u međunarodnom formatu, npr. "+381 21 000 000" */
  phone: "066 5665 792" as string | null,
  email: null as string | null,

  /** Pun link ka Google Maps lokaciji (Share → Copy link) */
  googleMapsUrl: null as string | null,
  /** Geografske koordinate (opciono, za tačnu navigaciju) */
  geo: null as { lat: number; lng: number } | null,

  instagram: "https://www.instagram.com/kutak.gastrobar/" as string | null,
  facebook: null as string | null,

  /** Radno vreme — ostavite prazan niz dok ne bude potvrđeno */
  openingHours: [
    { days: { sr: "Ponedeljak – Petak", en: "Monday – Friday" }, hours: "08:00 – 23:00", schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "23:00" },
    { days: { sr: "Subota", en: "Saturday" }, hours: "08:00 – 00:00", schemaDays: ["Saturday"], opens: "08:00", closes: "23:59" },
    { days: { sr: "Nedelja", en: "Sunday" }, hours: "08:00 – 23:00", schemaDays: ["Sunday"], opens: "08:00", closes: "23:00" },
  ] as OpeningHours[],

  /** Kuhinja za Schema.org (popunite kada bude potvrđeno) */
  servesCuisine: [] as string[],
};

export function telHref(phone: string | null) {
  if (!phone) return null;
  let n = phone.replace(/[^\d+]/g, "");
  if (n.startsWith("0")) n = "+381" + n.slice(1); // domaći format → međunarodni
  return `tel:${n}`;
}

export function directionsHref() {
  if (site.geo) {
    return `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;
  }
  if (site.streetAddress) {
    const q = encodeURIComponent(`${site.streetAddress}, ${site.city}`);
    return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  }
  return site.googleMapsUrl;
}

export function mapEmbedSrc() {
  if (site.geo) return `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=16&output=embed`;
  if (site.streetAddress) {
    const q = encodeURIComponent(`${site.streetAddress}, ${site.city}`);
    return `https://www.google.com/maps?q=${q}&z=16&output=embed`;
  }
  return null;
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
