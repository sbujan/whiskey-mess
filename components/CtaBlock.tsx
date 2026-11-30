import { EmailCaptureForm } from "./EmailCaptureForm";
import { SplashBlob } from "./SplashDivider";

const OFFER_STACK = [
  "Issue #0: The Whiskey Starter Kit, in your inbox instantly",
  "One 5-minute email every Thursday. That's the whole time commitment.",
  "The three whisky stories that matter, and why you should care",
  "One distillery and one bottle reviewed every week, scored out of 10",
  "Subscribers read every issue a week before it hits the public archive",
];

function InkCheck() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="mt-1 h-5 w-5 shrink-0"
    >
      <path
        d="M3 13 C 7 15, 9 18, 10 20 C 13 13, 17 7, 22 3"
        stroke="var(--color-mess)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * End-of-page conversion block: big splash background, repeat the form
 * (spec §5.1.8). Every page bottoms out here — no dead ends.
 */
export function CtaBlock({
  heading = "One email. Every Thursday. Zero tweed.",
  subline = "Subscribe and Issue #0, The Whiskey Starter Kit, is in your inbox in 60 seconds.",
  showStack = true,
  formId,
}: {
  heading?: string;
  subline?: string;
  showStack?: boolean;
  formId?: string;
}) {
  return (
    <section className="isolate relative overflow-hidden px-6 py-20 sm:py-24">
      <SplashBlob
        color="amber"
        className="absolute left-1/2 top-1/2 -z-10 h-[130%] w-auto -translate-x-1/2 -translate-y-1/2 opacity-90"
      />
      <div className="ink-card wobble mx-auto max-w-2xl p-8 sm:p-12">
        <h2 className="display text-3xl sm:text-4xl">{heading}</h2>
        <p className="mt-3 text-lg font-semibold">{subline}</p>
        {showStack && (
          <ul className="mt-6 space-y-2.5 pl-0">
            {OFFER_STACK.map((item) => (
              <li key={item} className="flex list-none items-start gap-2.5">
                <InkCheck />
                <span className="font-semibold">{item}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-8">
          <EmailCaptureForm id={formId} />
        </div>
      </div>
    </section>
  );
}
