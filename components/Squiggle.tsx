/** Hand-drawn squiggle underline for key headline words (spec §4.4). */
export function Squiggle({
  children,
  color = "var(--color-amber)",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 16"
        fill="none"
        preserveAspectRatio="none"
        className="absolute -bottom-[0.18em] left-0 h-[0.22em] w-full"
      >
        <path
          d="M4 11 C 32 3, 62 14, 92 8 C 122 2, 152 13, 182 7 C 196 4, 208 8, 216 6"
          stroke={color}
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
