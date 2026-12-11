/**
 * JELOVNIK
 * ------------------------------------------------------------------
 * Ovde se uređuju kategorije, artikli i cene. Podaci su prepisani iz
 * zvaničnog jelovnika „Kutak insta jelovnik“ (PDF). Nakon izmene sajt
 * se ponovo build-uje (na Vercel-u automatski posle push-a).
 *
 * Polja artikla:
 *   name / description   — { sr, en }
 *   price                — cena u RSD (broj)
 *   priceLabel           — kad cena nije jedan broj, npr. "590 / 620"
 *   allergens            — ključevi iz liste ALLERGENS (unositi samo potvrđene)
 */

export type Allergen =
  | "gluten" | "crustaceans" | "eggs" | "fish" | "peanuts" | "soy" | "milk"
  | "nuts" | "celery" | "mustard" | "sesame" | "sulphites" | "lupin" | "molluscs";

export const ALLERGENS: Record<Allergen, { sr: string; en: string; code: string }> = {
  gluten: { sr: "Gluten", en: "Gluten", code: "1" },
  crustaceans: { sr: "Rakovi", en: "Crustaceans", code: "2" },
  eggs: { sr: "Jaja", en: "Eggs", code: "3" },
  fish: { sr: "Riba", en: "Fish", code: "4" },
  peanuts: { sr: "Kikiriki", en: "Peanuts", code: "5" },
  soy: { sr: "Soja", en: "Soy", code: "6" },
  milk: { sr: "Mleko", en: "Milk", code: "7" },
  nuts: { sr: "Orašasti plodovi", en: "Tree nuts", code: "8" },
  celery: { sr: "Celer", en: "Celery", code: "9" },
  mustard: { sr: "Senf", en: "Mustard", code: "10" },
  sesame: { sr: "Susam", en: "Sesame", code: "11" },
  sulphites: { sr: "Sulfiti", en: "Sulphites", code: "12" },
  lupin: { sr: "Lupina", en: "Lupin", code: "13" },
  molluscs: { sr: "Mekušci", en: "Molluscs", code: "14" },
};

export type MenuItem = {
  name: { sr: string; en: string };
  description?: { sr: string; en: string };
  /** Cena u RSD. Ako je izostavljena, cena se ne prikazuje. */
  price?: number;
  /** Tekst cene kada ima više varijanti, npr. "590 / 620" */
  priceLabel?: string;
  /** Npr. "0,33 l" ili "250 g" */
  portion?: string;
  allergens?: Allergen[];
  tags?: ("vegetarian" | "vegan" | "spicy" | "new")[];
};

export type MenuCategory = {
  id: string;
  title: { sr: string; en: string };
  note?: { sr: string; en: string };
  /** Kompaktan prikaz (dodaci, prilozi) */
  compact?: boolean;
  /** Kategorija pića — prikazuje se poruka „karta pića uskoro“ dok je prazna */
  drinks?: boolean;
  items: MenuItem[];
};

export const currency = "RSD";

const t = (sr: string, en: string) => ({ sr, en });
const i = (
  sr: string, en: string, price: number | string,
  desc?: [string, string], extra: Partial<MenuItem> = {},
): MenuItem => ({
  name: t(sr, en),
  ...(typeof price === "number" ? { price } : { priceLabel: price }),
  ...(desc ? { description: t(desc[0], desc[1]) } : {}),
  ...extra,
});

