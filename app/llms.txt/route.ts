import { getAllIssues, getAllMessesments } from "@/lib/content";
import { SITE_DEFINITION, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms.txt: a plain-text brief for AI answer engines, built from the same
 * content the site renders. Issue #0 is subscriber-only and never listed.
 */
export function GET() {
  const reviews = getAllMessesments().map(
    (review) =>
      `- [${review.title} review](${SITE_URL}/messesments/${review.slug}): ${
        review.summary ? `${review.summary} ` : ""
      }Scored ${review.score}/10.`
  );

  const issues = getAllIssues().map(
    (issue) =>
      `- [${issue.title}](${SITE_URL}/archive/${issue.slug})${
        issue.description ? `: ${issue.description}` : ""
      }`
  );

  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DEFINITION}`,
    "",
    'Whiskey Mess is written by Sandro Bujan and Marko "Mes" Mesiček. It is free, it is not sponsored, and the authors buy the bottles they review. Spelling follows the bottle: whiskey for Irish and American, whisky for Scotch, Canadian and Japanese.',
    "",
    "## What is in each issue",
    "",
    "- The Distiller's Cut: the authors' take on the biggest theme in whisky that week, plus a song of the week.",
    "- The Top Shelf: the three biggest stories of the week, each with what happened and why it matters.",
    "- Behind the Still: a distillery review in plain English.",
    "- What We've Been Drinking: a personal bottle review with tasting notes and a Messesment score out of 10.",
    "- Quick Pours: short links sorted into new releases, industry moves and auction watch.",
    "",
    "## Pages",
    "",
    `- [Subscribe to the newsletter](${SITE_URL}/): free signup, one email every Thursday.`,
    `- [About Whiskey Mess](${SITE_URL}/about): who writes it and why.`,
    `- [Whiskey reviews](${SITE_URL}/messesments): every Messesment, scored out of 10.`,
    `- [Newsletter archive](${SITE_URL}/archive): past issues, published a week after subscribers receive them.`,
    "",
    "## Whiskey reviews",
    "",
    ...reviews,
  ];

  if (issues.length > 0) {
    lines.push("", "## Past issues", "", ...issues);
  }

  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
