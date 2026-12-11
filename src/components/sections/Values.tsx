import { Coffee, MapPin, Users, UtensilsCrossed } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { Wave } from "../ui/Wave";
import type { Dict } from "@/i18n/config";

const icons = [Coffee, UtensilsCrossed, Users, MapPin];

export function Values({ t }: { t: Dict["values"] }) {
  return (
    <section aria-label="KUTAK" className="relative bg-forest text-warm-white">
      <div className="absolute inset-x-0 -top-px -translate-y-[calc(100%-1px)]">
        <Wave fill="var(--color-forest)" variant="b" />
      </div>
      <div aria-hidden className="grain absolute inset-0 opacity-80" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{ background: "radial-gradient(60% 120% at 50% 0%, rgba(198,163,109,0.12), transparent 70%)" }}
      />
      <ul className="container-lux relative grid grid-cols-2 py-10 sm:py-14 lg:grid-cols-4 lg:py-16">
        {t.map((v, i) => {
          const Icon = icons[i];
          return (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 0.12}
              className={`group flex flex-col items-center gap-4 px-4 py-7 text-center lg:py-2
                ${i % 2 === 0 ? "border-r border-gold/25" : ""} ${i < 2 ? "border-b border-gold/25 lg:border-b-0" : ""}
                ${i === 1 ? "lg:border-r" : ""} ${i === 3 ? "lg:border-r-0" : ""}`}
            >
              <Icon aria-hidden strokeWidth={1} className="h-10 w-10 text-gold transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1 sm:h-12 sm:w-12" />
              <span className="font-serif text-xl font-medium sm:text-2xl">{v.title}</span>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
