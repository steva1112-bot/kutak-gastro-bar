/**
 * FOTOGRAFIJE
 * ------------------------------------------------------------------
 * Originalne fotografije su u /public/images/ (WebP). Da zamenite
 * fotografiju, stavite novi fajl u tu fasciklu i promenite putanju.
 * Kada je `src` null, sajt prikazuje elegantno privremeno polje sa
 * nazivom fotografije koja treba da stoji na tom mestu.
 *
 * Next.js automatski generiše AVIF/WebP verzije u više veličina i
 * učitava ih lenjo (lazy loading), osim naslovne fotografije.
 */

export type SiteImage = {
  src: string | null;
  alt: { sr: string; en: string };
};

const img = (src: string | null, sr: string, en: string): SiteImage => ({ src, alt: { sr, en } });

const L = "/images/lokal/";
const J = "/images/jelovnik/";

export const images = {
  hero: img(`${L}kutak-kafa-hero.webp`, "Kapućino u KUTAK šolji na drvenom poslužavniku, uz cveće i sveću", "Cappuccino in a KUTAK cup on a wooden tray, with flowers and candlelight"),
  about: img(`${L}kutak-terasa.webp`, "Terasa KUTAK Gastro Bara sa zelenim stolicama, biljkama i toplim svetlom", "KUTAK Gastro Bar terrace with green chairs, plants and warm light"),
  reservation: img(`${L}kutak-terasa.webp`, "Ambijent KUTAK Gastro Bara", "KUTAK Gastro Bar ambience"),

  // Gastro ponuda — kategorije
  breakfast: img(`${J}dorucak-za-dvoje.webp`, "KUTAK doručak za dvoje", "KUTAK breakfast for two"),
  mains: img(`${J}cevapi.webp`, "Ćevapi sa kajmakom i wedges krompirom", "Ćevapi with kajmak and potato wedges"),
  pastaSalads: img(`${J}hrskava-kutak-salata.webp`, "Hrskava KUTAK salata", "Crispy KUTAK salad"),
  burgers: img(`${J}kutak-burger.webp`, "KUTAK burger sa pomfritom", "KUTAK burger with fries"),
  desserts: img(`${L}vocni-tart.webp`, "Voćni tart sa sladoledom", "Fruit tart with ice cream"),
  coffeeDrinks: img(`${L}kafa-dzezva.webp`, "Domaća kafa iz džezve i cimet rolnica", "Coffee poured from a džezva with a cinnamon roll"),

  // Bar
  barMain: img(`${L}kafa-dzezva.webp`, "Kafa iz džezve uz cimet rolnicu", "Coffee from a džezva with a cinnamon roll"),
  barCoffee: img(`${L}kutak-osoblje-kafa.webp`, "Kapućino u KUTKU", "Cappuccino at KUTAK"),
  barWine: img(null, "Kokteli", "Cocktails"),

  // Galerija
  gallery: {
    heroCoffee: img(`${L}kutak-kafa-hero.webp`, "Kapućino u KUTKU", "Cappuccino at KUTAK"),
    terrace: img(`${L}kutak-terasa.webp`, "Terasa", "Terrace"),
    spread: img(`${L}kutak-trpeza.webp`, "KUTAK trpeza", "The KUTAK table"),
    staff: img(`${L}kutak-osoblje-kafa.webp`, "Kafa u KUTKU", "Coffee at KUTAK"),
    breakfastForTwo: img(`${J}dorucak-za-dvoje.webp`, "Doručak za dvoje", "Breakfast for two"),
    caesar: img(`${J}cezar-salata.webp`, "Cezar salata", "Caesar salad"),
    coffee: img(`${L}kafa-dzezva.webp`, "Domaća kafa", "Traditional coffee"),
    porkShank: img(`${J}svinjska-butkica.webp`, "Zapečena svinjska butkica u kremastom sosu od sira", "Baked pork shank in creamy cheese sauce"),
    burger: img(`${J}kutak-burger.webp`, "KUTAK burger", "KUTAK burger"),
    cevapi: img(`${J}cevapi.webp`, "Ćevapi", "Ćevapi"),
    sweetUstipci: img(`${J}slatki-ustipci.webp`, "Slatki uštipci", "Sweet fritters"),
    tortilla: img(`${J}cezar-tortilja.webp`, "Cezar tortilja", "Caesar tortilla"),
    crispySalad: img(`${J}hrskava-kutak-salata.webp`, "Hrskava KUTAK salata", "Crispy KUTAK salad"),
    soup: img(`${J}corba.webp`, "Čorba", "Soup"),
  },
} as const;

/** Raspored galerije (redosled i proporcije polja u masonry mreži). */
export const galleryLayout: { key: keyof typeof images.gallery; ratio: "tall" | "wide" | "square" }[] = [
  { key: "terrace", ratio: "wide" },
  { key: "heroCoffee", ratio: "square" },
  { key: "staff", ratio: "tall" },
  { key: "spread", ratio: "wide" },
  { key: "breakfastForTwo", ratio: "square" },
  { key: "coffee", ratio: "tall" },
  { key: "caesar", ratio: "square" },
  { key: "porkShank", ratio: "square" },
  { key: "burger", ratio: "tall" },
  { key: "cevapi", ratio: "square" },
  { key: "sweetUstipci", ratio: "square" },
  { key: "tortilla", ratio: "wide" },
  { key: "crispySalad", ratio: "square" },
  { key: "soup", ratio: "square" },
];
