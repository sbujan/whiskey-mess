import Image from "next/image";
import Link from "next/link";
import { MessesmentStamp } from "./MessesmentStamp";
import { PriceBags, RatingGlasses } from "./MessesmentIcons";
import type { MessesmentMeta } from "@/lib/content";

const ROTATIONS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
const WOBBLES = ["wobble", "wobble-2"];

/** A stamp card in the Messesment archive grid (spec §5.4). */
export function MessesmentCard({
  messesment,
  index = 0,
}: {
  messesment: MessesmentMeta;
  index?: number;
}) {
  const rotation = ROTATIONS[index % ROTATIONS.length];
  const wobble = WOBBLES[index % WOBBLES.length];

  return (
    <Link
      href={`/messesments/${messesment.slug}`}
      className={`ink-card card-hover ${wobble} ${rotation} flex flex-col items-center p-6 text-center no-underline`}
    >
      <Image
        src={messesment.bottleImage}
        alt={`Illustrated bottle of ${messesment.title}`}
        width={140}
        height={187}
        className="h-52 w-auto object-contain"
      />
      <h3 className="display mt-4 text-2xl">{messesment.title}</h3>
      <dl className="mt-3 grid grid-cols-[auto_auto] items-center gap-x-3 gap-y-2">
        <dt className="marker text-right text-xs text-amber-deep">Score</dt>
        <dd className="m-0">
          <RatingGlasses score={messesment.score} />
        </dd>
        <dt className="marker text-right text-xs text-amber-deep">Price</dt>
        <dd className="m-0">
          <PriceBags level={messesment.priceLevel} />
        </dd>
      </dl>
      <div className="mt-4">
        <MessesmentStamp
          score={messesment.score}
          verdict={messesment.verdict}
          size="sm"
        />
      </div>
    </Link>
  );
}
