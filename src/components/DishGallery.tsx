"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import type { Locale } from "@/i18n/config";
import { withBase } from "@/lib/base";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";

type Item = { src: string; name: { sr: string; en: string } };
type Labels = { open: string; close: string; prev: string; next: string; counter: string };

/** Galerija jela sa nazivima — strana Jelovnik. */
export function DishGallery({ locale, eyebrow, title, items, labels }: { locale: Locale; eyebrow: string; title: string; items: Item[]; labels: Labels }) {
  const [index, setIndex] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = items.length;

  const go = useCallback((d: number) => {
    setDir(d);
    setIndex((i) => (i === null ? i : (i + d + count) % count));
  }, [count]);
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

  if (!count) return null;
  const current = index !== null ? items[index] : null;

  return (
    <section aria-labelledby="galerija-jela" className="bg-cream py-16 sm:py-20">
      <div className="container-lux">
        <Reveal>
          <p className="eyebrow flex items-center gap-4 text-forest">
            {eyebrow}
            <span aria-hidden className="h-px w-16 bg-gold/70" />
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 id="galerija-jela" className="display mt-4 text-4xl text-ink sm:text-5xl">{title}</h2>
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
          {items.map((it, i) => (
            <Reveal as="li" key={it.src + i} delay={(i % 4) * 0.06} amount={0.1}>
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setDir(0);
                  setIndex(i);
                }}
                aria-label={`${labels.open}: ${it.name[locale]}`}
                className="group block w-full text-left"
              >
                <span className="relative block aspect-square overflow-hidden bg-cream-dark">
                  <Image
                    src={withBase(it.src)}
                    alt={it.name[locale]}
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                  />
                  <span aria-hidden className="absolute inset-0 border border-gold/0 transition-colors duration-700 group-hover:border-gold/70" />
                </span>
                <span className="mt-3 flex items-baseline gap-3">
                  <span aria-hidden className="font-serif text-sm italic text-gold-dark">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-lg leading-snug text-ink transition-colors group-hover:text-forest sm:text-xl">{it.name[locale]}</span>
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
            aria-label={current.name[locale]}
            className="fixed inset-0 z-[70] flex flex-col bg-forest-deep/97 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center justify-between px-5 py-4 text-warm-white sm:px-8">
              <span className="eyebrow text-warm-white/70" aria-live="polite">
                {String(index + 1).padStart(2, "0")} {labels.counter} {String(count).padStart(2, "0")}
              </span>
              <button ref={closeRef} type="button" onClick={close} aria-label={labels.close} className="flex h-11 w-11 items-center justify-center rounded-full border border-warm-white/25 transition-colors hover:border-gold hover:text-gold">
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-2 sm:px-20">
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
                  className="relative h-full max-h-[75vh] w-full max-w-3xl cursor-grab touch-pan-y active:cursor-grabbing"
                >
                  <Image src={withBase(current.src)} alt={current.name[locale]} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-warm-white/25 text-warm-white transition-colors hover:border-gold hover:text-gold sm:flex">
                <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={labels.next} className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-warm-white/25 text-warm-white transition-colors hover:border-gold hover:text-gold sm:flex">
                <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>
            <p className="px-6 pb-8 pt-2 text-center font-serif text-2xl text-warm-white">{current.name[locale]}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
