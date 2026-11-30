import Image from "next/image";
import { FOUNDERS } from "@/lib/site";

/** Cartoon portraits of the two people behind Whiskey Mess. */
export function Founders({ className = "" }: { className?: string }) {
  return (
    <figure className={`m-0 ${className}`}>
      <div className="flex items-start justify-center gap-5 sm:gap-8">
        {FOUNDERS.map((founder, i) => (
          <div key={founder.name} className="text-center">
            <div
              className={`ink-card overflow-hidden ${i % 2 ? "wobble-2 rotate-2" : "wobble -rotate-2"}`}
            >
              <Image
                src={founder.portrait}
                alt={`Cartoon portrait of ${founder.name} raising a glass of whisky`}
                width={240}
                height={240}
                className="h-36 w-36 object-cover sm:h-48 sm:w-48"
              />
            </div>
            {/* Body font on purpose: the marker face has no "č". */}
            <p className="mt-4 text-sm font-extrabold sm:text-base">
              {founder.displayName}
            </p>
          </div>
        ))}
      </div>
      <figcaption className="marker mt-4 text-center text-amber-deep">
        The resident hedonists
      </figcaption>
    </figure>
  );
}
