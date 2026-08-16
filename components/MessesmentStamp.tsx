/**
 * The Messesment Stamp — THE signature element (spec §4.4).
 * A rotated rubber-stamp badge: score + one-line verdict.
 */
export function MessesmentStamp({
  score,
  verdict,
  size = "md",
  className = "",
}: {
  score: number;
  verdict: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: {
      pad: "px-3 py-1.5",
      label: "text-[0.55rem]",
      score: "text-2xl",
      outOf: "text-xs",
      verdict: "text-[0.7rem]",
    },
    md: {
      pad: "px-5 py-3",
      label: "text-[0.65rem]",
      score: "text-4xl",
      outOf: "text-sm",
      verdict: "text-sm",
    },
    lg: {
      pad: "px-7 py-4",
      label: "text-xs",
      score: "text-6xl",
      outOf: "text-lg",
      verdict: "text-lg",
    },
  }[size];

  return (
    <div
      className={`inline-block -rotate-6 border-[3px] border-mess p-1 wobble-sm ${className}`}
      style={{ color: "var(--color-mess)" }}
    >
      <div
        className={`flex flex-col items-center border-2 border-dashed border-mess wobble-sm ${sizes.pad}`}
      >
        <span className={`marker tracking-[0.35em] ${sizes.label}`}>
          MESSESMENT
        </span>
        <span className={`marker leading-none ${sizes.score}`}>
          {score}
          <span className={`${sizes.outOf}`}>/100</span>
        </span>
        <span
          className={`marker mt-0.5 max-w-[16rem] text-center uppercase leading-tight ${sizes.verdict}`}
        >
          {verdict}
        </span>
      </div>
    </div>
  );
}
