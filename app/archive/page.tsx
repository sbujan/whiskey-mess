import type { Metadata } from "next";
import Link from "next/link";
import { CtaBlock } from "@/components/CtaBlock";
import { Droplets } from "@/components/SplashDivider";
import { getAllIssues } from "@/lib/content";

export const metadata: Metadata = {
  title: "Newsletter archive: past issues",
  description:
    "Past issues of the Whiskey Mess whiskey newsletter, published a week after subscribers get them. Read before you commit.",
  alternates: { canonical: "/archive" },
};

export default function ArchivePage() {
  const issues = getAllIssues();

  return (
    <>
      <section className="px-6 pb-8 pt-14 text-center">
        <h1 className="display text-4xl sm:text-5xl">The Archive</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg font-semibold">
          Every issue lands here about a week after subscribers get it. Skeptics
          welcome: this is the proof shelf. No email required.
        </p>
      </section>

      <section className="px-6 py-10">
        <div className="mx-auto max-w-2xl">
          {issues.length === 0 ? (
            <div className="ink-card wobble -rotate-1 p-8 text-center sm:p-10">
              <Droplets className="mx-auto h-8 w-auto" />
              <h2 className="display mt-4 text-2xl">
                The shelf is still empty.
              </h2>
              <p className="mt-4 font-semibold">
                Whiskey Mess is brand new. The first issue goes out to
                subscribers on Thursday, and shows up here a week later.
                Subscribers always drink first.
              </p>
              <p className="marker mt-4 text-amber-deep">
                Skip the wait: subscribe below and get Issue #0 today.
              </p>
            </div>
          ) : (
            <ol className="space-y-6 pl-0">
              {issues.map((issue, i) => (
                <li key={issue.slug} className="list-none">
                  <Link
                    href={`/archive/${issue.slug}`}
                    className={`ink-card card-hover ${i % 2 ? "wobble-2 rotate-[0.5deg]" : "wobble -rotate-[0.5deg]"} block p-6 no-underline`}
                  >
                    <p className="marker text-sm text-amber-deep">
                      {new Date(issue.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                    <h2 className="display mt-1 text-2xl">{issue.title}</h2>
                    {issue.description && (
                      <p className="mt-2 font-semibold">{issue.description}</p>
                    )}
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <CtaBlock
        heading="Why read a week late?"
        subline="Subscribers get every issue Thursday morning, plus Issue #0: The Whiskey Starter Kit, instantly. The archive is just the leftovers."
        showStack={false}
      />
    </>
  );
}
