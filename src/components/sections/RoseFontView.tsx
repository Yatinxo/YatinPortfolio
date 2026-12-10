import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { ROSE_FONT_GLYPHS } from "../../data/roseFontMetrics";
import RoseText from "../ui/RoseText";

interface RoseFontViewProps {
  onBack: () => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ALL_LETTERS = [
  ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
  ..."abcdefghijklmnopqrstuvwxyz".split(""),
];

export default function RoseFontView({ onBack }: RoseFontViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (delta: number) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      scrollRef.current.scrollLeft += e.deltaY;
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto w-full lg:h-full px-5 md:px-10 py-6 lg:py-8 pb-10 lg:pb-8 flex flex-col justify-between gap-6 min-h-0">
      {/* Subpage Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="border-b border-[#111111]/10 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0"
      >
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A] hover:text-[#111111] transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Work
          </button>
          <h2 className="leading-none mt-1">
            <RoseText text="Rose Font" className="text-[2rem] sm:text-4xl md:text-5xl" />
          </h2>
        </div>

        <p className="font-mono text-xs text-[#6E6E6A]">52 Glyphs · A–Z &amp; a–z</p>
      </motion.div>

      {/* Story */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
        className="max-w-3xl shrink-0"
      >
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A] mb-2">The Story</p>
        <p className="text-[14.5px] md:text-[15.5px] leading-[1.7] text-[#2B2B29]">
          I wanted to write something with a rose and show how I feel, so I looked everywhere for
          this kind of font. When I couldn&apos;t find it, the idea of making one intrigued
          me—so I went out, got myself a bunch of roses, started removing the petals, arranged them
          one by one, and clicked pictures on my phone against a white background. Then I was left
          with all the photos, so I fired up Photoshop and started masking the letters out. And here
          we are: I wrote a whole digital text with it, and now I&apos;m using it on my portfolio
          as well. &lt;3
        </p>
      </motion.div>

      {/* Side-Scroll Specimen Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
        className="flex flex-col gap-3 min-h-0 my-auto"
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A]">
            All Characters (Scroll Sideways)
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount(-420)}
              aria-label="Scroll letters left"
              className="p-2 rounded-full border border-[#111111]/15 text-[#6E6E6A] hover:text-[#111111] hover:border-[#111111]/40 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(420)}
              aria-label="Scroll letters right"
              className="p-2 rounded-full border border-[#111111]/15 text-[#6E6E6A] hover:text-[#111111] hover:border-[#111111]/40 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          onWheel={handleWheel}
          className="flex items-stretch gap-3.5 md:gap-4 overflow-x-auto pb-3 scroll-smooth"
        >
          {ALL_LETTERS.map((letter) => {
            const glyph = ROSE_FONT_GLYPHS[letter];
            if (!glyph) return null;
            const codeHex = `U+${letter.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`;

            return (
              <div
                key={letter}
                className="flex-none w-28 sm:w-32 md:w-36 aspect-square border border-[#111111]/10 rounded-xl bg-white/60 hover:border-[#111111]/35 transition-colors p-3 flex flex-col justify-between group"
              >
                <div className="flex-1 min-h-0 flex items-center justify-center p-1">
                  <img
                    src={glyph.src}
                    alt={`Rose font letter ${letter}`}
                    loading="lazy"
                    draggable={false}
                    className="max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 select-none pointer-events-none"
                  />
                </div>
                <div className="flex items-baseline justify-between pt-1.5 border-t border-[#111111]/6">
                  <span className="font-mono text-xs font-medium text-[#111111]">{letter}</span>
                  <span className="font-mono text-[10px] text-[#6E6E6A]">{codeHex}</span>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
