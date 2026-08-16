const ROTATIONS = ["-rotate-2", "rotate-2", "-rotate-1"];
const WOBBLES = ["wobble", "wobble-2", "wobble"];

/** Rotated sticker-quote for the proof strip (spec §5.1.2). */
export function StickerQuote({
  quote,
  attribution,
  index = 0,
}: {
  quote: string;
  attribution: string;
  index?: number;
}) {
  return (
    <figure
      className={`ink-card ${WOBBLES[index % 3]} ${ROTATIONS[index % 3]} m-0 max-w-xs p-5`}
    >
      <blockquote className="m-0 font-bold leading-snug">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="marker mt-2 text-sm text-amber-deep">
        {attribution}
      </figcaption>
    </figure>
  );
}
