import type { MetadataRoute } from "next";
import { getAllIssues, getAllMessesments } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/messesments", "/archive", "/about", "/privacy"].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })
  );

  const messesments = getAllMessesments().map((messesment) => ({
    url: `${SITE_URL}/messesments/${messesment.slug}`,
    lastModified: new Date(messesment.date),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const issues = getAllIssues().map((issue) => ({
    url: `${SITE_URL}/archive/${issue.slug}`,
    lastModified: new Date(issue.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...messesments, ...issues];
}
