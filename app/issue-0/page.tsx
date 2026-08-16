import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/MdxComponents";
import { SplashDivider } from "@/components/SplashDivider";
import { getIssueZero } from "@/lib/content";

/**
 * The bribe (spec §5.3). Subscriber-only, forever: noindex, never linked
 * from the site — only from the beehiiv welcome email.
 */
export const metadata: Metadata = {
  title: "Issue #0 — The First Pour",
  robots: { index: false, follow: false },
};

export default function IssueZeroPage() {
  const { meta, content } = getIssueZero();
  const sparkloopId = process.env.NEXT_PUBLIC_SPARKLOOP_ID;

  return (
    <article className="px-6 py-14 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <header className="text-center">
          <Image
            src="/img/brand/logo-newsletter.png"
            alt="Whiskey Mess Newsletter"
            width={640}
            height={213}
            priority
            className="mx-auto h-auto w-full max-w-md mix-blend-multiply"
          />
          <p className="marker mt-6 text-amber-deep">
            Issue #0 · The Starter Kit · Subscriber-only
          </p>
          <h1 className="display mt-2 text-4xl sm:text-5xl">{meta.title}</h1>
        </header>

        <SplashDivider color="amber" className="mt-10" />

        <div className="mt-4">
          <MDXRemote source={content} components={mdxComponents} />
        </div>

        {/* Referral ask — the reader's highest-excitement moment is right now (§5.3). */}
        <aside className="mt-16 text-center">
          <Image
            src="/img/brand/pour-one-for-a-friend.png"
            alt="Pour one for a friend — two whiskey glasses clinking"
            width={640}
            height={213}
            className="mx-auto h-auto w-full max-w-md mix-blend-multiply"
          />
          <h2 className="display mt-6 text-2xl sm:text-3xl">
            Know someone who&rsquo;d drink to this?
          </h2>
          <p className="mt-3 font-semibold">
            Whiskey&rsquo;s better with company. Share Whiskey Mess with a
            whiskey-curious friend and we&rsquo;ll both owe you one.
          </p>
          {/* SparkLoop referral widget renders here once NEXT_PUBLIC_SPARKLOOP_ID is set. */}
          {sparkloopId ? (
            <>
              <div id="sparkloop-widget" className="mt-6" />
              <Script
                src={`https://js.sparkloop.app/team_${sparkloopId}.js`}
                data-sparkloop
                strategy="afterInteractive"
              />
            </>
          ) : (
            <a
              href="#"
              className="btn btn-mess wobble-sm mt-6 no-underline"
              aria-disabled="true"
            >
              Share your referral link →
            </a>
          )}
        </aside>
      </div>
    </article>
  );
}
