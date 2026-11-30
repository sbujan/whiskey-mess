import type { Metadata } from "next";
import { MessesmentCard } from "@/components/MessesmentCard";
import { CtaBlock } from "@/components/CtaBlock";
import { PriceBags, RatingGlasses } from "@/components/MessesmentIcons";
import { Squiggle } from "@/components/Squiggle";
import { getAllMessesments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Whiskey reviews for beginners: the Messesments",
  description:
    "Honest whiskey reviews from the Whiskey Mess newsletter. Every bottle bought by us, scored out of 10, and translated into plain English.",
  alternates: { canonical: "/messesments" },
};

export default function MessesmentsPage() {
  const messesments = getAllMessesments();

  return (
    <>
      <section className="px-6 pb-8 pt-14 text-center">
        <h1 className="display text-4xl sm:text-5xl">
          The <Squiggle color="var(--color-mess)">Messesments</Squiggle>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg font-semibold">
          Every bottle we&rsquo;ve reviewed, scored out of 10. We buy them
          ourselves, so the scores are honest and occasionally brutal.
        </p>
        <dl className="mx-auto mt-6 grid w-fit grid-cols-1 items-center gap-x-4 gap-y-3 sm:grid-cols-[auto_auto]">
          <dt className="m-0 flex justify-center sm:justify-end">
            <RatingGlasses score={10} />
          </dt>
          <dd className="marker m-0 text-amber-deep sm:text-left">
            the Messesment: full glasses out of 10
          </dd>
          <dt className="m-0 flex justify-center sm:justify-end">
            <PriceBags level={5} />
          </dt>
          <dd className="marker m-0 text-amber-deep sm:text-left">
            price: the more bags, the harder your wallet cries
          </dd>
        </dl>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {messesments.map((messesment, i) => (
            <MessesmentCard
              key={messesment.slug}
              messesment={messesment}
              index={i}
            />
          ))}
        </div>
      </section>

      <CtaBlock
        heading="Want the next one before everyone else?"
        subline="Subscribers get every new Messesment on Thursday, a week before it lands here. Plus Issue #0, instantly."
        showStack={false}
      />
    </>
  );
}
