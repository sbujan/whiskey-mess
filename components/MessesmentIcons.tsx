import Image from "next/image";

/**
 * Icon rows for reviews: the Messesment score as 10 Glencairn glasses and the
 * price as 5 money bags. Unearned icons show as faded grey ghosts; a decimal
 * score fills part of the next glass, like a half star.
 */

const ICONS = {
  glass: { src: "/img/icons/glencairn.png", aspect: 100 / 160 },
  bag: { src: "/img/icons/money-bag.png", aspect: 128 / 160 },
} as const;

const SIZES = {
  sm: { className: "h-6", px: 24 },
  md: { className: "h-6 sm:h-8", px: 32 },
} as const;

type Size = keyof typeof SIZES;

function IconRow({
  icon,
  total,
  value,
  size,
  label,
  className = "",
}: {
  icon: keyof typeof ICONS;
  total: number;
  value: number;
  size: Size;
  label: string;
  className?: string;
}) {
  const { src, aspect } = ICONS[icon];
  const { className: heightClass, px } = SIZES[size];
  const width = Math.round(px * aspect);
  const filled = Math.max(0, Math.min(total, value));

  return (
    <div
      role="img"
      aria-label={label}
      title={label}
      className={`flex items-end gap-0.5 ${className}`}
    >
      {Array.from({ length: total }, (_, i) => {
        const fraction = Math.max(0, Math.min(1, filled - i));
        return (
          <span key={i} className={`relative inline-block ${heightClass}`}>
            <Image
              src={src}
              alt=""
              width={width}
              height={px}
              className="h-full w-auto opacity-25 grayscale"
            />
            {fraction > 0 && (
              <Image
                src={src}
                alt=""
                width={width}
                height={px}
                className="absolute inset-0 h-full w-auto"
                style={
                  fraction < 1
                    ? { clipPath: `inset(0 ${Math.round((1 - fraction) * 100)}% 0 0)` }
                    : undefined
                }
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

/** The Messesment score, out of 10, as Glencairn glasses. */
export function RatingGlasses({
  score,
  size = "sm",
  className,
}: {
  score: number;
  size?: Size;
  className?: string;
}) {
  return (
    <IconRow
      icon="glass"
      total={10}
      value={score}
      size={size}
      label={`Messesment: ${score} out of 10`}
      className={className}
    />
  );
}

/** Price range, 1 to 5, as money bags. */
export function PriceBags({
  level,
  size = "sm",
  className,
}: {
  level: number;
  size?: Size;
  className?: string;
}) {
  const bags = Math.max(0, Math.min(5, Math.round(level)));
  return (
    <IconRow
      icon="bag"
      total={5}
      value={bags}
      size={size}
      label={`Price: ${bags} of 5 money bags`}
      className={className}
    />
  );
}
