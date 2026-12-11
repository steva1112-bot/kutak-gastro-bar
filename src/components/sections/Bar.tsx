"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { Wave } from "../ui/Wave";
import { images } from "@/content/images";
import type { Dict, Locale } from "@/i18n/config";
import { withBase } from "@/lib/base";

export function Bar({ locale, t }: { locale: Locale; t: Dict["bar"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ySlow = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const yFast = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [90, -90]);

  return (
    <section id="bar" aria-labelledby="bar-naslov" className="relative overflow-hidden bg-forest-deep text-warm-white">
      <Wave fill="var(--color-warm-white)" variant="b" flip />
      <div aria-hidden className="grain absolute inset-0" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(50% 60% at 78% 40%, rgba(198,163,109,0.16), transparent 70%), radial-gradient(40% 50% at 10% 90%, rgba(198,163,109,0.08), transparent 70%)" }}
      />

      <div ref={ref} className="container-lux relative grid gap-16 py-20 sm:py-28 lg:grid-cols-12 lg:gap-12 lg:py-32">
        {/* Tekst */}
        <div className="lg:col-span-5 lg:pt-10">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-gold">
              {t.eyebrow}
              <span aria-hidden className="h-px w-16 bg-gold/70" />
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="bar-naslov" className="display mt-6 text-[2.6rem] sm:text-5xl lg:text-[3.7rem]">
              {t.titleA} <em className="font-medium not-italic text-gold">{t.titleHighlight}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md font-serif text-xl italic text-warm-white/75 sm:text-2xl">{t.subtitle}</p>
          </Reveal>

          <ul className="mt-12 border-t border-gold/20">
            {t.categories.map((c, i) => (
              <Reveal as="li" key={c.title} delay={0.1 + i * 0.08} className="group border-b border-gold/20">
                <a href={withBase(`/${locale}/jelovnik#${["kafa", "kokteli", "vina", "osvezavajuca-pica"][i]}`)} className="flex items-center gap-6 py-5">
                  <span className="font-serif text-sm italic text-gold">0{i + 1}</span>
                  <span className="flex-1">
                    <span className="block font-serif text-2xl transition-colors duration-500 group-hover:text-gold sm:text-[1.75rem]">{c.title}</span>
                    <span className="mt-0.5 block text-sm text-warm-white/55">{c.text}</span>
                  </span>
                  <ArrowRight aria-hidden strokeWidth={1.25} className="h-5 w-5 -translate-x-2 text-gold opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Asimetrična editorial kompozicija fotografija */}
        <div className="relative pb-[22%] lg:col-span-7 lg:pl-6">
          <motion.div style={{ y: ySlow }} className="relative w-[64%]">
            <Reveal y={50}>
              <Photo image={images.barMain} locale={locale} sizes="(min-width:1024px) 34vw, 64vw" className="aspect-[3/4] w-full" />
            </Reveal>
          </motion.div>
          <motion.div style={{ y: yFast }} className="absolute right-0 top-[12%] z-10 w-[42%]">
            <Reveal y={70} delay={0.15}>
              <div className="relative">
                <Photo image={images.barCoffee} locale={locale} sizes="(min-width:1024px) 22vw, 42vw" className="aspect-[4/5] w-full shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]" position="75% 40%" />
                <span aria-hidden className="absolute -right-3 -top-3 h-16 w-16 border-r border-t border-gold/70" />
              </div>
            </Reveal>
          </motion.div>
          <motion.div style={{ y: ySlow }} className="absolute bottom-0 left-[30%] z-20 w-[46%]">
            <Reveal y={50} delay={0.25}>
              <Photo image={images.barWine} locale={locale} sizes="(min-width:1024px) 26vw, 46vw" className="aspect-[5/4] w-full shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]" />
            </Reveal>
          </motion.div>
        </div>
      </div>
      <Wave fill="var(--color-cream)" variant="a" className="relative" />
    </section>
  );
}
