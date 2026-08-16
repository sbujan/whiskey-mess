/**
 * Hand-drawn whiskey splash dividers — the signature texture of the site
 * (spec §4.4). Inline SVG, solid fills only, no gradients.
 */

const COLORS = {
  amber: "var(--color-amber)",
  mess: "var(--color-mess)",
  ink: "var(--color-ink)",
} as const;

type SplashColor = keyof typeof COLORS;

/** A tapered brush swash with drips — use between sections. */
export function SplashDivider({
  color = "amber",
  flip = false,
  className = "",
}: {
  color?: SplashColor;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto w-full max-w-4xl px-6 ${className}`}
    >
      <svg
        viewBox="0 0 900 60"
        fill="none"
        className={`h-8 w-full sm:h-10 ${flip ? "-scale-x-100" : ""}`}
        preserveAspectRatio="none"
      >
        <path
          d="M6 34 C 150 10, 300 48, 450 30 C 600 12, 740 44, 894 22 L 890 30 C 740 52, 600 22, 452 40 C 300 58, 150 22, 10 42 Z"
          fill={COLORS[color]}
        />
        <path
          d="M120 40 q -3 14 0 22 a 6 6 0 0 0 12 0 q 2 -9 -2 -21 z"
          fill={COLORS[color]}
        />
        <circle cx="208" cy="49" r="4" fill={COLORS[color]} />
        <path
          d="M690 38 q -2 10 1 17 a 5 5 0 0 0 10 0 q 2 -8 -1 -16 z"
          fill={COLORS[color]}
        />
        <circle cx="782" cy="46" r="3.5" fill={COLORS[color]} />
        <circle cx="58" cy="22" r="3" fill={COLORS[color]} />
      </svg>
    </div>
  );
}

/** A chunky splash blob — background element for CTA blocks. */
export function SplashBlob({
  color = "amber",
  className = "",
}: {
  color?: SplashColor;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 420"
      fill="none"
      className={className}
    >
      <path
        d="M300 28 C 380 10, 470 40, 520 96 C 574 156, 590 240, 552 306 C 516 368, 430 402, 340 398 C 300 396, 286 380, 246 392 C 186 410, 106 392, 62 336 C 20 282, 12 200, 48 138 C 82 80, 140 52, 196 44 C 232 38, 262 36, 300 28 Z"
        fill={COLORS[color]}
      />
      <path
        d="M560 120 q -4 22 1 34 a 8 8 0 0 0 16 -2 q 2 -14 -5 -32 z"
        fill={COLORS[color]}
      />
      <circle cx="592" cy="196" r="7" fill={COLORS[color]} />
      <path
        d="M36 96 q -10 -18 -8 -34 a 7 7 0 0 1 14 1 q 1 14 6 30 z"
        fill={COLORS[color]}
      />
      <circle cx="20" cy="132" r="6" fill={COLORS[color]} />
      <circle cx="300" cy="8" r="5" fill={COLORS[color]} />
    </svg>
  );
}

/** A little three-droplet cluster for garnishing headings. */
export function Droplets({
  color = "amber",
  className = "",
}: {
  color?: SplashColor;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 34"
      fill="none"
      className={className}
    >
      <path
        d="M14 4 c -4 9 -7 13 -7 18 a 7 7 0 0 0 14 0 c 0 -5 -3 -9 -7 -18 z"
        fill={COLORS[color]}
      />
      <path
        d="M38 10 c -3 7 -5 10 -5 14 a 5 5 0 0 0 10 0 c 0 -4 -2 -7 -5 -14 z"
        fill={COLORS[color]}
      />
      <circle cx="53" cy="26" r="4" fill={COLORS[color]} />
    </svg>
  );
}