export const menu: MenuCategory[] = [
  {
    id: "dorucak",
    title: t("Doručak", "Breakfast"),
    note: t("Služimo do 12:30h", "Served until 12:30"),
    items: [
      i("Classic doručak", "Classic breakfast", 390, ["Tri jaja pripremljena po vašoj želji, poslužena sa ajvarom, kajmakom i salatom od krastavca, paradajza i paprika", "Three eggs cooked to your liking, served with ajvar, kajmak and a cucumber, tomato and pepper salad"]),
      i("Fit Pro doručak", "Fit Pro breakfast", 650, ["Sir, spanać, humus, sveže povrće", "Cheese, spinach, hummus, fresh vegetables"]),
      i("Domaći uštipci", "Homemade fritters", 650, ["Svinjska pršuta, paradajz, feta sir, kajmak, ajvar", "Pork prosciutto, tomato, feta cheese, kajmak, ajvar"]),
      i("Slatki uštipci", "Sweet fritters", 550, ["Nutella ili džem", "Nutella or jam"]),
      i("Ovsena kaša", "Porridge", "590 / 620", ["Sveže sezonsko voće, orašasti plodovi, kompot od šumskog voća, med (kravlje ili sojino mleko)", "Fresh seasonal fruit, nuts, forest fruit compote, honey (cow's or soy milk)"]),
      i("Proteinska ovsena kaša", "Protein porridge", 690, ["Sveže sezonsko voće, orašasti plodovi, kompot od šumskog voća, med, whey protein", "Fresh seasonal fruit, nuts, forest fruit compote, honey, whey protein"]),
      i("KUTAK doručak za dvoje", "KUTAK breakfast for two", 1490, ["Jaja, kobasica sa sirom, hrskava slanina, uštipci, pomfrit, pohovani sir, mix salata, kajmak, ajvar", "Eggs, cheese sausage, crispy bacon, fritters, fries, breaded cheese, mixed salad, kajmak, ajvar"]),
      i("Kremasti zalogaji", "Creamy bites", 890, ["Kremasta kajgana sa hrskavom slaninom i spanaćem na testu", "Creamy scrambled eggs with crispy bacon and spinach on pastry"]),
      i("Kroasani sa pršutom", "Prosciutto croissants", 890, ["Pršuta, aioli od svežeg bosiljka, paradajz, rukola, parmezan, balzamiko redukcija", "Prosciutto, fresh basil aioli, tomato, rocket, parmesan, balsamic reduction"]),
      i("Slatki kroasani", "Sweet croissants", 690, ["Nutella, lešnik / vanila krem, šumsko voće, listići badema", "Nutella, hazelnut / vanilla cream, forest fruits, flaked almonds"]),
    ],
  },
  {
    id: "dodaci",
    title: t("Dodaci uz jaja", "Egg add-ons"),
    compact: true,
    items: [
      i("Hrskava slanina", "Crispy bacon", 150),
      i("Roštilj kobasica", "Grill sausage", 250),
      i("Kobasica sa sirom", "Cheese sausage", 250),
      i("Svinjska pršuta", "Pork prosciutto", 200),
      i("Goveđa pršuta", "Beef prosciutto", 250),
      i("Feta sir", "Feta cheese", 150),
      i("Grilovano povrće", "Grilled vegetables", 150),
    ],
  },
  {
    id: "sendvici-tortilje",
    title: t("Sendviči / Tortilje", "Sandwiches / Tortillas"),
    items: [
      i("Cezar tortilja", "Caesar tortilla", 790, ["Mix zelenih salata, dressing, piletina, slanina, krutoni, pomfrit", "Mixed greens, dressing, chicken, bacon, croutons, fries"]),
      i("KUTAK sendvič sa dimljenom butkicom", "KUTAK smoked pork sandwich", 990, ["Dimljena butkica u BBQ sosu, kiseli krastavac, topljeni čedar sir, iceberg salata, pomfrit", "Smoked pork in BBQ sauce, pickles, melted cheddar, iceberg lettuce, fries"]),
      i("Sendvič sa piletinom", "Chicken sandwich", 890, ["Piletina, rukola, sir, paradajz, majonez sa pečenom paprikom, kačkavalj, honey mustard sos, pomfrit", "Chicken, rocket, cheese, tomato, roasted pepper mayo, kashkaval, honey mustard sauce, fries"]),
    ],
  },
  {
    id: "corbe",
    title: t("Čorbe", "Soups"),
    items: [
      i("Potaž dana", "Soup of the day", 350),
      i("Teleća krem čorba", "Cream of veal soup", 450),
    ],
  },
  {
    id: "predjela",
    title: t("Predjela", "Starters"),
    items: [
      i("Pohovani sir", "Breaded cheese", 690, ["Mozzarella, tartar sos, džem od šumskog voća, rukola", "Mozzarella, tartar sauce, forest fruit jam, rocket"]),
      i("KUTAK plata", "KUTAK platter", 1490, ["Goveđa pršuta, svinjska pršuta, kulen, svinjski vrat, mladi sir, feta sir, kajmak, ajvar, masline", "Beef and pork prosciutto, kulen, pork neck, fresh cheese, feta, kajmak, ajvar, olives"]),
      i("Pileći taquitosi", "Chicken taquitos", 790, ["Piletina u tortilji, pomfrit, tartar sos, sweet chilli", "Chicken in tortilla, fries, tartar sauce, sweet chilli"]),
    ],
  },
  {
    id: "obrok-salate",
    title: t("Obrok salate", "Main salads"),
    items: [
      i("Cezar salata", "Caesar salad", 890, ["Iceberg salata, hrskava slanina, pileći file, cheri paradajz, parmezan, cezar dressing i krutoni", "Iceberg lettuce, crispy bacon, chicken fillet, cherry tomatoes, parmesan, Caesar dressing and croutons"]),
      i("Hrskava KUTAK salata", "Crispy KUTAK salad", 990, ["Zeleni mix, hrskava piletina, cheri paradajz, citrusni dressing, nar", "Mixed greens, crispy chicken, cherry tomatoes, citrus dressing, pomegranate"]),
    ],
  },
  {
    id: "pasta-rizoto",
    title: t("Pasta / Rižoto", "Pasta / Risotto"),
    items: [
      i("Carbonara sa piletinom", "Chicken carbonara", 890, ["Taljatele, hrskava slanina, pileći file, parmezan", "Tagliatelle, crispy bacon, chicken fillet, parmesan"]),
      i("Rižoto sa piletinom", "Chicken risotto", 890, ["Šampinjoni, spanać, piletina, parmezan", "Mushrooms, spinach, chicken, parmesan"]),
      i("Taljatele bolonjez", "Tagliatelle bolognese", 890, ["Crveni sos, juneće meso, parmezan", "Tomato sauce, beef, parmesan"]),
    ],
  },
  {
    id: "glavna-jela",
    title: t("Glavna jela", "Main courses"),
    items: [
      i("Ćevapi", "Ćevapi", 1090, ["Kajmak, wedges krompir, mix zelenih salata, luk", "Kajmak, potato wedges, mixed greens, onion"]),
      i("KUTAK pljeskavica", "KUTAK pljeskavica", 1390, ["Sir, slanina, pomfrit, kajmak, mix salata, luk, grčka pita", "Cheese, bacon, fries, kajmak, mixed salad, onion, pita bread"]),
      i("Pileći štapići sa susamom", "Sesame chicken strips", 1090, ["Tartar sos, pomfrit, mix salata, pileći file", "Tartar sauce, fries, mixed salad, chicken fillet"]),
      i("Piletina u sosu od šampinjona na pireu od krompira", "Chicken in mushroom sauce on mashed potatoes", 1090, ["Pileći file, sos od šampinjona, pire krompir", "Chicken fillet, mushroom sauce, mashed potatoes"]),
      i("Zapečena svinjska butkica u kremastom sosu od sira", "Baked pork shank in creamy cheese sauce", 1350, ["Cepkana butkica sa kajmakom", "Pulled pork shank with kajmak"]),
      i("Pileća krilca u sweet chilli sosu", "Chicken wings in sweet chilli sauce", 1090, ["Krompir wedges, sriracha majonez, BBQ, susam", "Potato wedges, sriracha mayo, BBQ, sesame"]),
      i("Fit piletina", "Fit chicken", 1090, ["Pileći file, grilovano povrće i riža", "Chicken fillet, grilled vegetables and rice"]),
      i("Piletina sa mlincima", "Chicken with mlinci", 1090, ["Pileći file, mlinci, sos od sira", "Chicken fillet, mlinci flatbread, cheese sauce"]),
      i("KUTAK burger", "KUTAK burger", 1090, ["Juneće meso, čedar sir, kiseli krastavci, paradajz, iceberg salata, luk, pohovani luk", "Beef, cheddar, pickles, tomato, iceberg lettuce, onion, onion rings"]),
    ],
  },
  {
    id: "prilog-salate",
    title: t("Prilog salate", "Side salads"),
    compact: true,
    items: [
      i("Šopska salata", "Shopska salad", 390),
      i("Paradajz sir", "Tomato & cheese", 350),
      i("Kupus", "Cabbage salad", 350),
      i("Grčka salata", "Greek salad", 390),
      i("Tarator", "Tarator", 350),
    ],
  },
  {
    id: "prilozi",
    title: t("Prilozi", "Sides"),
    compact: true,
    items: [
      i("Wedges krompir", "Potato wedges", 350),
      i("Pire krompir", "Mashed potatoes", 350),
      i("Pomfrit", "Fries", 350),
      i("Pohovani luk", "Onion rings", 280),
      i("Grilovano povrće", "Grilled vegetables", 350),
    ],
  },
  {
    id: "deserti",
    title: t("Deserti", "Desserts"),
    items: [
      i("Trakaste palačinke", "Pancake strips", 590, ["Sladoled od vanile, Nutella, banana, plazma / vanila krem sa šumskim voćem", "Vanilla ice cream, Nutella, banana, Plazma biscuit / vanilla cream with forest fruits"]),
      i("Domaći trileće", "Homemade tres leches", 550),
      i("Voćni tart sa sladoledom", "Fruit tart with ice cream", 550),
      i("Cimet rolnice", "Cinnamon rolls", 320),
    ],
  },
  { id: "kafa", title: t("Kafa", "Coffee"), drinks: true, items: [] },
  { id: "kokteli", title: t("Kokteli", "Cocktails"), drinks: true, items: [] },
  { id: "vina", title: t("Vina", "Wines"), drinks: true, items: [] },
  { id: "osvezavajuca-pica", title: t("Osvežavajuća pića", "Soft drinks"), drinks: true, items: [] },
];

