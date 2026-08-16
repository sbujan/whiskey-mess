import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Issue #0 is subscriber-only forever; /thanks is a funnel page.
      disallow: ["/issue-0", "/thanks", "/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
