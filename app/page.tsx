import Image from "next/image";
import Link from "next/link";
import { EmailCaptureForm } from "@/components/EmailCaptureForm";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { StickerQuote } from "@/components/StickerQuote";
import { MessesmentCard } from "@/components/MessesmentCard";
import { CtaBlock } from "@/components/CtaBlock";
import { Squiggle } from "@/components/Squiggle";
import { SplashDivider, Droplets } from "@/components/SplashDivider";
import {
  GlassIcon,
  ShelfIcon,
  StillIcon,
  StampIcon,
} from "@/components/SectionIcons";
import { getAllMessesments } from "@/lib/content";

const NEWSLETTER_SECTIONS = [
  {
    icon: GlassIcon,
    name: "First Pour",
    line: "A short, human hello. What we're drinking, what went wrong this week.",
  },
  {
    icon: ShelfIcon,
    name: "Top Shelf",
    line: "Whiskey news that's actually useful to a beginner. No press releases.",
  },
  {
    icon: StillIcon,
    name: "Behind the Still",
    line: "One distillery, explained in plain English. (A still is the big copper kettle whiskey is made in.)",
  },
  {
    icon: StampIcon,
    name: "Messesment",
    line: "Our bottle review, scored out of 10. Mess + assessment. We're very proud of it.",
  },
];

const FAQ = [
  {
    q: "I know nothing about whiskey.",
    a: "Perfect. That's exactly who this is for. Every issue assumes you're starting from zero, and every fancy word gets translated in the same sentence it appears.",
  },
  {
    q: "Is this sponsored?",
    a: "No. We buy our own bottles and score them however we like. If that ever changes, we'll say so in letters this big.",
  },
  {
    q: "What does it cost?",
    a: "Nothing. It's a free email. The only thing you can lose is the belief that whiskey is complicated.",
  },
  {
    q: "How long is an issue?",
    a: "About 5 minutes. Shorter than the queue at the bar, longer than our patience for snobs.",
  },
];

export default function HomePage() {
  const latestMessesments = getAllMessesments().slice(0, 3);

  return (
    <>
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
            A little bit risky, a whole lot of{" "}
            <Squiggle color="var(--color-mess)">whiskey</Squiggle>
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-semibold sm:text-xl">
            One free 5-minute email every Thursday: what to buy, what to skip,
            and what all the words on the label actually mean. Subscribe and get{" "}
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

      {/* 3 — What's inside: the four sections as cartoon panels. */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-end justify-center gap-3">
            <h2 className="display text-center text-3xl sm:text-4xl">
              What&rsquo;s inside every issue
            </h2>
            <Droplets className="mb-2 h-6 w-auto" />
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {NEWSLETTER_SECTIONS.map((section, i) => (
              <div
                key={section.name}
                className={`ink-card ${i % 2 ? "wobble-2 rotate-1" : "wobble -rotate-1"} p-6`}
              >
                <section.icon className="h-12 w-12" />
                <h3 className="display mt-4 text-xl">{section.name}</h3>
                <p className="mt-2 text-[0.95rem] font-semibold leading-snug">
                  {section.line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SplashDivider color="amber" />

      {/* 4 — Issue #0 showcase: sell the bribe. */}
      <section className="px-6 py-16 sm:py-20">
        <div className="ink-card wobble mx-auto grid max-w-5xl gap-8 p-8 sm:p-12 md:grid-cols-[auto_1fr] md:gap-12">
          <div className="relative mx-auto">
            <Image
              src="/img/brand/bottle-label.png"
              alt="Illustrated Whiskey Mess bottle with a hand-drawn label"
              width={220}
              height={330}
              className="h-72 w-auto md:h-80"
            />
            <span className="marker absolute -bottom-4 -left-6 -rotate-6 text-sm text-mess">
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
                ["First Pour", "why Whiskey Mess exists, from the humans behind it"],
                ["Top Shelf", "the only 10 whiskey words you actually need"],
                ["Behind the Still", "how whiskey is actually made, in 2 minutes"],
                ["Messesment", "3 starter bottles under €40, stamped and scored"],
              ].map(([name, line]) => (
                <li key={name} className="flex list-none items-baseline gap-2">
                  <span className="marker whitespace-nowrap text-mess">{name}:</span>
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

      {/* 6 — Story snippet. */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="display text-3xl">Who&rsquo;s behind this?</h2>
          <p className="mt-5 text-lg font-semibold">
            Whiskey Mess exists because Sandro once stood at a tasting, nodded
            at the phrase &ldquo;wet forest floor,&rdquo; and understood
            absolutely nothing. A lot of bottles later, he and Marko (Mes) are
            making the newsletter they wish someone had sent them: plain
            English, honest scores, zero tweed. We&rsquo;re maybe two bottles
            ahead of you. That&rsquo;s the whole qualification.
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

      {/* 7 — FAQ: exactly the objections. */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="display text-center text-3xl sm:text-4xl">
            Fair questions
          </h2>
          <div className="mt-10 space-y-5">
            {FAQ.map((item, i) => (
              <details
                key={item.q}
                className={`ink-card ${i % 2 ? "wobble-sm-2 rotate-[0.5deg]" : "wobble-sm -rotate-[0.5deg]"} group p-5`}
              >
                <summary className="cursor-pointer list-none text-lg font-extrabold marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="marker mr-2 text-amber-deep group-open:hidden">
                    +
                  </span>
                  <span className="marker mr-2 hidden text-amber-deep group-open:inline">
                    -
                  </span>
                  &ldquo;{item.q}&rdquo;
                </summary>
                <p className="mt-3 font-semibold">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8 — Final CTA block. */}
      <CtaBlock />

      <StickyMobileCta />
    </>
  );
}
