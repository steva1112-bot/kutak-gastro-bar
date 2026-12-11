# KUTAK Gastro Bar — sajt

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide

## Pokretanje lokalno

```bash
npm install
cp .env.example .env.local   # popunite po potrebi
npm run dev                  # http://localhost:3000  (preusmerava na /sr)
```

Produkcija: `npm run build && npm start`.

## Gde se šta menja

| Šta | Fajl |
|---|---|
| Adresa, telefon, email, radno vreme, Instagram, Facebook, Google Maps, koordinate | `src/content/site.ts` |
| Jelovnik: kategorije, artikli, opisi, cene (RSD), alergeni | `src/content/menu.ts` |
| Fotografije (koja slika ide gde) | `src/content/images.ts` + fajlovi u `public/images/` |
| Tekstovi na srpskom / engleskom | `src/i18n/sr.ts`, `src/i18n/en.ts` |
| Logotip | `public/images/logo-kutak.png` (komponenta `src/components/ui/Logo.tsx`) |
| Favicon | `src/app/icon.png` (512×512), `src/app/apple-icon.png` (180×180) |
| Boje i fontovi | `src/app/globals.css` (`@theme`) |

Polja koja su `null` prikazuju se kao „Podatak uskoro“ i ne ulaze u Schema.org podatke.
Kada se upiše adresa ili koordinate, automatski se pojavljuju Google mapa i dugme „Kako do nas“.
Kada se upiše telefon, aktiviraju se dugmad „Pozovi“ (hero rezervacije, mobilna donja traka, footer).

### Fotografije
1. Izvezite originalne fotografije u WebP (ili AVIF/JPG), najduža strana 2000–2600 px.
2. Stavite ih u `public/images/` i upišite putanju u `src/content/images.ts`.
3. Next.js sam pravi AVIF/WebP verzije u više veličina i lenjo ih učitava.

Originalne fotografije su u `public/images/lokal/` (ambijent, kafa) i `public/images/jelovnik/` (jela).
Naslovna fotografija kafe (`lokal/kutak-kafa-hero.webp`) i terasa (`lokal/kutak-terasa.webp`) preuzete su iz
dostavljenog vizuala i uvećane; za najoštriji prikaz zamenite ih istim fotografijama u punoj rezoluciji.
Logotip i favicon su izvučeni u visokoj rezoluciji iz zvaničnog PDF jelovnika. Za još oštriji prikaz
može se dodati vektorski logotip (SVG).

## Rezervacije

Forma validira podatke u pregledaču i na serveru (`src/app/api/reservation/route.ts`).
Dok servis nije povezan, API vraća `503` i posetilac vidi poruku da zahtev **nije poslat** i poziv da telefonira —
nema lažne potvrde.

Povezivanje (u `.env.local` ili u podešavanjima hostinga):

- **Email preko Resend-a**: `RESEND_API_KEY`, `RESERVATION_TO_EMAIL` (više adresa odvojiti zarezom),
  `RESERVATION_FROM_EMAIL` (adresa sa verifikovanog domena).
- **Sopstveni sistem / Make / Zapier / Google Sheets**: `RESERVATION_WEBHOOK_URL` — prima JSON POST
  `{ type, createdAt, name, phone, date, time, guests, note, locale }`.

Forma ima i skriveno „honeypot“ polje protiv botova.

## Postavljanje na hosting

**Vercel (preporuka, besplatan plan je dovoljan)**
1. Postavite projekat na GitHub.
2. vercel.com → *Add New Project* → izaberite repozitorijum (Framework: Next.js, sve podrazumevano).
3. *Settings → Environment Variables*: `NEXT_PUBLIC_SITE_URL=https://vas-domen.rs` + promenljive za rezervacije.
4. *Settings → Domains*: dodajte domen i podesite DNS kako Vercel navede.

**Sopstveni server / VPS (Node 20+)**
```bash
npm ci && npm run build
PORT=3000 npm start      # iza Nginx reverse proxy-ja, uz pm2 ili systemd
```

Netlify i drugi hostinzi sa podrškom za Next.js takođe rade. Čist statički hosting (bez Node-a) nije
podržan jer forma za rezervacije koristi serversku rutu.

## Šta je ugrađeno

- SR/EN rute (`/sr`, `/en`), hreflang, kanonski linkovi, Open Graph i Twitter kartice
- Schema.org `Restaurant` (i `Menu` kada se unesu artikli), `sitemap.xml`, `robots.txt`, web manifest
- Mobile-first, responzivno; hamburger meni i donja traka MENI | POZOVI | REZERVIŠI
- Scroll reveal, parallax, cinematic zoom, animirano podvlačenje linkova, scroll-spy navigacija
- `prefers-reduced-motion` se poštuje (MotionConfig + CSS)
- Pristupačnost: skip link, aria oznake, fokus stilovi, lightbox sa tastaturom (← → Esc) i swipe-om
- Strana Jelovnik sa kategorijama, cenama i legendom alergena (14 EU alergena)
- Politika privatnosti (privremeni tekst — uskladiti sa ZZPL pre objave)

## Probna verzija na GitHub Pages

Svaki push na granu `main` automatski objavljuje statičku probnu verziju
(`.github/workflows/pages.yml`) na adresi `https://<korisnik>.github.io/kutak-gastro-bar/`.
U toj verziji forma za rezervacije nije aktivna (GitHub Pages nema server), pa posetilac dobija
poruku da pozove telefonom. Za pravu objavu sa rezervacijama koristite Vercel.
