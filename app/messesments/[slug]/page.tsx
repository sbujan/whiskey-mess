import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/MdxComponents";
import { MessesmentStamp } from "@/components/MessesmentStamp";
import { PriceBags } from "@/components/MessesmentIcons";
import { SplashDivider } from "@/components/SplashDivider";
import { CtaBlock } from "@/components/CtaBlock";
import { FaqList, faqJsonLd } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { getAllMessesments, getMessesment } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return getAllMessesments().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const messesment = getMessesment(slug);
  if (!messesment) return {};
  return {
    title: `${messesment.meta.title} review for beginners`,
    description:
      messesment.meta.summary ??
      `${messesment.meta.title}, reviewed and scored ${messesment.meta.score}/10 by Whiskey Mess.`,
    alternates: { canonical: `/messesments/${slug}` },
  };
}

export default async function MessesmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const messesment = getMessesment(slug);
  if (!messesment) notFound();
  const { meta, content } = messesment;

  // SEO play: Review + FAQ rich-result data for "[bottle] review" searches.
  const structuredData: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Review",
      itemReviewed: { "@type": "Product", name: meta.title },
      reviewRating: {
        "@type": "Rating",
        ratingValue: meta.score,
        bestRating: 10,
        worstRating: 0,
      },
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      datePublished: meta.date,
    },
  ];
  if (meta.faq?.length) {
    structuredData.push(faqJsonLd(meta.faq));
  }

  return (
    <>
      <JsonLd data={structuredData} />
      <article className="px-6 py-14">
        <div className="mx-auto max-w-2xl">
          {/* Stamp hero */}
          <header className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <Image
              src={meta.bottleImage}
              alt={`Illustrated bottle of ${meta.title}`}
              width={180}
              height={240}
              priority
              className="h-64 w-auto object-contain"
            />
            <div>
              <p className="marker text-amber-deep">
                Messesment ·{" "}
                {new Date(meta.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <h1 className="display mt-2 text-4xl sm:text-5xl">
                {meta.title}
              </h1>
              <div className="mt-5">
                <MessesmentStamp score={meta.score} verdict={meta.verdict} />
              </div>
              <dl className="mx-auto mt-6 grid w-fit grid-cols-[auto_auto] items-center gap-x-4 gap-y-3 text-left sm:mx-0">
                <dt className="marker text-sm text-amber-deep">Price</dt>
                <dd className="m-0 flex items-center gap-2">
                  <PriceBags level={meta.priceLevel} size="md" />
                  {meta.priceEuro && (
                    <span className="marker text-amber-deep">
                      ~€{meta.priceEuro}
                    </span>
                  )}
                </dd>
              </dl>
            </div>
          </header>

          {/* What a beginner should know */}
          {meta.beginnerNote && (
            <aside className="ink-card wobble-2 rotate-[0.5deg] mt-12 p-6">
              <p className="marker text-amber-deep">
                What a beginner should know
              </p>
              <p className="mt-2 font-semibold">{meta.beginnerNote}</p>
            </aside>
          )}

          <SplashDivider color="amber" className="mt-12" />

          <div className="mt-2">
            <MDXRemote source={content} components={mdxComponents} />
          </div>

          {/* Pro tip */}
          {meta.proTip && (
            <aside className="ink-card wobble -rotate-1 mt-10 p-6">
              <p className="marker text-mess">Pro tip</p>
              <p className="mt-2 font-semibold">{meta.proTip}</p>
            </aside>
          )}

          {/* FAQ */}
          {meta.faq && meta.faq.length > 0 && (
            <section className="mt-14">
              <h2 className="display text-2xl sm:text-3xl">
                {meta.title}: fair questions
              </h2>
              <FaqList items={meta.faq} className="mt-6" />
            </section>
          )}
        </div>
      </article>

      <CtaBlock
        heading="Liked this one? There's a new bottle every week."
        subline="Subscribers get each Messesment on Thursday, a week early, plus Issue #0 in their inbox instantly."
        showStack={false}
      />
    </>
  );
}
