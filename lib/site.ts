export const SITE_NAME = "Whiskey Mess";
export const SITE_TAGLINE = "A little bit risky, a whole lot of whiskey";
export const SITE_DESCRIPTION =
  "A little bit risky, a whole lot of whiskey. Whiskey Mess is a free weekly newsletter for curious beginners: what to buy, what to skip, and what all the words on the label actually mean, in one 5-minute email every Thursday.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://whiskey-mess.com";

// TODO: swap for a dedicated brand address before launch.
export const CONTACT_EMAIL = "sandrovmail@gmail.com";

// TODO: fill in real handles before launch. Buttons render wherever these are set.
export const SOCIAL_LINKS: { label: string; href: string }[] = [
  { label: "TikTok", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
];

export const RESPONSIBLE_LINE =
  "Whiskey Mess is an editorial newsletter. Enjoy whiskey the way you'd enjoy anything good: slowly, and not too much.";
