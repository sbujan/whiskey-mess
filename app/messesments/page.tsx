import type { Metadata } from "next";
import { MessesmentCard } from "@/components/MessesmentCard";
import { CtaBlock } from "@/components/CtaBlock";
import { Squiggle } from "@/components/Squiggle";
import { getAllMessesments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Messesments: honest bottle reviews for beginners",
  description:
    "Every bottle we've reviewed, stamped and scored out of 100. Unsponsored, unpretentious, and translated into plain English.",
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
          Every bottle we&rsquo;ve reviewed, scored out of 100. We buy them
          ourselves, so the scores are honest and occasionally brutal.
        </p>
        <p className="marker mt-3 text-amber-deep">
          € under 30 &nbsp;·&nbsp; €€ 30 to 60 &nbsp;·&nbsp; €€€ the good-decision zone
        </p>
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
