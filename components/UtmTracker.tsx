"use client";

import { useEffect } from "react";

/**
 * Captures utm_* params on landing and keeps them for the whole visit,
 * so a signup from /about still credits the TikTok episode that sent it
 * (spec §2: tag all traffic — UTM params must reach beehiiv intact).
 */
export function UtmTracker() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const found: Record<string, string> = {};
      for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
        const value = params.get(key);
        if (value) found[key] = value;
      }
      if (Object.keys(found).length > 0) {
        const prev = JSON.parse(sessionStorage.getItem("wm_utm") ?? "{}");
        sessionStorage.setItem("wm_utm", JSON.stringify({ ...prev, ...found }));
      }
    } catch {
      // Private-mode storage errors are fine — the form falls back to URL params.
    }
  }, []);

  return null;
}
