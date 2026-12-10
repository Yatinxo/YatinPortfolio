import { motion } from "framer-motion";
import { BEYOND_PIXELS, SKILLS } from "../../data/portfolio";

const DISCIPLINE_TAGS = ["A", "B", "C"];

export default function AboutView() {
  return (
    <div className="max-w-[1440px] mx-auto w-full h-full px-5 md:px-10 py-5 md:py-8 flex flex-col justify-between gap-6 min-h-0">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="border-b border-[#111111]/10 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0"
      >
        <div>
          <span className="font-pixel text-xs uppercase tracking-[0.2em] text-[#6E6E6A]">
            Biography &amp; Creative Philosophy
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-[#111111] mt-1">
            About{" "}
            <span className="font-pixel font-normal uppercase text-[#6E6E6A]">Yatin Thakur</span>
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-pixel text-xs uppercase tracking-[0.16em] text-[#6E6E6A]">
          <span>Verified Editor</span>
          <span>·</span>
          <span>Chandigarh</span>
          <span>·</span>
          <span>From Himachal Pradesh</span>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        {/* Philosophy & Bio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col gap-5"
        >
          <p className="text-xl md:text-3xl font-normal tracking-[-0.02em] leading-[1.25] text-[#111111]">
            Transforming complex ideas into{" "}
            <span className="font-pixel uppercase text-[#6E6E6A]">intuitive, rhythmic</span> visual
            experiences.
          </p>

          <p className="text-sm md:text-[15px] leading-relaxed text-[#4A4A47] max-w-xl">
            With 3–4 years of experience creating captivating graphic designs and videos, my
            practice blends crisp structural clarity with motion-driven pacing and user-centric
            design principles—stripping away excess until only intention, form, and timing remain.
          </p>

          {/* Skills & Expertise */}
          <div className="pt-4 border-t border-[#111111]/10">
            <span className="block font-pixel text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A] mb-3">
              Skills &amp; Expertise
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {SKILLS.map((skill, idx) => (
                <div
                  key={skill}
                  className="border border-[#111111]/12 rounded-lg px-3.5 py-2.5 flex items-center justify-between bg-white/40"
                >
                  <span className="text-xs font-medium text-[#111111]">{skill}</span>
                  <span className="font-pixel text-[11px] text-[#6E6E6A]">0{idx + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Beyond Pixels Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col gap-3.5"
        >
          <span className="font-pixel text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A]">
            Beyond Pixels — Creative Disciplines
          </span>

          <div className="divide-y divide-[#111111]/10 border-y border-[#111111]/10">
            {BEYOND_PIXELS.map((item, idx) => (
              <div
                key={item.index}
                className="py-4 md:py-5 flex items-start justify-between gap-6 group"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-pixel text-xs text-[#6E6E6A]">
                    {DISCIPLINE_TAGS[idx]}
                  </span>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold tracking-tight text-[#111111] group-hover:translate-x-1 transition-transform duration-300">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-[#6E6E6A] mt-1 leading-relaxed max-w-md">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
