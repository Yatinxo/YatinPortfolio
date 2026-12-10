import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BEYOND_PIXELS, FUN_LOOPS, SKILLS } from "../../data/portfolio";
import RoseText from "../ui/RoseText";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function AboutView() {
  const [activeLoopId, setActiveLoopId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleLoop = (id: string, src: string) => {
    if (activeLoopId === id && audioRef.current) {
      audioRef.current.pause();
      setActiveLoopId(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.play().catch(() => {});
    audioRef.current = audio;
    setActiveLoopId(id);
  };

  return (
    <div className="max-w-[1440px] mx-auto w-full lg:h-full px-5 md:px-10 py-6 lg:py-8 pb-10 lg:pb-8 flex flex-col justify-between gap-7 lg:gap-5 min-h-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="border-b border-[#111111]/10 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0"
      >
        <div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A]">About</span>
          <h2 className="text-[1.9rem] sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#111111] mt-2 flex flex-wrap items-baseline gap-x-3.5">
            <RoseText text="Yatin Thakur" className="text-[0.95em]" />
          </h2>
        </div>
        <p className="text-xs text-[#6E6E6A]">Chandigarh · From Himachal Pradesh</p>
      </motion.div>

      {/* Main Content Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* Story & Focus Areas */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
          className="lg:col-span-6 flex flex-col gap-5"
        >
          <p className="text-[1.35rem] md:text-[1.75rem] font-normal tracking-[-0.02em] leading-[1.35] text-[#111111]">
            I design, edit, and bring ideas to life through visuals and motion.
          </p>

          <p className="text-[14.5px] md:text-[15px] leading-[1.7] text-[#4A4A47] max-w-xl">
            Over the past 3–4 years, I&apos;ve spent my time creating graphics, brand films, and
            motion pieces. I like keeping things simple—focused on clear ideas, good timing, and
            work that feels intentional.
          </p>

          {/* Disciplines */}
          <div className="pt-5 border-t border-[#111111]/10">
            <div className="mb-3.5">
              <RoseText text="What I Do" className="text-[1.15rem] md:text-[1.25rem]" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-4">
              {SKILLS.map((skill) => (
                <span key={skill} className="text-[13.5px] font-medium text-[#111111]">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Hobbies & #DidItForFun Loops */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
          className="lg:col-span-6 flex flex-col gap-3"
        >
          <div>
            <RoseText text="Hobbies" className="text-[1.15rem] md:text-[1.3rem]" />
          </div>

          <div className="divide-y divide-[#111111]/10 border-y border-[#111111]/10">
            {BEYOND_PIXELS.map((item) => (
              <div key={item.title} className="py-3 md:py-3.5">
                <h3 className="leading-none">
                  <RoseText text={item.title} className="text-[1.2rem] md:text-[1.35rem]" />
                </h3>
                <p className="text-[13.5px] md:text-[13px] text-[#6E6E6A] mt-1.5 leading-relaxed max-w-md">
                  {item.description}
                </p>
              </div>
            ))}

            {/* #DidItForFun Audio Loops */}
            <div className="py-3.5 md:py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="leading-none inline-flex items-baseline">
                  <span className="text-[1.15rem] md:text-[1.3rem] font-medium text-[#6E6E6A] mr-0.5">
                    #
                  </span>
                  <RoseText text="DidItForFun" className="text-[1.2rem] md:text-[1.35rem]" />
                </h3>
                <span className="text-[11px] text-[#6E6E6A]">Two audio loops I made for fun</span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {FUN_LOOPS.map((loop) => {
                  const isPlaying = activeLoopId === loop.id;
                  return (
                    <button
                      key={loop.id}
                      type="button"
                      onClick={() => toggleLoop(loop.id, loop.src)}
                      className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-xs font-medium transition-colors ${
                        isPlaying
                          ? "bg-[#111111] text-[#FAFAF8] border-[#111111]"
                          : "bg-transparent text-[#111111] border-[#111111]/15 hover:border-[#111111]/45"
                      }`}
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5 ml-0.5" />
                      )}
                      <span>{loop.label}</span>
                      {isPlaying && (
                        <span className="inline-flex items-end gap-0.5 h-3 ml-0.5" aria-hidden="true">
                          <motion.span
                            animate={{ height: ["4px", "11px", "5px"] }}
                            transition={{ repeat: Infinity, duration: 0.7, ease: "easeInOut" }}
                            className="w-[2px] bg-[#FAFAF8] rounded-full"
                          />
                          <motion.span
                            animate={{ height: ["10px", "4px", "12px"] }}
                            transition={{ repeat: Infinity, duration: 0.55, ease: "easeInOut" }}
                            className="w-[2px] bg-[#FAFAF8] rounded-full"
                          />
                          <motion.span
                            animate={{ height: ["5px", "12px", "4px"] }}
                            transition={{ repeat: Infinity, duration: 0.65, ease: "easeInOut" }}
                            className="w-[2px] bg-[#FAFAF8] rounded-full"
                          />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
