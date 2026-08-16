"use client";

import { useEffect, useState } from "react";

/**
 * Mobile-only bottom CTA bar. Appears once the visitor scrolls past the hero
 * (spec §5.1) and jumps back to the signup form.
 */
export function StickyMobileCta({ watchId = "hero-end" }: { watchId?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById(watchId);
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [watchId]);

  return (
    <div
      className={`sticky-cta fixed inset-x-0 bottom-0 z-50 transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-[120%]"
      }`}
    >
      <div className="ink-card wobble-sm m-3 flex items-center justify-between gap-3 p-2 pl-4">
        <span className="marker text-sm leading-tight">
          Issue #0 is waiting…
        </span>
        <a
          href="#signup"
          className="btn btn-mess wobble-sm-2 px-4 py-2 text-sm"
          tabIndex={visible ? 0 : -1}
          aria-hidden={!visible}
        >
          Get Issue #0 →
        </a>
      </div>
    </div>
  );
}
