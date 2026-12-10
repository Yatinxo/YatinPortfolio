import { ROSE_FONT_GLYPHS, type RoseGlyphMetric } from "../../data/roseFontMetrics";

interface RoseTextProps {
  text: string;
  className?: string;
  opticalGap?: number;
  wordGap?: string;
}

function computeOpticalMargin(
  prev: RoseGlyphMetric | undefined,
  curr: RoseGlyphMetric | undefined,
  targetGap: number
): string | undefined {
  if (!prev || !curr) return undefined;

  let minGap = 999;
  const bands = prev.r.length;
  for (let b = 0; b < bands; b++) {
    const prevRight = prev.r[b];
    if (prevRight < 0) continue;

    for (let db = -1; db <= 1; db++) {
      const nb = b + db;
      if (nb < 0 || nb >= curr.l.length) continue;
      const currLeft = curr.l[nb];
      if (currLeft < 0) continue;

      const gap = prev.w - prevRight + currLeft;
      if (gap < minGap) minGap = gap;
    }
  }

  if (minGap >= 900) return undefined;
  const rawKern = targetGap - minGap;
  const clamped = Math.max(-0.22, Math.min(0.035, rawKern));
  return `${clamped.toFixed(4)}em`;
}

export default function RoseText({
  text,
  className = "",
  opticalGap = 0.042,
  wordGap = "0.34em",
}: RoseTextProps) {
  const words = text.split(" ");

  return (
    <span
      role="text"
      aria-label={text}
      className={`inline-flex flex-wrap items-baseline select-none leading-none ${className}`}
      style={{ columnGap: wordGap, rowGap: "0.28em", verticalAlign: "baseline" }}
    >
      {words.map((word, wordIdx) => {
        const chars = Array.from(word);
        return (
          <span
            key={`${word}-${wordIdx}`}
            aria-hidden="true"
            className="inline-flex items-end whitespace-nowrap"
          >
            {chars.map((char, charIdx) => {
              const metric = ROSE_FONT_GLYPHS[char];
              if (!metric) {
                return (
                  <span key={`${char}-${charIdx}`} className="inline-block leading-none">
                    {char}
                  </span>
                );
              }

              const prevMetric = charIdx > 0 ? ROSE_FONT_GLYPHS[chars[charIdx - 1]] : undefined;
              const marginLeft = computeOpticalMargin(prevMetric, metric, opticalGap);

              return (
                <img
                  key={`${char}-${charIdx}`}
                  src={metric.src}
                  alt=""
                  draggable={false}
                  loading="eager"
                  decoding="async"
                  className="inline-block shrink-0 pointer-events-none"
                  style={{
                    height: `${metric.h}em`,
                    width: `${metric.w}em`,
                    marginBottom: `${(-metric.desc).toFixed(4)}em`,
                    marginLeft,
                  }}
                />
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
