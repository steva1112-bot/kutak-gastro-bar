/** Organski, blago zakrivljeni prelaz između sekcija. */
export function Wave({
  fill,
  className = "",
  variant = "a",
  flip = false,
}: {
  fill: string;
  className?: string;
  variant?: "a" | "b";
  flip?: boolean;
}) {
  const d =
    variant === "a"
      ? "M0 70C180 22 360 4 600 26C840 48 1000 92 1200 58C1290 42 1360 22 1440 14V120H0Z"
      : "M0 30C160 66 380 96 640 74C900 52 1080 8 1280 18C1350 22 1400 34 1440 44V120H0Z";
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-[48px] w-full sm:h-[72px] lg:h-[96px] ${className}`}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path d={d} fill={fill} />
    </svg>
  );
}
