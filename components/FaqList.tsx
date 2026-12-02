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

/**
 * Collapsible question cards in the ink-card style. With columns={2} the list
 * splits into two independent stacks (first half left, second half right) so
 * opening a question only moves the cards below it in its own column.
 */
export function FaqList({
  items,
  columns = 1,
  className = "",
}: {
  items: readonly FaqItem[];
  columns?: 1 | 2;
  className?: string;
}) {
  if (columns === 2) {
    const half = Math.ceil(items.length / 2);
    return (
      <div className={`grid items-start gap-5 md:grid-cols-2 ${className}`}>
        <FaqStack items={items.slice(0, half)} />
        <FaqStack items={items.slice(half)} offset={half} />
      </div>
    );
  }
  return <FaqStack items={items} className={className} />;
}

function FaqStack({
  items,
  offset = 0,
  className = "",
}: {
  items: readonly FaqItem[];
  offset?: number;
  className?: string;
}) {
  return (
    <div className={`space-y-5 ${className}`}>
      {items.map((item, j) => {
        const i = j + offset;
        return (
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
        );
      })}
    </div>
  );
}
