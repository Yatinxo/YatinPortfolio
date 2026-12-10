import { motion } from "framer-motion";
import { BEYOND_PIXELS, SKILLS } from "../../data/portfolio";
import RoseText from "../ui/RoseText";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function AboutView() {
  return (
    <div className="max-w-[1440px] mx-auto w-full lg:h-full px-5 md:px-10 py-6 lg:py-8 pb-10 lg:pb-8 flex flex-col justify-between gap-7 lg:gap-6 min-h-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="border-b border-[#111111]/10 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0"
      >
        <div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A]">About</span>
          <h2 className="text-[1.9rem] sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#111111] mt-1.5 flex flex-wrap items-baseline gap-x-3.5">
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

          {/* Disciplines — clean typographic list without card clutter */}
          <div className="pt-5 border-t border-[#111111]/10">
            <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A] mb-3.5">
              What I Do
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-4">
              {SKILLS.map((skill) => (
                <span key={skill} className="text-[13.5px] font-medium text-[#111111]">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Outside of Work */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
          className="lg:col-span-6 flex flex-col gap-3.5"
        >
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A]">
            Outside of Work
          </span>

          <div className="divide-y divide-[#111111]/10 border-y border-[#111111]/10">
            {BEYOND_PIXELS.map((item) => (
              <div key={item.title} className="py-4 md:py-5">
                <h3 className="text-base md:text-lg font-medium tracking-tight text-[#111111]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] md:text-sm text-[#6E6E6A] mt-1 leading-relaxed max-w-md">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
