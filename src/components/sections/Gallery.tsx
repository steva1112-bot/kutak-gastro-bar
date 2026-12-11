"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { galleryLayout, images } from "@/content/images";
import type { Dict, Locale } from "@/i18n/config";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";

const ratioClass = { tall: "aspect-[3/4]", wide: "aspect-[4/3]", square: "aspect-square" } as const;

export function Gallery({ locale, t }: { locale: Locale; t: Dict["gallery"] }) {
  const [index, setIndex] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const items = galleryLayout.map((g) => ({ ...g, image: images.gallery[g.key] }));
  const count = items.length;

  const go = useCallback(
    (delta: number) => {
      setDir(delta);
      setIndex((i) => (i === null ? i : (i + delta + count) % count));
    },
    [count],
  );
  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);

  useEffect(() => {
    if (index === null) return;
    lockScroll();
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [index, go, close]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  const current = index !== null ? items[index] : null;

  return (
    <section id="galerija" aria-labelledby="galerija-naslov" className="relative bg-cream py-24 sm:py-32">
      <div className="container-lux">
        <SectionHeading id="galerija-naslov" eyebrow={t.eyebrow} title={t.title} align="center" className="max-w-3xl" />

        <ul className="mt-14 columns-2 gap-3 sm:gap-5 lg:mt-20 lg:columns-3 lg:gap-6 [&>li]:mb-3 sm:[&>li]:mb-5 lg:[&>li]:mb-6">
          {items.map((it, i) => (
            <Reveal as="li" key={it.key} delay={(i % 3) * 0.08} className="break-inside-avoid" amount={0.1}>
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setDir(0);
                  setIndex(i);
                }}
                className="group relative block w-full overflow-hidden text-left"
                aria-label={`${t.open}: ${it.image.alt[locale]}`}
              >
                <Photo
                  image={it.image}
                  locale={locale}
                  sizes="(min-width:1024px) 30vw, 50vw"
                  className={`${ratioClass[it.ratio]} w-full`}
                  imgClassName="transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                />
                <span aria-hidden className="absolute inset-0 bg-forest-deep/0 transition-colors duration-700 group-hover:bg-forest-deep/35" />
                <span aria-hidden className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-warm-white/90 text-forest opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {current && index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.image.alt[locale]}
            className="fixed inset-0 z-[70] flex flex-col bg-forest-deep/97 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center justify-between px-5 py-4 text-warm-white sm:px-8">
              <span className="eyebrow text-warm-white/70" aria-live="polite">
                {String(index + 1).padStart(2, "0")} {t.counter} {String(count).padStart(2, "0")}
              </span>
              <button ref={closeRef} type="button" onClick={close} aria-label={t.close} className="flex h-11 w-11 items-center justify-center rounded-full border border-warm-white/25 transition-colors hover:border-gold hover:text-gold">
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-4 sm:px-20">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={index}
                  custom={dir}
                  variants={{
                    enter: (d: number) => ({ x: d * 120, opacity: 0 }),
                    center: { x: 0, opacity: 1 },
                    exit: (d: number) => ({ x: d * -120, opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={onDragEnd}
                  className="relative h-full max-h-[80vh] w-full max-w-5xl cursor-grab touch-pan-y active:cursor-grabbing"
                >
                  <Photo image={current.image} locale={locale} sizes="100vw" className="h-full w-full" imgClassName="!object-contain" />
                </motion.div>
              </AnimatePresence>

              <button type="button" onClick={() => go(-1)} aria-label={t.prev} className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-warm-white/25 text-warm-white transition-colors hover:border-gold hover:text-gold sm:flex">
                <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={t.next} className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-warm-white/25 text-warm-white transition-colors hover:border-gold hover:text-gold sm:flex">
                <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>
            <p className="pb-6 text-center font-serif text-lg italic text-warm-white/80">{current.image.alt[locale]}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
