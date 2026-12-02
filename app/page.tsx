import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EmailCaptureForm } from "@/components/EmailCaptureForm";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { StickerQuote } from "@/components/StickerQuote";
import { MessesmentCard } from "@/components/MessesmentCard";
import { CtaBlock } from "@/components/CtaBlock";
import { FaqList, faqJsonLd, type FaqItem } from "@/components/FaqList";
import { Founders } from "@/components/Founders";
import { JsonLd } from "@/components/JsonLd";
import { Squiggle } from "@/components/Squiggle";
import { SplashDivider, Droplets } from "@/components/SplashDivider";
import {
  GlassIcon,
  PourIcon,
  QuillIcon,
  ShelfIcon,
  StillIcon,
} from "@/components/SectionIcons";
import { getAllMessesments } from "@/lib/content";
import {
  FOUNDERS,
  SITE_DEFINITION,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

// The five sections of every issue, in the order they arrive in the email.
const NEWSLETTER_SECTIONS = [
  {
    icon: QuillIcon,
    name: "The Distiller's Cut",
    line: "Our take on the single biggest thing in whisky this week. Short, opinionated, and it comes with a song of the week.",
  },
  {
    icon: ShelfIcon,
    name: "The Top Shelf",
    line: "The three stories that actually matter: what happened, why you should care, and a link if you want the rest.",
  },
  {
    icon: StillIcon,
    name: "Behind the Still",
    line: "One distillery, reviewed in plain English. (A still is the big copper kettle whisky is made in.)",
  },
  {
    icon: GlassIcon,
    name: "What We've Been Drinking",
    line: "One bottle we actually opened: where we drank it, nose, palate, finish, and the Messesment, our score out of 10.",
  },
  {
    icon: PourIcon,
    name: "Quick Pours",
    line: "Everything else worth a click, sorted for skimming: new releases, industry moves, auction watch.",
  },
];

// Phrased the way people ask search engines and AI assistants. Rendered on
// the page and mirrored word for word in the FAQPage JSON-LD.
const FAQ: FaqItem[] = [
  {
    q: "What is Whiskey Mess?",
    a: `${SITE_DEFINITION} It is written in plain English, for people who like whiskey more than they like whiskey jargon.`,
  },
  {
    q: "Who writes Whiskey Mess?",
    a: "Sandro Bujan and Marko \"Mes\" Mesiček, two friends who buy their own bottles and score them however they like.",
  },
  {
    q: "What's in each issue?",
    a: "Five short sections, always in the same order: The Distiller's Cut (our take on the week's biggest story, plus a song of the week), The Top Shelf (the three stories that matter), Behind the Still (a distillery review), What We've Been Drinking (a bottle review with our Messesment score out of 10), and Quick Pours (new releases, industry moves and auction watch).",
  },
  {
    q: "Do I need to know anything about whiskey?",
    a: "No. Every issue assumes you're starting from zero, and every fancy word gets translated in the same sentence it appears. If you already know your way around a shelf, you still get the news and the reviews, minus the lecture.",
  },
  {
    q: "What does it cost, and when does it arrive?",
    a: "Nothing, and every Thursday. Subscribe and Issue #0 lands in your inbox as soon as you confirm your email. An issue takes about five minutes to read.",
  },
  {
    q: "How do I subscribe?",
    a: "Type your email into any of the signup boxes on this page and hit the button. We'll send you a confirmation email; click the link inside and Issue #0 arrives straight away. That's it.",
  },
  {
    q: "Can I read Whiskey Mess before I subscribe?",
    a: "Yes. Every issue is published in the archive on this site about a week after subscribers get it, and all our bottle reviews are public on the Messesments page. Subscribers just read everything first, plus Issue #0, which is never published here.",
  },
  {
    q: "Can I unsubscribe any time?",
    a: "Yes. There's a one-click unsubscribe link at the bottom of every email. No questions, no guilt trip.",
  },
  {
    q: "What is a Messesment?",
    a: "It's our bottle review: mess plus assessment. Every whisky we review gets a score out of 10, shown as ten Glencairn glasses, plus a one-line verdict such as \"Glencairn Worthy\" or \"Top Shelf Gatekeep\". The price is shown separately as one to five money bags.",
  },
  {
    q: "What's a good first whiskey for a beginner?",
    a: "From the bottles we've reviewed: Glenmorangie 10 (The Original) is the friendliest single malt to start with, Buffalo Trace is a sweet, easy bourbon at around €30, and Monkey Shoulder is a crowd-pleasing blended malt for about €25 that also works in cocktails. If you're curious about smoke, Lagavulin 16 is the classic first peated whisky.",
  },
  {
    q: "Is it sponsored?",
    a: "No. We buy our own bottles and score them however we like. If that ever changes, we'll say so in letters this big.",
  },
  {
    q: "Where does the whisky news come from?",
    a: "We read the whisky press every week, from specialist sites like The Whiskey Wash and Whisky Intelligence to the auction houses' own results, and pick the three stories that matter most. Every story links to its original source.",
  },
  {
    q: "Is it whiskey or whisky?",
    a: "Both. Ireland and the United States spell it whiskey; Scotland, Canada and Japan spell it whisky. We cover all of it, so you'll see both spellings here, each where it belongs.",
  },
];

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/img/brand/logo.png`,
    description: SITE_DEFINITION,
    founder: FOUNDERS.map((founder) => ({
      "@type": "Person",
      name: founder.name,
    })),
    sameAs: SOCIAL_LINKS.map((social) => social.href).filter((href) =>
      href.startsWith("http")
    ),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  },
  faqJsonLd(FAQ),
];

export default function HomePage() {
  const latestMessesments = getAllMessesments().slice(0, 3);

  return (
    <>
      <JsonLd data={STRUCTURED_DATA} />

      {/* 1 — Hero: the squeeze. One goal, one form. */}
      <section className="px-6 pb-16 pt-12 sm:pt-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Image
            src="/img/brand/logo.png"
            alt="Whiskey Mess: a sloshing glass of whiskey"
            width={190}
            height={190}
            priority
            className="h-36 w-auto sm:h-44"
          />
          <h1 className="display mt-6 text-4xl sm:text-6xl">
            <span className="marker mb-3 block text-lg text-amber-deep sm:text-xl">
              The free weekly whiskey newsletter
            </span>{" "}
            A little bit risky, a whole lot of{" "}
            <Squiggle color="var(--color-mess)">whiskey</Squiggle>
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-semibold sm:text-xl">
            One free 5-minute email every Thursday: the week&rsquo;s biggest
            whisky stories, a distillery worth knowing, and a bottle we
            actually drank, scored out of 10. Subscribe and get{" "}
            <strong className="font-extrabold">
              Issue #0, The Whiskey Starter Kit
            </strong>
            , in your inbox in 60 seconds.
          </p>
          <div className="mt-8 flex w-full justify-center">
            <EmailCaptureForm id="signup" />
          </div>
          <p className="mt-5 font-bold">
            <Link
              href="/archive"
              className="text-mess underline decoration-2 underline-offset-4 hover:decoration-4"
            >
              Suspicious? Read past issues first →
            </Link>
          </p>
        </div>
      </section>
      <div id="hero-end" aria-hidden="true" />

      {/* 2 — Proof strip. Placeholder-ready; swap in real comments (never fake). */}
      <section className="bg-paper border-y-[3px] border-ink px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <p className="marker text-center text-lg text-amber-deep">
            As seen on TikTok · Reels · Shorts
          </p>
          {/* TODO: replace with real quotes from video comments as they come in. */}
          <div className="mt-8 flex flex-wrap items-start justify-center gap-6 sm:gap-10">
            <StickerQuote
              index={0}
              quote="This spot is reserved for your comment. Say something nice."
              attribution="you, soon (probably)"
            />
            <StickerQuote
              index={1}
              quote="Best five minutes of my Thursday."
              attribution="nobody yet. Be the first."
            />
            <StickerQuote
              index={2}
              quote="We read every comment. The good ones end up right here."
              attribution="management (both of us)"
            />
          </div>
        </div>
      </section>

      {/* 3 — What's inside: the five sections, in the order they arrive. */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-end justify-center gap-3">
            <h2 className="display text-center text-3xl sm:text-4xl">
              What&rsquo;s inside every issue
            </h2>
            <Droplets className="mb-2 h-6 w-auto" />
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-center text-lg font-semibold">
            {SITE_DEFINITION}
          </p>
          <ol className="mx-auto mt-10 max-w-2xl space-y-6 pl-0">
            {NEWSLETTER_SECTIONS.map((section, i) => (
              <li
                key={section.name}
                className={`ink-card ${i % 2 ? "wobble-sm-2 rotate-[0.5deg]" : "wobble-sm -rotate-[0.5deg]"} flex list-none items-center gap-5 p-5 sm:gap-7 sm:p-6`}
              >
                <span
                  aria-hidden="true"
                  className="display w-12 shrink-0 text-center text-6xl text-mess sm:w-16 sm:text-7xl"
                >
                  {i + 1}
                </span>
                <div>
                  <div className="flex items-center gap-3">
                    <section.icon className="h-9 w-9 shrink-0" />
                    <h3 className="display text-xl sm:text-2xl">
                      {section.name}
                    </h3>
                  </div>
                  <p className="mt-2 font-semibold leading-snug">
                    {section.line}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SplashDivider color="amber" />

      {/* 4 — Issue #0 showcase: sell the bribe, itemised as it really is. */}
      <section className="px-6 py-16 sm:py-20">
        <div className="ink-card wobble mx-auto grid max-w-5xl gap-8 p-8 sm:p-12 md:grid-cols-[auto_1fr] md:gap-12">
          <div className="relative mx-auto self-center">
            <Image
              src="/img/brand/bottle-label.png"
              alt="Illustrated Whiskey Mess bottle with a hand-drawn label"
              width={220}
              height={330}
              className="h-72 w-auto md:h-80"
            />
            <span className="marker absolute -bottom-7 -left-6 -rotate-6 text-sm text-mess">
              subscriber-only,
              <br />
              forever
            </span>
          </div>
          <div>
            <p className="marker text-amber-deep">The bribe, itemized</p>
            <h2 className="display mt-1 text-3xl sm:text-4xl">
              Issue #0: The Whiskey Starter Kit
            </h2>
            <p className="mt-3 font-semibold">
              Your first email. It never appears on this site. It goes to
              subscribers, and that&rsquo;s it.
            </p>
            <ul className="mt-5 space-y-3 pl-0">
              {[
                [
                  "The Distiller's Cut",
                  "a 100-year-old Macallan just sold for more than most houses. Guess the price before you open the email (you'll guess low)",
                ],
                [
                  "The Top Shelf",
                  "Diageo pauses its Special Releases, Maker's Mark goes Japanese with Mizunara oak, and India teams up with Scotland",
                ],
                [
                  "Behind the Still",
                  "Glenfiddich, the giant of Speyside, and how a stag ended up on its logo",
                ],
                [
                  "What We've Been Drinking",
                  "Michter's Small Batch Bourbon. Did it earn a spot on our top shelf? The score is for subscribers only",
                ],
                [
                  "Quick Pours",
                  "a 50-year-old Glenmorangie, English whisky's new protected status, and cask-investment scams",
                ],
              ].map(([name, line]) => (
                <li key={name} className="list-none">
                  <span className="marker text-mess">{name}:</span>{" "}
                  <span className="font-semibold">{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <EmailCaptureForm buttonLabel="Send me Issue #0 →" />
            </div>
          </div>
        </div>
      </section>

      {/* 5 — Latest Messesments. */}
      {latestMessesments.length > 0 && (
        <section className="px-6 py-16 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="display text-center text-3xl sm:text-4xl">
              Fresh <Squiggle>Messesments</Squiggle>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center font-semibold">
              Our whiskey reviews: bottles we bought ourselves, scored out of
              10.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {latestMessesments.map((messesment, i) => (
                <MessesmentCard
                  key={messesment.slug}
                  messesment={messesment}
                  index={i}
                />
              ))}
            </div>
            <p className="mt-10 text-center font-bold">
              <Link
                href="/messesments"
                className="text-mess underline decoration-2 underline-offset-4 hover:decoration-4"
              >
                All Messesments →
              </Link>
            </p>
          </div>
        </section>
      )}

      <SplashDivider color="mess" flip />

      {/* 6 — Who's behind this. */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="display text-3xl sm:text-4xl">
            Who&rsquo;s behind this?
          </h2>
          <Founders className="mt-8" />
          <p className="mt-6 text-lg font-semibold">
            A few years ago, Sandro Bujan stood at a whisky tasting while Mes
            (Marko) in an actual tweed jacket described the dram as &ldquo;wet
            forest floor with a whisper of pipe tobacco.&rdquo; Sandro nodded.
            He understood absolutely nothing. A lot of bottles later, the two
            of them write Whiskey Mess, the newsletter they wish someone had
            sent them: plain English, honest scores, zero tweed.
          </p>
          <p className="mt-5 font-bold">
            <Link
              href="/about"
              className="text-mess underline decoration-2 underline-offset-4 hover:decoration-4"
            >
              The full story →
            </Link>
          </p>
        </div>
      </section>

      {/* 7 — FAQ: the objections, phrased the way people actually ask them. */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="display text-center text-3xl sm:text-4xl">
            Fair questions
          </h2>
          <FaqList items={FAQ} columns={2} className="mt-10" />
        </div>
      </section>

      {/* 8 — Final CTA block. */}
      <CtaBlock />

      <StickyMobileCta />
    </>
  );
}
