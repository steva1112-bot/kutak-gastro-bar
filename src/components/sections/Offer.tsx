import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { Wave } from "../ui/Wave";
import { Botanical } from "../ui/Botanical";
import { images } from "@/content/images";
import type { Dict, Locale } from "@/i18n/config";
import { withBase } from "@/lib/base";

type Key = keyof Dict["offer"]["categories"];
const cards: { key: Key; menuId: string; className: string; ratio: string }[] = [
  { key: "breakfast", menuId: "dorucak", className: "col-span-2 lg:col-span-5 lg:row-span-2", ratio: "aspect-[4/3]" },
  { key: "mains", menuId: "glavna-jela", className: "lg:col-span-4", ratio: "aspect-[4/5] sm:aspect-[4/3]" },
  { key: "pastaSalads", menuId: "obrok-salate", className: "lg:col-span-3", ratio: "aspect-[4/5] sm:aspect-[4/3]" },
  { key: "burgers", menuId: "sendvici-tortilje", className: "lg:col-span-3", ratio: "aspect-[4/5] sm:aspect-[4/3]" },
  { key: "desserts", menuId: "deserti", className: "lg:col-span-4", ratio: "aspect-[4/5] sm:aspect-[4/3]" },
  { key: "coffeeDrinks", menuId: "kafa", className: "col-span-2 lg:col-span-12", ratio: "aspect-[16/9] sm:aspect-[21/8]" },
];

export function Offer({ locale, t }: { locale: Locale; t: Dict["offer"] }) {
  return (
    <section id="ponuda" aria-labelledby="ponuda-naslov" className="relative overflow-hidden bg-warm-white pb-24 sm:pb-32">
      <Wave fill="var(--color-forest)" flip />
      <Botanical flip className="pointer-events-none absolute -right-12 top-40 w-44 text-gold/30 sm:w-56" />

      <div className="container-lux relative pt-14 sm:pt-20">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="ponuda-naslov" eyebrow={t.eyebrow} title={t.title} className="max-w-2xl" />
          <Reveal delay={0.2} className="shrink-0">
            <a href={withBase(`/${locale}/jelovnik`)} className="btn-outline-dark group">
              {t.cta}
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />
            </a>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-20 lg:auto-rows-[290px] lg:grid-cols-12 lg:gap-6">
          {cards.map((c, i) => {
            const name = t.categories[c.key];
            return (
              <Reveal as="li" key={c.key} delay={(i % 3) * 0.1} className={c.className} amount={0.15}>
                <a
                  href={withBase(`/${locale}/jelovnik#${c.menuId}`)}
                  className="group relative block h-full overflow-hidden bg-forest"
                  aria-label={`${name} — ${t.explore}`}
                >
                  <div className={`relative ${c.ratio} lg:aspect-auto lg:h-full`}>
                    <Photo
                      image={images[c.key]}
                      locale={locale}
                      sizes="(min-width:1024px) 40vw, 50vw"
                      className="absolute inset-0"
                      imgClassName="transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                    />
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent transition-opacity duration-700 [@media(hover:hover)]:opacity-60 [@media(hover:hover)]:group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-warm-white sm:p-6 lg:p-7">
                    <div>
                      <span aria-hidden className="eyebrow block !text-[0.6rem] text-gold">0{i + 1}</span>
                      <span className="mt-1 block font-serif text-xl leading-tight transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:text-3xl [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:translate-y-0 [@media(hover:hover)]:group-focus-visible:opacity-100">
                        {name}
                      </span>
                    </div>
                    <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-warm-white/40 transition-all duration-700 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-deep sm:flex">
                      <ArrowUpRight aria-hidden className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                  <span aria-hidden className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" />
                </a>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