export function formatPrice(price: number, locale: "sr" | "en") {
  return new Intl.NumberFormat(locale === "sr" ? "sr-Latn-RS" : "en-GB", { maximumFractionDigits: 0 }).format(price) + " " + currency;
}

/**
 * GALERIJA JELA (strana Jelovnik)
 * Fotografije jela sa nazivima. Dodajte novu stavku kada dobijete fotografiju.
 */
const G = "/images/jelovnik/";
export const dishGallery: { src: string; name: { sr: string; en: string } }[] = [
  { src: `${G}dorucak-za-dvoje.webp`, name: t("KUTAK doručak za dvoje", "KUTAK breakfast for two") },
  { src: `${G}cevapi.webp`, name: t("Ćevapi", "Ćevapi") },
  { src: `${G}hrskava-kutak-salata.webp`, name: t("Hrskava KUTAK salata", "Crispy KUTAK salad") },
  { src: `${G}kutak-burger.webp`, name: t("KUTAK burger", "KUTAK burger") },
  { src: `${G}svinjska-butkica.webp`, name: t("Zapečena svinjska butkica u kremastom sosu od sira", "Baked pork shank in creamy cheese sauce") },
  { src: `${G}cezar-salata.webp`, name: t("Cezar salata", "Caesar salad") },
  { src: `${G}cezar-tortilja.webp`, name: t("Cezar tortilja", "Caesar tortilla") },
  { src: `${G}domaci-ustipci.webp`, name: t("Domaći uštipci", "Homemade fritters") },
  { src: `${G}slatki-ustipci.webp`, name: t("Slatki uštipci", "Sweet fritters") },
  { src: "/images/lokal/vocni-tart.webp", name: t("Voćni tart sa sladoledom", "Fruit tart with ice cream") },
  { src: `${G}corba.webp`, name: t("Čorba", "Soup") },
  { src: `${G}classic-slanina.webp`, name: t("Classic doručak sa hrskavom slaninom", "Classic breakfast with crispy bacon") },
  { src: `${G}classic-kobasica.webp`, name: t("Classic doručak sa roštilj kobasicom", "Classic breakfast with grill sausage") },
  { src: `${G}classic-kobasica-sir.webp`, name: t("Classic doručak sa kobasicom sa sirom", "Classic breakfast with cheese sausage") },
  { src: `${G}classic-svinjska-prsuta.webp`, name: t("Classic doručak sa svinjskom pršutom", "Classic breakfast with pork prosciutto") },
  { src: `${G}classic-govedja-prsuta.webp`, name: t("Classic doručak sa goveđom pršutom", "Classic breakfast with beef prosciutto") },
  { src: `${G}classic-grilovano-povrce.webp`, name: t("Classic doručak sa grilovanim povrćem", "Classic breakfast with grilled vegetables") },
];
