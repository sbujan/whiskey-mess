import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type MessesmentFaqItem = { q: string; a: string };

export type MessesmentMeta = {
  title: string;
  slug: string;
  date: string;
  /** Messesment rating, 1-10 (decimals allowed). */
  score: number;
  verdict: string;
  /** Price range: how many of 5 Glencairn glasses are full. */
  priceGlasses: number;
  /** Rough street price in euros, shown next to the glasses. */
  priceEuro?: number;
  bottleImage: string;
  summary?: string;
  beginnerNote?: string;
  proTip?: string;
  faq?: MessesmentFaqItem[];
};

export type IssueMeta = {
  title: string;
  slug: string;
  date: string;
  description?: string;
};

function readDir(dir: string): { meta: Record<string, unknown>; content: string }[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(full, f), "utf8");
      const { data, content } = matter(raw);
      return { meta: data, content };
    });
}

function byDateDesc(a: { date: string }, b: { date: string }) {
  return a.date < b.date ? 1 : -1;
}

export function getAllMessesments(): MessesmentMeta[] {
  return readDir("messesments")
    .map(({ meta }) => meta as MessesmentMeta)
    .sort(byDateDesc);
}

export function getMessesment(
  slug: string
): { meta: MessesmentMeta; content: string } | null {
  const found = readDir("messesments").find(
    ({ meta }) => (meta as MessesmentMeta).slug === slug
  );
  if (!found) return null;
  return { meta: found.meta as MessesmentMeta, content: found.content };
}

export function getAllIssues(): IssueMeta[] {
  return readDir("issues")
    .map(({ meta }) => meta as IssueMeta)
    .sort(byDateDesc);
}

export function getIssue(
  slug: string
): { meta: IssueMeta; content: string } | null {
  const found = readDir("issues").find(
    ({ meta }) => (meta as IssueMeta).slug === slug
  );
  if (!found) return null;
  return { meta: found.meta as IssueMeta, content: found.content };
}

/** Issue #0 lives outside content/issues so it can never leak into the archive. */
export function getIssueZero(): { meta: IssueMeta; content: string } {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, "issue-0.mdx"), "utf8");
  const { data, content } = matter(raw);
  return { meta: data as IssueMeta, content };
}
