import type { Metadata } from "next";
import { CtaBlock } from "@/components/CtaBlock";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What Whiskey Mess collects (your email, basically), why, and your rights under GDPR.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "What we collect",
    body: (
      <>
        Your email address, when you subscribe. If you arrived from one of our
        videos, we also record which one (via short tags in the link, like
        &ldquo;utm_source&rdquo;), so we know which videos are worth making
        more of. That&rsquo;s the list.
      </>
    ),
  },
  {
    heading: "What we do with it",
    body: (
      <>
        We send you the newsletter you asked for. We don&rsquo;t sell your
        address, rent it, trade it for bottles, or share it with anyone beyond
        the services below that make the newsletter physically possible.
      </>
    ),
  },
  {
    heading: "Who processes it",
    body: (
      <>
        <strong>beehiiv</strong> (our newsletter platform) stores the subscriber
        list and sends the emails. <strong>Vercel</strong> hosts this website.
        We use <strong>Google Analytics 4</strong> to understand which pages
        and videos bring people here; it uses cookies to tell visitors apart,
        and the data sits in Google&rsquo;s tools under our account.
      </>
    ),
  },
  {
    heading: "Your rights (GDPR)",
    body: (
      <>
        You can unsubscribe with one click. The link is at the bottom of every
        email, no guilt trip attached. You can also ask us to show you,
        correct, or permanently delete everything we have about you (which is,
        again, an email address). Write to{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-bold text-mess underline decoration-2 underline-offset-4"
        >
          {CONTACT_EMAIL}
        </a>{" "}
        and we&rsquo;ll sort it out.
      </>
    ),
  },
  {
    heading: "How long we keep it",
    body: (
      <>
        As long as you&rsquo;re subscribed. Unsubscribe and beehiiv marks you
        inactive; ask for deletion and you&rsquo;re gone entirely.
      </>
    ),
  },
  {
    heading: "Changes",
    body: (
      <>
        If this policy ever changes in a way that matters, we&rsquo;ll say so
        in the newsletter itself, not bury it in a footer.
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <article className="px-6 py-14 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="display text-4xl sm:text-5xl">Privacy policy</h1>
          <p className="mt-4 text-lg font-semibold">
            The short version: we collect your email address so we can send you
            emails. Here&rsquo;s the slightly longer version.
          </p>
          <div className="mt-10 space-y-8">
            {SECTIONS.map((section) => (
              <section key={section.heading}>
                <h2 className="display text-2xl">{section.heading}</h2>
                <p className="mt-3 font-semibold">{section.body}</p>
              </section>
            ))}
          </div>
          <p className="marker mt-10 text-sm opacity-60">
            Last updated: 16 August 2026
          </p>
        </div>
      </article>

      <CtaBlock
        heading="That's the whole policy."
        subline="Now that you know exactly what happens to your email address, feel free to hand it over."
        showStack={false}
      />
    </>
  );
}
