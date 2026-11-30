/** Drawn line icons for the newsletter sections — bold ink strokes. */

const stroke = {
  stroke: "var(--color-ink)",
  strokeWidth: 3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

export function GlassIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={className}>
      <path d="M14 6 C 12 20, 14 28, 19 32 L 19 38 L 29 38 L 29 32 C 34 28, 36 20, 34 6 Z" {...stroke} />
      <path d="M13 40 L 35 40" {...stroke} />
      <path d="M15 20 C 20 16, 28 24, 33 19" {...stroke} stroke="var(--color-amber)" />
      <circle cx="38" cy="10" r="2" fill="var(--color-amber)" stroke="none" />
    </svg>
  );
}

export function ShelfIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={className}>
      <path d="M6 34 L 42 34" {...stroke} />
      <path d="M12 34 L 12 18 C 12 15, 13 14, 13 12 L 13 8 L 17 8 L 17 12 C 17 14, 18 15, 18 18 L 18 34" {...stroke} />
      <path d="M26 34 L 26 20 C 26 17, 27 16, 27 14 L 27 10 L 31 10 L 31 14 C 31 16, 32 17, 32 20 L 32 34" {...stroke} />
      <path d="M13 26 L 17 26" {...stroke} stroke="var(--color-amber)" />
      <path d="M27 27 L 31 27" {...stroke} stroke="var(--color-amber)" />
      <circle cx="39" cy="28" r="2" fill="var(--color-amber)" stroke="none" />
    </svg>
  );
}

export function StillIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={className}>
      <path d="M12 40 C 8 34, 8 26, 14 22 L 14 16 L 24 16 L 24 22 C 30 26, 30 34, 26 40 Z" {...stroke} />
      <path d="M19 16 L 19 10 C 19 8, 21 7, 24 8 C 30 10, 34 16, 36 24 L 36 40" {...stroke} />
      <path d="M33 40 L 39 40" {...stroke} />
      <path d="M15 31 C 17 29, 21 33, 23 31" {...stroke} stroke="var(--color-amber)" />
    </svg>
  );
}

export function QuillIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={className}>
      <path d="M10 40 C 13 27, 22 13, 39 7 C 37 22, 27 32, 14 36" {...stroke} />
      <path d="M10 40 L 29 17" {...stroke} />
      <path d="M20 42 C 26 40, 31 43, 38 41" {...stroke} stroke="var(--color-amber)" />
      <circle cx="41" cy="14" r="2" fill="var(--color-amber)" stroke="none" />
    </svg>
  );
}

export function PourIcon({ className = "" }: { className?: string }) {
  const drop = (y: number) =>
    `M10 ${y} c -2 4, -3.5 5.5, -3.5 7.5 a 3.5 3.5 0 0 0 7 0 c 0 -2, -1.5 -3.5, -3.5 -7.5 z`;
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={className}>
      <path d={drop(5)} fill="var(--color-amber)" />
      <path d="M20 12 L 41 12" {...stroke} />
      <path d={drop(18)} fill="var(--color-amber)" />
      <path d="M20 25 L 36 25" {...stroke} />
      <path d={drop(31)} fill="var(--color-amber)" />
      <path d="M20 38 L 31 38" {...stroke} />
    </svg>
  );
}

export function StampIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={className}>
      <rect x="8" y="10" width="32" height="28" rx="6" transform="rotate(-4 24 24)" {...stroke} stroke="var(--color-mess)" />
      <path d="M16 26 C 19 28, 20 30, 21 31 C 23 26, 26 21, 31 17" {...stroke} stroke="var(--color-mess)" strokeWidth={3.5} />
      <circle cx="41" cy="9" r="2" fill="var(--color-mess)" stroke="none" />
    </svg>
  );
}
