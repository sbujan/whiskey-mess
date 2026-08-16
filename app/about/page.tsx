import type { Metadata } from "next";
import Image from "next/image";
import { CtaBlock } from "@/components/CtaBlock";
import { SplashDivider } from "@/components/SplashDivider";
import { Squiggle } from "@/components/Squiggle";

export const metadata: Metadata = {
  title: "About — the story",
  description:
    "Why a beginner started a whiskey newsletter: the story behind Whiskey Mess, what it promises, and what it will never be.",
};

const PROMISES = [
  "Plain English, always. Every fancy word gets translated on the spot.",
  "Honest scores. We buy our own bottles, so nobody can tell us what to think.",
  "Five minutes a week. Time-boxed, every Thursday, no homework.",
];

const NEVERS = [
  "A sponsored shill. If money ever changes hands, it'll say so in big letters.",
  "Snob content. Nobody here will ever taste 'forgotten library.'",
  "A gate-kept club. The only requirement is curiosity (and being 18+).",
];

export default function AboutPage() {
  return (
    <>
      <article className="px-6 py-14 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <header className="text-center">
            <h1 className="display text-4xl sm:text-5xl">
              The guy nodding along at the{" "}
              <Squiggle color="var(--color-mess)">tasting</Squiggle>
            </h1>
          </header>

          <div className="mt-10 space-y-5 text-lg font-semibold">
            <p>
              A few years ago, Sandro stood at a whisky tasting while a man in
              an actual tweed jacket described the dram as &ldquo;wet forest
              floor with a whisper of pipe tobacco.&rdquo; Sandro nodded. Sandro
              tasted caramel and, honestly, whisky. Everyone else nodded too.
              It occurred to him that possibly all of us were bluffing.
            </p>
            <p>
              That night he went home, tried to look up what &ldquo;cask
              strength&rdquo; meant, and fell into a swamp of jargon,
              gatekeeping, and 40-minute videos. The information existed — it
              was just wearing tweed.
            </p>
            <p>
              So Whiskey Mess is the newsletter he wishes someone had sent him:
              one 5-minute email a week that explains whiskey like a friend
              who&rsquo;s two bottles ahead of you, not a sommelier grading
              your palate. Along the way his partner in crime Anel joined, and
              the two resident hedonists have been messily working through
              shelves ever since.
            </p>
            <p>
              The name is the mission. Whiskey is allowed to be fun, spilled,
              mispronounced, and enjoyed with cola if that&rsquo;s your thing.
              The mess is the point.
            </p>
          </div>

          <SplashDivider color="amber" className="mt-12" />

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div className="ink-card wobble -rotate-1 p-6">
              <h2 className="display text-xl">What we promise</h2>
              <ul className="mt-4 space-y-3 pl-0">
                {PROMISES.map((promise) => (
                  <li key={promise} className="flex list-none items-baseline gap-2">
                    <span className="marker text-amber-deep">✓</span>
                    <span className="font-semibold">{promise}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ink-card wobble-2 rotate-1 p-6">
              <h2 className="display text-xl">What this will never be</h2>
              <ul className="mt-4 space-y-3 pl-0">
                {NEVERS.map((never) => (
                  <li key={never} className="flex list-none items-baseline gap-2">
                    <span className="marker text-mess">✗</span>
                    <span className="font-semibold">{never}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="mt-12 text-center">
            <div className="ink-card wobble mx-auto max-w-md rotate-1 p-3">
              <Image
                src="/img/brand/banner.png"
                alt="Whiskey Mess — cartoon glass of whiskey mid-slosh"
                width={640}
                height={274}
                className="h-auto w-full mix-blend-multiply"
              />
            </div>
            <figcaption className="marker mt-3 text-sm opacity-70">
              Official portrait of the editorial team&rsquo;s spirit animal.
            </figcaption>
          </figure>
        </div>
      </article>

      <CtaBlock
        heading="Come make a mess with us."
        subline="One free 5-minute email every Thursday — and Issue #0: The Whiskey Starter Kit in your inbox in 60 seconds."
      />
    </>
  );
}
