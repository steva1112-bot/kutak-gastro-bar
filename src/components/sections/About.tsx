"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { Botanical } from "../ui/Botanical";
import { images } from "@/content/images";
import type { Dict, Locale } from "@/i18n/config";

export function About({ locale, t }: { locale: Locale; t: Dict["about"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    <section id="o-nama" aria-labelledby="o-nama-naslov" className="relative overflow-hidden bg-cream pb-28 pt-16 sm:pb-36 lg:pb-44 lg:pt-20">
      <Botanical className="pointer-events-none absolute -left-10 bottom-10 w-40 text-gold/50 sm:w-52 lg:left-[34%] lg:w-56 lg:text-gold/40" />
      <Botanical flip className="pointer-events-none absolute -right-8 top-0 hidden w-48 rotate-12 text-gold/35 lg:block" />

      <div className="container-lux relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pr-6">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-forest">
              {t.eyebrow}
              <span aria-hidden className="h-px w-16 bg-gold sm:w-24" />
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="o-nama-naslov" className="display mt-6 text-[2.6rem] text-ink sm:text-5xl lg:text-[3.5rem]">
              {t.title}
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 text-[1.05rem] leading-[1.8] text-ink-soft">
              {t.p1.split("KUTAK").map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <span className="font-semibold text-gold-dark">KUTAK</span>}
                </span>
              ))}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-5 text-[1.05rem] leading-[1.8] text-ink-soft">{t.p2}</p>
          </Reveal>
          <Reveal delay={0.4}>
            <a href="#galerija" className="btn-outline-dark mt-10">
              {t.cta}
            </a>
          </Reveal>
        </div>

        <div ref={ref} className="relative lg:col-span-7">
          <motion.div
            initial={{ clipPath: "inset(12% 0% 12% 0%)", opacity: 0 }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[13/10]"
          >
            <motion.div style={{ y }} className="absolute -inset-y-[8%] inset-x-0">
              <Photo image={images.about} locale={locale} sizes="(min-width:1024px) 58vw, 100vw" className="h-full w-full" />
            </motion.div>
          </motion.div>
          <div aria-hidden className="absolute -bottom-5 -left-5 hidden h-28 w-28 border-b border-l border-gold/60 lg:block" />
        </div>
      </div>
    </section>
  );
}
