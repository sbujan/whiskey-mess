import Image from "next/image";
import Link from "next/link";
import { MessesmentStamp } from "./MessesmentStamp";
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
        className="h-44 w-auto object-contain mix-blend-multiply"
      />
      <h3 className="display mt-4 text-2xl">{messesment.title}</h3>
      <p className="marker mt-1 text-amber-deep" aria-label={`Price band ${messesment.priceBand}`}>
        {messesment.priceBand}
        <span className="opacity-30">
          {"€€€".slice(messesment.priceBand.length)}
        </span>
      </p>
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
