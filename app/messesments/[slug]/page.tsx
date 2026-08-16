import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/MdxComponents";
import { MessesmentStamp } from "@/components/MessesmentStamp";
import { SplashDivider } from "@/components/SplashDivider";
import { CtaBlock } from "@/components/CtaBlock";
import { getAllMessesments, getMessesment } from "@/lib/content";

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
      `${messesment.meta.title}, reviewed and scored ${messesment.meta.score}/100 by Whiskey Mess.`,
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

  return (
    <>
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
              className="h-56 w-auto object-contain mix-blend-multiply"
            />
            <div>
              <p className="marker text-amber-deep">
                Messesment · {meta.priceBand} ·{" "}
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
        </div>
      </article>

      <CtaBlock
        heading="Liked this one? There's a new bottle every week."
        subline="Subscribers get each Messesment on Thursday, a week early — plus Issue #0: three starter bottles under €40, instantly."
        showStack={false}
      />
    </>
  );
}
