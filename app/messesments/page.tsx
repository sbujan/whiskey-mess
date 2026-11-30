import type { Metadata } from "next";
import { MessesmentCard } from "@/components/MessesmentCard";
import { CtaBlock } from "@/components/CtaBlock";
import { FaqList, faqJsonLd, type FaqItem } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PriceBags, RatingGlasses } from "@/components/MessesmentIcons";
import { Squiggle } from "@/components/Squiggle";
import { getAllMessesments, type MessesmentMeta } from "@/lib/content";

export const metadata: Metadata = {
  title: "Whiskey reviews for beginners: the Messesments",
  description:
    "Honest whiskey reviews from the Whiskey Mess newsletter. Every bottle bought by us, scored out of 10, and translated into plain English.",
  alternates: { canonical: "/messesments" },
};

/** Built from the reviews themselves, so the answers stay true as bottles are added. */
function buildFaq(messesments: MessesmentMeta[]): FaqItem[] {
  const faq: FaqItem[] = [
    {
      q: "How does the Messesment score work?",
      a: "Every bottle gets a score out of 10, shown as ten Glencairn glasses: the more full glasses, the better we think it is. A decimal score fills part of the next glass. Each score comes with a one-line verdict such as \"Glencairn Worthy\" or \"Top Shelf Gatekeep\".",
    },
    {
      q: "What do the money bags mean?",
      a: "They show the price range, from one bag (cheap and cheerful) to five (special occasion, or a very understanding bank). Each review page also lists the rough price we paid in euros.",
    },
    {
      q: "Are Whiskey Mess reviews sponsored?",
      a: "No. We buy every bottle ourselves and score it however we like. If that ever changes, the review will say so clearly.",
    },
  ];

  if (messesments.length > 0) {
    const best = [...messesments].sort((a, b) => b.score - a.score)[0];
    faq.push({
      q: "Which whiskey has the highest Messesment score?",
      a: `So far it's ${best.title}, at ${best.score} out of 10 ("${best.verdict}"). The ranking changes as we review more bottles, so check back.`,
    });

    const priced = messesments.filter((m) => m.priceEuro);
    if (priced.length > 0) {
      const cheapest = [...priced].sort(
        (a, b) => (a.priceEuro ?? 0) - (b.priceEuro ?? 0)
      )[0];
      faq.push({
        q: "What's the cheapest whiskey you've reviewed?",
        a: `${cheapest.title}, at around €${cheapest.priceEuro}, scored ${cheapest.score} out of 10. Proof that a good bottle doesn't have to hurt.`,
      });
    }
  }

  return faq;
}

export default function MessesmentsPage() {
  const messesments = getAllMessesments();
  const faq = buildFaq(messesments);

  return (
    <>
      <JsonLd data={faqJsonLd(faq)} />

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

      <section className="px-6 py-12">
        <div className="mx-auto max-w-2xl">
          <h2 className="display text-center text-3xl sm:text-4xl">
            How we score
          </h2>
          <FaqList items={faq} className="mt-8" />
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
