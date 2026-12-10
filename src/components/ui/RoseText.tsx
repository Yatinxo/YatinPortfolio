import { ROSE_FONT_GLYPHS } from "../../data/roseFontMetrics";

interface RoseTextProps {
  text: string;
  className?: string;
  letterGap?: string;
  wordGap?: string;
}

export default function RoseText({
  text,
  className = "",
  letterGap = "-0.02em",
  wordGap = "0.34em",
}: RoseTextProps) {
  const words = text.split(" ");

  return (
    <span
      role="text"
      aria-label={text}
      className={`inline-flex flex-wrap items-baseline select-none ${className}`}
      style={{ columnGap: wordGap, rowGap: "0.22em" }}
    >
      {words.map((word, wordIdx) => (
        <span
          key={`${word}-${wordIdx}`}
          aria-hidden="true"
          className="inline-flex items-baseline whitespace-nowrap"
        >
          {Array.from(word).map((char, charIdx) => {
            const metric = ROSE_FONT_GLYPHS[char];
            if (!metric) {
              return (
                <span key={`${char}-${charIdx}`} className="inline-block">
                  {char}
                </span>
              );
            }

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
                  marginBottom: `${-metric.desc}em`,
                  marginLeft: charIdx === 0 ? undefined : letterGap,
                }}
              />
            );
          })}
        </span>
      ))}
    </span>
  );
}
