import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  id?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, tone = "light", align = "left", id, className = "" }: Props) {
  const onDark = tone === "dark";
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      <Reveal>
        <p className={`eyebrow flex items-center gap-4 ${align === "center" ? "justify-center" : ""} ${onDark ? "text-gold" : "text-forest"}`}>
          {align === "center" && <span aria-hidden className="h-px w-10 bg-gold/70" />}
          {eyebrow}
          <span aria-hidden className="h-px w-10 bg-gold/70 sm:w-20" />
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 id={id} className={`display mt-5 text-[2.5rem] sm:text-5xl lg:text-[3.6rem] ${onDark ? "text-warm-white" : "text-ink"}`}>
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
