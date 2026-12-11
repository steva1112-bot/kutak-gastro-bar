"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { BookOpen, CalendarDays, Phone } from "lucide-react";
import type { Dict, Locale } from "@/i18n/config";
import { withBase } from "@/lib/base";

/** Diskretna donja navigacija na mobilnim uređajima: MENI | POZOVI | REZERVIŠI */
export function MobileBottomNav({ locale, t, tel, isHome }: { locale: Locale; t: Dict["bottomNav"]; tel: string | null; isHome?: boolean }) {
  const [visible, setVisible] = useState(!isHome);
  useEffect(() => {
    if (!isHome) return;
    const on = () => setVisible(window.scrollY > window.innerHeight * 0.5);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [isHome]);

  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.62rem] font-bold uppercase tracking-[0.18em]";
  return (
    <motion.nav
      aria-label="Brze akcije"
      initial={false}
      animate={{ y: visible ? 0 : 110, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-3 bottom-3 z-40 flex overflow-hidden rounded-[3px] border border-gold/25 bg-forest-deep/92 text-warm-white shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-md lg:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom)", marginLeft: "env(safe-area-inset-left)", marginRight: "env(safe-area-inset-right)" }}
    >
      <a href={withBase(`/${locale}/jelovnik`)} className={item}>
        <BookOpen aria-hidden className="h-[18px] w-[18px] text-gold" strokeWidth={1.4} />
        {t.menu}
      </a>
      <span aria-hidden className="my-3 w-px bg-gold/25" />
      <a href={tel ?? withBase(`/${locale}#kontakt`)} className={item}>
        <Phone aria-hidden className="h-[18px] w-[18px] text-gold" strokeWidth={1.4} />
        {t.call}
      </a>
      <span aria-hidden className="my-3 w-px bg-gold/25" />
      <a href={isHome ? "#rezervacija" : withBase(`/${locale}#rezervacija`)} className={`${item} bg-gold text-forest-deep`}>
        <CalendarDays aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.4} />
        {t.reserve}
      </a>
    </motion.nav>
  );
}
