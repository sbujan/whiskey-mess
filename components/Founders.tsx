import Image from "next/image";
import { FOUNDER_PORTRAITS, PORTRAIT_NAMES } from "@/lib/site";

/** Cartoon portraits of the two people behind Whiskey Mess. */
export function Founders({ className = "" }: { className?: string }) {
  return (
    <figure className={`m-0 ${className}`}>
      <div className="flex items-start justify-center gap-5 sm:gap-8">
        {FOUNDER_PORTRAITS.map((src, i) => (
          <div key={src} className="text-center">
            <div
              className={`ink-card overflow-hidden ${i % 2 ? "wobble-2 rotate-2" : "wobble -rotate-2"}`}
            >
              <Image
                src={src}
                alt={
                  PORTRAIT_NAMES
                    ? `Cartoon portrait of ${PORTRAIT_NAMES[i]} raising a glass of whisky`
                    : "Cartoon portrait of one of the two Whiskey Mess founders raising a glass of whisky"
                }
                width={240}
                height={240}
                className="h-36 w-36 object-cover sm:h-48 sm:w-48"
              />
            </div>
            {PORTRAIT_NAMES && (
              <p className="marker mt-3 text-sm">{PORTRAIT_NAMES[i]}</p>
            )}
          </div>
        ))}
      </div>
      <figcaption className="marker mt-5 text-center text-amber-deep">
        Sandro Bujan and Marko &ldquo;Mes&rdquo; Mesicek, the resident
        hedonists
      </figcaption>
    </figure>
  );
}
