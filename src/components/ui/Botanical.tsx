/** Diskretna botanička dekoracija (linijska grana). */
export function Botanical({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 220 360"
      fill="none"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 352C70 280 98 214 120 150C138 98 150 56 168 10" />
        {[
          [64, 296, -1], [78, 262, 1], [90, 232, -1], [102, 200, 1], [113, 170, -1],
          [124, 138, 1], [134, 108, -1], [144, 80, 1], [154, 52, -1], [163, 28, 1],
        ].map(([x, y, s], i) => {
          const len = 46 - i * 2.6;
          const dx = s * len;
          const dy = -len * 0.55;
          return (
            <g key={i}>
              <path
                d={`M${x} ${y} C ${x + dx * 0.25} ${y + dy * 0.1}, ${x + dx * 0.7} ${y + dy * 0.2 - 12}, ${x + dx} ${y + dy}
                    C ${x + dx * 0.75} ${y + dy * 0.7 + 10}, ${x + dx * 0.3} ${y + dy * 0.5 + 10}, ${x} ${y}Z`}
                fill="currentColor"
                fillOpacity="0.18"
              />
              <path d={`M${x} ${y} Q ${x + dx * 0.5} ${y + dy * 0.35} ${x + dx * 0.92} ${y + dy * 0.94}`} strokeOpacity="0.6" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
