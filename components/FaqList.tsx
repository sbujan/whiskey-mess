export type FaqItem = { q: string; a: string };

/** FAQPage structured data. Must mirror the visible FaqList word for word. */
export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** Collapsible question cards in the ink-card style. */
export function FaqList({
  items,
  className = "",
}: {
  items: readonly FaqItem[];
  className?: string;
}) {
  return (
    <div className={`space-y-5 ${className}`}>
      {items.map((item, i) => (
        <details
          key={item.q}
          className={`ink-card ${i % 2 ? "wobble-sm-2 rotate-[0.5deg]" : "wobble-sm -rotate-[0.5deg]"} group p-5`}
        >
          <summary className="cursor-pointer list-none text-lg font-extrabold marker:hidden [&::-webkit-details-marker]:hidden">
            <span className="marker mr-2 text-amber-deep group-open:hidden">
              +
            </span>
            <span className="marker mr-2 hidden text-amber-deep group-open:inline">
              -
            </span>
            {item.q}
          </summary>
          <p className="mt-3 font-semibold">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
