export const SITE_NAME = "Whiskey Mess";
export const SITE_TAGLINE = "Learn whiskey. Skip the snobbery.";
export const SITE_DESCRIPTION =
  "A free weekly whiskey newsletter for curious beginners. One 5-minute email every Thursday: what to buy, what to skip, and what all the words on the label actually mean.";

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
  "Whiskey Mess is an editorial newsletter for adults 18+. Enjoy whiskey the way you'd enjoy anything good: slowly, and not too much.";
