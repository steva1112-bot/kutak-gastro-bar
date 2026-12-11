import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { SiteImage } from "@/content/images";
import type { Locale } from "@/i18n/config";
import { withBase } from "@/lib/base";

type Props = {
  image: SiteImage;
  locale: Locale;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  tone?: "dark" | "light";
  position?: string;
};

/**
 * Prikazuje originalnu fotografiju (optimizovanu kroz next/image),
 * ili elegantno privremeno polje dok fotografija ne bude dostavljena.
 */
export function Photo({ image, locale, sizes, priority, className = "", imgClassName = "", tone = "dark", position }: Props) {
  const pos = /(^|\s)!?(absolute|fixed)(\s|$)/.test(className) ? "" : "relative";
  if (image.src) {
    return (
      <div className={`${pos} overflow-hidden ${className}`}>
        <Image
          src={withBase(image.src)}
          alt={image.alt[locale]}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${imgClassName}`}
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
    );
  }
  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={image.alt[locale]}
      className={`${pos} overflow-hidden ${dark ? "bg-forest-soft" : "bg-cream-dark"} ${className}`}
    >
      <div
        className={`absolute inset-0 ${imgClassName}`}
        style={{
          background: dark
            ? "radial-gradient(120% 90% at 70% 20%, rgba(198,163,109,0.22), transparent 55%), radial-gradient(90% 80% at 10% 100%, rgba(10,26,19,0.9), transparent 60%), linear-gradient(160deg,#1c4232,#0f261c)"
            : "radial-gradient(120% 90% at 70% 20%, rgba(198,163,109,0.25), transparent 55%), linear-gradient(160deg,#efe7d8,#e2d6c0)",
        }}
      />
      <div className="grain absolute inset-0 opacity-70" />
      <div className={`absolute inset-3 border ${dark ? "border-gold/25" : "border-gold/40"}`} />
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center ${dark ? "text-gold/80" : "text-gold-dark"}`}>
        <ImageIcon aria-hidden strokeWidth={1} className="h-7 w-7" />
        <span className="eyebrow !text-[0.62rem] opacity-90">{locale === "sr" ? "Originalna fotografija" : "Original photo"}</span>
        <span className="font-serif text-lg italic opacity-90">{image.alt[locale]}</span>
      </div>
    </div>
  );
}
