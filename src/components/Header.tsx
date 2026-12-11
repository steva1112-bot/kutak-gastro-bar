"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, Menu, X } from "lucide-react";
import { Logo } from "./ui/Logo";
import type { Dict, Locale } from "@/i18n/config";
import { withBase } from "@/lib/base";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";

type Props = { locale: Locale; t: Dict["nav"]; isHome?: boolean };

export function Header({ locale, t, isHome = false }: Props) {
  const pathname = usePathname() || `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("pocetna");
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const home = `/${locale}`;
  const base = withBase(home);
  const anchor = (id: string) => (isHome ? `#${id}` : `${base}#${id}`);

  const links = [
    { id: "pocetna", label: t.home, href: isHome ? "#pocetna" : base },
    { id: "o-nama", label: t.about, href: anchor("o-nama") },
    { id: "jelovnik", label: t.menu, href: `${base}/jelovnik` },
    { id: "bar", label: t.bar, href: anchor("bar") },
    { id: "galerija", label: t.gallery, href: anchor("galerija") },
    { id: "kontakt", label: t.contact, href: anchor("kontakt") },
  ];

  const isMenuPage = pathname.includes("/jelovnik");
  const otherLocale: Locale = locale === "sr" ? "en" : "sr";
  const switchHref = pathname.replace(/^\/(sr|en)(?=\/|$)/, `/${otherLocale}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: označava aktivnu sekciju na početnoj strani
  useEffect(() => {
    if (!isHome) return;
    const ids = ["pocetna", "o-nama", "ponuda", "bar", "galerija", "rezervacija", "kontakt"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "ponuda" ? "jelovnik" : e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (open) {
      lockScroll();
      setTimeout(() => firstLinkRef.current?.focus({ preventScroll: true }), 250);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (open) unlockScroll();
    };
  }, [open]);

  // Zatvara meni, pa tek kad se skrol otključa ide na izabranu sekciju (iOS Safari).
  const navigateFromMenu = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      if (href.startsWith("#")) {
        document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", href);
      } else {
        window.location.href = href;
      }
    }, 60);
  };

  const currentId = isMenuPage ? "jelovnik" : isHome ? active : "";
  const solid = scrolled || !isHome;

  return (
    <>
      <a href="#sadrzaj" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-forest-deep">
        {t.skip}
      </a>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter,padding] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
          solid
            ? "bg-forest-deep/92 py-3 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md"
            : "bg-gradient-to-b from-forest-deep/80 via-forest-deep/35 to-transparent py-5"
        }`}
      >
        <div className="container-lux flex items-center justify-between gap-6">
          <Link href={home} aria-label="KUTAK Gastro Bar — početna" className="shrink-0">
            <Logo priority className={`transition-all duration-700 ${solid ? "w-[118px] lg:w-[138px]" : "w-[132px] lg:w-[168px]"}`} />
          </Link>

          <nav aria-label="Glavna navigacija" className="hidden lg:block">
            <ul className="flex items-center gap-9 xl:gap-11">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={l.href}
                    aria-current={currentId === l.id ? "true" : undefined}
                    className="link-underline text-[0.9rem] font-medium text-warm-white/90 transition-colors hover:text-warm-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <a
              href={anchor("rezervacija")}
              className="btn hidden border border-warm-white/60 !px-5 !py-3 text-warm-white hover:border-gold hover:bg-gold hover:text-forest-deep md:inline-flex"
            >
              <CalendarDays aria-hidden className="h-4 w-4" strokeWidth={1.5} />
              {t.reserve}
            </a>
            <div className="hidden items-center gap-2 text-[0.78rem] font-semibold tracking-[0.12em] sm:flex" aria-label={t.language}>
              <LangLink code="sr" current={locale} href={locale === "sr" ? pathname : switchHref} />
              <span aria-hidden className="text-warm-white/40">|</span>
              <LangLink code="en" current={locale} href={locale === "en" ? pathname : switchHref} />
            </div>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobilni-meni"
              aria-label={open ? t.closeMenu : t.openMenu}
              className="relative z-[60] -mr-2 flex h-11 w-11 items-center justify-center text-warm-white lg:hidden"
            >
              {open ? <X strokeWidth={1.25} className="h-7 w-7" /> : <Menu strokeWidth={1.25} className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobilni-meni"
            role="dialog"
            aria-modal="true"
            aria-label={t.openMenu}
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[55] flex flex-col overflow-y-auto overscroll-contain bg-forest-deep pb-[env(safe-area-inset-bottom)] lg:hidden"
          >
            <div className="grain pointer-events-none absolute inset-0" />
            <nav aria-label="Mobilna navigacija" className="container-lux relative flex flex-1 flex-col justify-center pt-24">
              <ul className="space-y-1">
                {links.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={l.href}
                      onClick={(e) => navigateFromMenu(e, l.href)}
                      aria-current={currentId === l.id ? "true" : undefined}
                      className="group flex items-baseline gap-5 py-2 font-serif text-[2.4rem] leading-tight text-warm-white transition-colors hover:text-gold aria-[current=true]:text-gold"
                    >
                      <span className="font-sans text-xs font-semibold tracking-[0.2em] text-gold/70">0{i + 1}</span>
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.7 }}
                className="mt-10 flex items-center justify-between border-t border-warm-white/10 pt-8"
              >
                <a href={anchor("rezervacija")} onClick={(e) => navigateFromMenu(e, anchor("rezervacija"))} className="btn-gold">
                  {t.reserve}
                </a>
                <div className="flex items-center gap-2 text-sm font-semibold tracking-[0.12em]">
                  <LangLink code="sr" current={locale} href={locale === "sr" ? pathname : switchHref} />
                  <span aria-hidden className="text-warm-white/40">|</span>
                  <LangLink code="en" current={locale} href={locale === "en" ? pathname : switchHref} />
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function LangLink({ code, current, href }: { code: Locale; current: Locale; href: string }) {
  const isCurrent = code === current;
  return (
    <Link
      href={href}
      hrefLang={code}
      lang={code}
      aria-current={isCurrent ? "page" : undefined}
      className={`uppercase transition-colors ${isCurrent ? "text-gold" : "text-warm-white/80 hover:text-warm-white"}`}
    >
      {code}
    </Link>
  );
}
