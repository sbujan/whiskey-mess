import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/MdxComponents";
import { SplashDivider } from "@/components/SplashDivider";
import { CtaBlock } from "@/components/CtaBlock";
import { getAllIssues, getIssue } from "@/lib/content";

export function generateStaticParams() {
  return getAllIssues().map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) return {};
  return {
    title: issue.meta.title,
    description: issue.meta.description,
    alternates: { canonical: `/archive/${slug}` },
  };
}

export default async function IssuePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue) notFound();
  const { meta, content } = issue;

  return (
    <>
      <article className="px-6 py-14">
        <div className="mx-auto max-w-2xl">
          <header className="text-center">
            <p className="marker text-amber-deep">
              {new Date(meta.date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <h1 className="display mt-2 text-4xl sm:text-5xl">{meta.title}</h1>
          </header>
          <SplashDivider color="amber" className="mt-10" />
          <div className="mt-2">
            <MDXRemote source={content} components={mdxComponents} />
          </div>
        </div>
      </article>

      <CtaBlock
        heading="You just read this a week late."
        subline="Subscribers got it Thursday morning. Fix that and get Issue #0: The Whiskey Starter Kit in your inbox instantly."
        showStack={false}
      />
    </>
  );
}
