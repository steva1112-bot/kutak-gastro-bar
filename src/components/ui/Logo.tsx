import Image from "next/image";
import { withBase } from "@/lib/base";

/**
 * Originalni KUTAK Gastro Bar logotip.
 * Izvučen u visokoj rezoluciji iz zvaničnog jelovnika (public/images/logo-kutak.png).
 * Kada dobijete vektorski logotip, zamenite fajl sa logo-kutak.svg i
 * promenite putanju ispod — dimenzije se automatski prilagođavaju.
 */
export function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={withBase("/images/logo-kutak.png")}
      alt="KUTAK Gastro Bar"
      width={1200}
      height={349}
      priority={priority}
      className={`h-auto ${className}`}
      sizes="220px"
    />
  );
}
