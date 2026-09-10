/**
 * Price range as drawn Glencairn glasses: N of 5 full.
 * More full glasses = the harder your wallet cries.
 */
function Glass({ full }: { full: boolean }) {
  return (
    <svg
      viewBox="0 0 24 32"
      aria-hidden="true"
      className={`h-full w-auto ${full ? "" : "opacity-30"}`}
    >
      {full && (
        <path
          d="M6.5 12 C 7.6 14 9.6 15.2 12 15.2 C 14.4 15.2 16.4 14 17.5 12 C 17.4 16 16 19.6 14.4 21.2 L 9.6 21.2 C 8 19.6 6.6 16 6.5 12 Z"
          fill="var(--color-amber)"
        />
      )}
      <path
        d="M8.2 2.5 C 8 7.5 6.2 9.5 6.2 13.5 C 6.2 17.5 7.8 20 9.4 21.5 L 9.4 24.5 C 8 25.3 7.2 26.3 7.2 28.5 L 16.8 28.5 C 16.8 26.3 16 25.3 14.6 24.5 L 14.6 21.5 C 16.2 20 17.8 17.5 17.8 13.5 C 17.8 9.5 16 7.5 15.8 2.5 Z"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M8.2 2.5 L 15.8 2.5"
        stroke="var(--color-ink)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GlencairnScale({
  filled,
  size = "md",
  className = "",
}: {
  filled: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const height = size === "sm" ? "h-6" : "h-8";
  const count = Math.max(0, Math.min(5, Math.round(filled)));

  return (
    <div
      role="img"
      aria-label={`Price range: ${count} of 5 glasses`}
      className={`flex items-end gap-1 ${className}`}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={`inline-block ${height}`}>
          <Glass full={i < count} />
        </span>
      ))}
    </div>
  );
}
