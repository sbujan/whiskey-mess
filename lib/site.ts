export const SITE_NAME = "Whiskey Mess";
export const SITE_TAGLINE = "A little bit risky, a whole lot of whiskey";

/** Title tag for the homepage: leads with the phrase people search for. */
export const SITE_TITLE = "Whiskey Mess: The Free Weekly Whiskey Newsletter";

export const SITE_DESCRIPTION =
  "Whiskey Mess is a free weekly whiskey newsletter: the week's biggest whisky stories, a distillery review and an honest bottle review, in one 5-minute email every Thursday. A little bit risky, a whole lot of whiskey.";

/** One quotable sentence that says what this is. Reused in copy, JSON-LD and llms.txt. */
export const SITE_DEFINITION =
  "Whiskey Mess is a free weekly whiskey newsletter for curious drinkers. Every Thursday it delivers the week's three biggest whisky stories, one distillery review and one honest bottle review scored out of 10, in an email that takes about five minutes to read.";

// The site is served on www (the apex redirects there). Trailing slashes are
// stripped so URLs built from this never contain "//".
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.whiskey-mess.com"
).replace(/\/+$/, "");

// TODO: swap for a dedicated brand address before launch.
export const CONTACT_EMAIL = "sandrovmail@gmail.com";

// TODO: fill in real handles before launch. Buttons render wherever these are set.
export const SOCIAL_LINKS: { label: string; href: string }[] = [
  { label: "TikTok", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
];

export const FOUNDERS = [
  { name: "Sandro Bujan", shortName: "Sandro" },
  { name: "Marko Mesicek", shortName: "Mes" },
] as const;

/**
 * Cartoon portraits of the two founders. Which portrait shows which founder
 * has not been confirmed yet, so the files are named neutrally and the site
 * shows one shared caption. Once confirmed, set PORTRAIT_NAMES to the two
 * names in the same order as FOUNDER_PORTRAITS and each portrait gets its
 * own caption.
 */
export const FOUNDER_PORTRAITS = [
  "/img/founders/founder-a.png",
  "/img/founders/founder-b.png",
] as const;
export const PORTRAIT_NAMES: readonly [string, string] | null = null;

export const RESPONSIBLE_LINE =
  "Whiskey Mess is an editorial newsletter. Enjoy whiskey the way you'd enjoy anything good: slowly, and not too much.";
