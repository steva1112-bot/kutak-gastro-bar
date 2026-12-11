"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { Photo } from "../ui/Photo";
import { Wave } from "../ui/Wave";
import { Botanical } from "../ui/Botanical";
import { images } from "@/content/images";
import { site } from "@/content/site";
import type { Dict, Locale } from "@/i18n/config";
import { withBase } from "@/lib/base";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ locale, t }: { locale: Locale; t: Dict["hero"] }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  const opens = [...new Set(site.openingHours.map((h) => h.opens))];
  const openDaily = site.openingHours.length && opens.length === 1 ? `${t.openDaily} ${opens[0]}` : null;

  const line = (delay: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.3, ease, delay },
  });

  return (
    <section
      id="pocetna"
      ref={ref}
      aria-labelledby="hero-naslov"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest-deep text-warm-white lg:items-center"
    >
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(60% 80% at 15% 30%, rgba(24,58,44,0.9), transparent 70%)" }} />
      <div aria-hidden className="grain absolute inset-0" />
      <Botanical className="pointer-events-none absolute -left-8 bottom-24 hidden w-44 text-gold/20 lg:block" />

      {/* Fotografija kafe — desna strana, cinematic zoom + parallax */}
      <motion.div style={{ y }} className="hero-photo absolute inset-0 lg:left-auto lg:w-[62%]">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ scale: { duration: 10, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 1.8, ease: "easeOut" } }}
        >
          <Photo image={images.hero} locale={locale} priority sizes="(min-width:1024px) 60vw, 100vw" className="h-full w-full" position="45% 55%" />
        </motion.div>
        {/* Meki prelaz fotografije u zelenu pozadinu */}
        <div aria-hidden className="absolute inset-0 hidden lg:block" style={{ background: "linear-gradient(180deg, rgba(10,26,19,0.55) 0%, transparent 22%, transparent 75%, rgba(10,26,19,0.5) 100%)" }} />
        <div aria-hidden className="absolute inset-0 lg:hidden" style={{ background: "linear-gradient(180deg, rgba(10,26,19,0.65) 0%, rgba(10,26,19,0.25) 30%, rgba(10,26,19,0.85) 62%, #0A1A13 100%)" }} />
      </motion.div>

      {/* Diskretan zlatni okvir preko fotografije */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1.6 }}
        className="pointer-events-none absolute bottom-28 right-12 top-32 hidden w-[42%] border border-gold/15 lg:block"
      >
        <span className="absolute -left-px -top-px h-10 w-10 border-l border-t border-gold/80" />
        <span className="absolute -bottom-px -right-px h-10 w-10 border-b border-r border-gold/80" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="container-lux relative z-10 pb-32 pt-40 sm:pb-36 lg:pb-32 lg:pt-36">
        <div className="max-w-[640px]">
          <motion.p {...line(0.35)} className="eyebrow flex items-center gap-4 text-gold">
            {t.eyebrow}
            <span aria-hidden className="h-px w-12 bg-gold/60" />
          </motion.p>
          <h1 id="hero-naslov" className="display mt-7 text-[2.6rem] min-[400px]:text-[2.9rem] sm:text-7xl lg:text-[4.6rem] xl:text-[5rem]">
            <span className="block overflow-hidden pb-1">
              <motion.span className="block" {...line(0.5)}>
                {t.titleA}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span className="block" {...line(0.65)}>
                {t.titleB} <span className="text-gold">{t.titleHighlight}</span>
              </motion.span>
            </span>
          </h1>
          <motion.p {...line(0.85)} className="mt-6 max-w-md font-serif text-xl italic text-warm-white/80 sm:text-2xl">
            {t.subtitle}
          </motion.p>
          <motion.div {...line(1)} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href={withBase(`/${locale}/jelovnik`)} className="btn-gold group">
              {t.ctaMenu}
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />
            </a>
            <a href="#rezervacija" className="btn-outline-light">
              <CalendarDays aria-hidden className="h-4 w-4" strokeWidth={1.5} />
              {t.ctaReserve}
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1.2 }}
            className="mt-14 hidden max-w-lg grid-cols-2 gap-8 border-t border-gold/20 pt-6 text-sm text-warm-white/70 sm:grid"
          >
            {site.streetAddress && (
              <div className="flex gap-3">
                <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} />
                <div>
                  <dt className="sr-only">Adresa</dt>
                  <dd>{site.streetAddress}, {site.city}</dd>
                </div>
              </div>
            )}
            {openDaily && (
              <div className="flex gap-3">
                <Clock aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.4} />
                <div>
                  <dt className="sr-only">{t.hours}</dt>
                  <dd>{openDaily}</dd>
                </div>
              </div>
            )}
          </motion.dl>
        </div>
      </motion.div>

      <motion.a
        href="#o-nama"
        aria-label={t.scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-gold lg:flex"
      >
        <span className="relative flex h-9 w-[22px] justify-center rounded-full border border-gold/70 pt-2">
          <span className="animate-scroll-dot h-2 w-px bg-gold" />
        </span>
      </motion.a>

      <div className="absolute inset-x-0 -bottom-px z-10">
        <Wave fill="var(--color-cream)" />
      </div>
    </section>
  );
}
