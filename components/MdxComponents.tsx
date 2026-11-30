import type { MDXComponents } from "mdx/types";
import { MessesmentStamp } from "./MessesmentStamp";
import { SplashDivider } from "./SplashDivider";

/**
 * Maps markdown elements to the cartoon design system.
 * Wobbly frame, clean content: headings get the display face,
 * body copy stays disciplined Nunito.
 */
export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1 className="display mt-10 text-3xl sm:text-4xl" {...props} />
  ),
  h2: (props) => (
    <h2 className="display mt-12 text-2xl sm:text-3xl" {...props} />
  ),
  h3: (props) => <h3 className="display mt-8 text-xl" {...props} />,
  p: (props) => <p className="mt-5 leading-relaxed" {...props} />,
  a: (props) => (
    <a
      className="font-bold text-mess underline decoration-2 underline-offset-4 hover:decoration-4"
      {...props}
    />
  ),
  ul: (props) => (
    <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-amber" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-5 list-decimal space-y-2 pl-6 marker:text-amber" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="ink-card wobble-sm my-8 px-6 py-4 font-semibold [&>p]:mt-0"
      {...props}
    />
  ),
  hr: () => <SplashDivider color="amber" className="my-10" />,
  strong: (props) => <strong className="font-extrabold" {...props} />,
  // Available inside MDX content. next-mdx-remote v6 strips {expressions}
  // from MDX, so props arrive as strings: <Stamp score="8" verdict="..." />.
  Stamp: ({
    score,
    verdict,
    size,
  }: {
    score: string | number;
    verdict: string;
    size?: "sm" | "md" | "lg";
  }) => <MessesmentStamp score={Number(score)} verdict={verdict} size={size} />,
};
