import { RatingGlasses } from "./MessesmentIcons";

/**
 * The Messesment Stamp — THE signature element (spec §4.4).
 * A rotated rubber-stamp badge: the score as 10 Glencairn glasses plus a
 * one-line verdict.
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
      pad: "px-4 py-2",
      label: "text-[0.55rem]",
      glasses: "sm",
      verdict: "text-[0.7rem]",
    },
    md: {
      pad: "px-6 py-3",
      label: "text-[0.65rem]",
      glasses: "md",
      verdict: "text-sm",
    },
    lg: {
      pad: "px-8 py-4",
      label: "text-xs",
      glasses: "md",
      verdict: "text-lg",
    },
  } as const;
  const s = sizes[size];

  return (
    <div
      className={`inline-block -rotate-3 border-[3px] border-mess p-1 wobble-sm ${className}`}
      style={{ color: "var(--color-mess)" }}
    >
      <div
        className={`flex flex-col items-center border-2 border-dashed border-mess wobble-sm ${s.pad}`}
      >
        <span className={`marker tracking-[0.35em] ${s.label}`}>
          MESSESMENT
        </span>
        <RatingGlasses score={score} size={s.glasses} className="my-1.5" />
        <span
          className={`marker max-w-[18rem] text-center uppercase leading-tight ${s.verdict}`}
        >
          {verdict}
        </span>
      </div>
    </div>
  );
}
