import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { Droplets } from "@/components/SplashDivider";
import { SOCIAL_LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "One click to go",
  robots: { index: false, follow: false },
};

/**
 * The second conversion (spec §5.6). Order matters:
 * 1. confirm email (framed as unlocking the bribe), 2. referral, 3. socials.
 */
export default function ThanksPage() {
  const sparkloopId = process.env.NEXT_PUBLIC_SPARKLOOP_ID;

  return (
    <div className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-2xl">
        {/* 1 — Confirm = unlock the bribe */}
        <div className="text-center">
          <Droplets className="mx-auto h-8 w-auto" />
          <h1 className="display mt-4 text-4xl sm:text-5xl">
            Issue #0 is waiting — one click away.
          </h1>
          <p className="mt-5 text-lg font-semibold">
            We just sent you a confirmation email. Click the button inside it
            and <strong className="font-extrabold">The Whiskey Starter Kit</strong>{" "}
            lands in your inbox instantly.
          </p>
        </div>

        <ol className="mx-auto mt-10 max-w-md space-y-4 pl-0">
          {[
            ["1", "Open your inbox (check spam — it happens to the best of us)"],
            ["2", "Click “Confirm my subscription”"],
            ["3", "Pour yourself Issue #0. That's it."],
          ].map(([step, text], i) => (
            <li
              key={step}
              className={`ink-card ${i % 2 ? "wobble-sm-2 rotate-[0.5deg]" : "wobble-sm -rotate-[0.5deg]"} flex list-none items-center gap-4 p-4`}
            >
              <span className="marker text-2xl text-mess">{step}</span>
              <span className="font-semibold">{text}</span>
            </li>
          ))}
        </ol>

        {/* 2 — SparkLoop referral */}
        <div className="mt-16 text-center">
          <Image
            src="/img/brand/pour-one-for-a-friend.png"
            alt="Pour one for a friend — two whiskey glasses clinking"
            width={640}
            height={213}
            className="mx-auto h-auto w-full max-w-md mix-blend-multiply"
          />
          <h2 className="display mt-4 text-2xl">
            Know another whiskey-curious friend?
          </h2>
          <p className="mt-3 font-semibold">
            Whiskey&rsquo;s better with company. Send them here and we&rsquo;ll
            both owe you one.
          </p>
          {/* SparkLoop upscribe widget renders here once NEXT_PUBLIC_SPARKLOOP_ID is set. */}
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
            <p className="marker mt-6 text-sm opacity-60">
              (Referral rewards are coming soon.)
            </p>
          )}
        </div>

        {/* 3 — Socials */}
        <div className="mt-16 text-center">
          <h2 className="display text-2xl">Meanwhile, on the internet</h2>
          <div className="mt-5 flex justify-center gap-4">
            {SOCIAL_LINKS.map((social, i) => (
              <a
                key={social.label}
                href={social.href}
                className={`btn btn-paper ${i % 2 ? "wobble-sm-2" : "wobble-sm"} px-5 py-2.5 no-underline`}
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
