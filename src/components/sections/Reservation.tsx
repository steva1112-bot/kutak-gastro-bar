import { Phone } from "lucide-react";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { ReservationForm } from "../ReservationForm";
import { images } from "@/content/images";
import { site, telHref } from "@/content/site";
import type { Dict, Locale } from "@/i18n/config";

export function Reservation({ locale, t }: { locale: Locale; t: Dict["reservation"] }) {
  const tel = telHref(site.phone);
  return (
    <section id="rezervacija" aria-labelledby="rezervacija-naslov" className="relative isolate overflow-hidden bg-forest-deep py-24 text-warm-white sm:py-32">
      <Photo image={images.reservation} locale={locale} sizes="100vw" className="!absolute inset-0 -z-10" imgClassName="scale-105" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-forest-deep/80" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep via-forest-deep/70 to-forest-deep/40" />

      <div className="container-lux grid items-start gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pt-6">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-gold">
              {t.eyebrow}
              <span aria-hidden className="h-px w-16 bg-gold/70" />
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="rezervacija-naslov" className="display mt-6 text-[2.8rem] sm:text-6xl lg:text-[4.2rem]">{t.title}</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md font-serif text-xl italic text-warm-white/80 sm:text-2xl">{t.subtitle}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 border-l border-gold/50 pl-6">
              <p className="eyebrow !text-[0.65rem] text-warm-white/60">{t.orCall}</p>
              {tel ? (
                <a href={tel} className="mt-3 inline-flex items-center gap-3 font-serif text-3xl text-warm-white transition-colors hover:text-gold">
                  <Phone aria-hidden className="h-6 w-6 text-gold" strokeWidth={1.25} />
                  {site.phone}
                </a>
              ) : (
                <p className="mt-3 inline-flex items-center gap-3 font-serif text-2xl italic text-warm-white/50">
                  <Phone aria-hidden className="h-6 w-6 text-gold/60" strokeWidth={1.25} />
                  {locale === "sr" ? "Broj telefona uskoro" : "Phone number coming soon"}
                </p>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
          <div className="relative border border-gold/25 bg-forest/55 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-10">
            <span aria-hidden className="absolute -left-px -top-px h-10 w-10 border-l-2 border-t-2 border-gold" />
            <span aria-hidden className="absolute -bottom-px -right-px h-10 w-10 border-b-2 border-r-2 border-gold" />
            <ReservationForm locale={locale} t={t} tel={tel} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
