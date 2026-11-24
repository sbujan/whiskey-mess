"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

type Status = "idle" | "loading" | "already" | "error";

/** Merge UTM params captured on landing (sessionStorage) with the current URL. */
function collectUtms(): Record<string, string> {
  const utms: Record<string, string> = {};
  try {
    const stored = sessionStorage.getItem("wm_utm");
    if (stored) Object.assign(utms, JSON.parse(stored));
  } catch {
    // sessionStorage unavailable — fall through to URL params
  }
  const params = new URLSearchParams(window.location.search);
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = params.get(key);
    if (value) utms[key] = value;
  }
  return utms;
}

export function EmailCaptureForm({
  id,
  buttonLabel = "Get Issue #0 →",
  microcopy = true,
}: {
  id?: string;
  buttonLabel?: string;
  microcopy?: boolean;
}) {
  const router = useRouter();
  const inputId = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [splashing, setSplashing] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading" || splashing) return;

    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (!email) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          ...collectUtms(),
          referring_site: window.location.href,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        status?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "That didn't pour right. Try again?");
        return;
      }

      if (data.status === "already") {
        setStatus("already");
        setMessage("You're in already. Go check Thursday's issue.");
        return;
      }

      // Direct gtag when GA4 runs standalone; dataLayer event for GTM
      // (pick it up with a Custom Event trigger named "signup").
      if (typeof window.gtag === "function") {
        window.gtag("event", "signup", { method: "email_form" });
      } else {
        window.dataLayer?.push({ event: "signup" });
      }
      setSplashing(true);
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setTimeout(() => router.push("/thanks"), reducedMotion ? 50 : 700);
    } catch {
      setStatus("error");
      setMessage("That didn't pour right. Check your connection and try again?");
    }
  }

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className="relative w-full max-w-xl scroll-mt-28"
      noValidate={false}
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="input-ink wobble-sm flex-1"
          disabled={status === "loading" || splashing}
        />
        <button
          type="submit"
          className="btn btn-mess wobble-sm-2 whitespace-nowrap"
          disabled={status === "loading" || splashing}
        >
          {status === "loading" || splashing ? "Pouring…" : buttonLabel}
        </button>
      </div>

      {microcopy && (
        <p className="mt-2.5 text-sm font-semibold opacity-70">
          Free. Weekly. Unsubscribe whenever.
        </p>
      )}

      <p role="status" aria-live="polite" className="marker mt-2 text-mess">
        {(status === "already" || status === "error") && message}
      </p>

      {splashing && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <svg viewBox="0 0 120 120" className="animate-splash h-32 w-32">
            <path
              d="M60 8 C 66 30, 84 32, 100 26 C 92 42, 100 56, 112 60 C 96 66, 92 78, 98 94 C 84 86, 70 92, 64 110 C 56 94, 42 90, 26 96 C 32 82, 26 68, 10 62 C 26 56, 32 44, 24 28 C 40 34, 54 28, 60 8 Z"
              fill="var(--color-amber)"
            />
            <circle cx="60" cy="60" r="14" fill="var(--color-mess)" />
          </svg>
        </div>
      )}
    </form>
  );
}
