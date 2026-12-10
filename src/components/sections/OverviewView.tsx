import { motion } from "framer-motion";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { BEYOND_PIXELS, SKILLS, VIDEOS } from "../../data/portfolio";
import type { PortfolioView } from "../layout/Header";
import CrtMonitor from "./CrtMonitor";

interface OverviewViewProps {
  channel: number;
  onChannelChange: (nextChannel: number) => void;
  onSelectView: (view: PortfolioView) => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
};

export default function OverviewView({
  channel,
  onChannelChange,
  onSelectView,
}: OverviewViewProps) {
  const [copied, setCopied] = useState(false);
  const activeVideo = VIDEOS[channel] ?? VIDEOS[0];

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("yetithakur007@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="max-w-[1440px] mx-auto w-full h-full px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12">
      {/* LEFT COLUMN: Editorial Hero, Selected Works Index, Skills & Contact CTA */}
      <div className="lg:col-span-6 flex flex-col justify-between py-5 md:py-6 lg:pr-10 lg:border-r lg:border-[#111111]/10 gap-4 lg:gap-3 min-h-0">
        {/* Hero Block */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2.5">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] font-medium text-[#111111]">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z" />
              </svg>
              Verified Editor
            </span>
            <span className="text-[#111111]/25 text-xs">/</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E6E6A]">
              3 Clients
            </span>
            <span className="text-[#111111]/25 text-xs">/</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E6E6A]">
              Himachal Pradesh
            </span>
          </div>

          <h1 className="text-[clamp(2.5rem,4.6vw,4.5rem)] font-semibold tracking-[-0.04em] leading-[0.94] text-[#111111]">
            Yatin Thakur{" "}
            <span className="block font-serif italic font-normal text-[clamp(1.75rem,3vw,2.85rem)] text-[#6E6E6A] mt-1 tracking-[-0.01em]">
              Visual &amp; Motion Designer
            </span>
          </h1>

          <p className="mt-3 text-xs md:text-[13.5px] leading-relaxed text-[#4A4A47] max-w-xl">
            Based in Himachal Pradesh. 3–4 years of experience creating captivating graphic designs
            and videos—blending strong visual aesthetics with user-centric design principles to
            transform complex ideas into intuitive digital experiences.
          </p>
        </motion.div>

        {/* Selected Works List (Synced with CRT Monitor) */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-[#111111]/10 pt-3"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-[0.22em] font-medium text-[#6E6E6A]">
              Selected Works (0{VIDEOS.length})
            </span>
            <button
              type="button"
              onClick={() => onSelectView("works")}
              className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#6E6E6A] hover:text-[#111111] transition-colors"
            >
              Full View <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="divide-y divide-[#111111]/10 border-y border-[#111111]/10">
            {VIDEOS.map((video, idx) => {
              const isSelected = idx === channel;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => onChannelChange(idx)}
                  data-cursor={isSelected ? "ACTIVE" : "PLAY"}
                  className="w-full py-2.5 flex items-center justify-between gap-4 text-left group transition-colors"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className={`font-mono text-[11px] transition-colors ${
                        isSelected ? "text-[#111111] font-semibold" : "text-[#6E6E6A]"
                      }`}
                    >
                      {video.index}
                    </span>
                    <span
                      className={`text-sm md:text-[15px] tracking-tight transition-transform duration-300 group-hover:translate-x-1 ${
                        isSelected
                          ? "font-semibold text-[#111111]"
                          : "font-normal text-[#4A4A47] group-hover:text-[#111111]"
                      }`}
                    >
                      {video.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline-block text-[11px] text-[#6E6E6A]">
                      {video.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#6E6E6A]">{video.year}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                        isSelected ? "bg-[#111111] opacity-100" : "bg-[#111111]/20 opacity-0 group-hover:opacity-60"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom: Skills & Bold Minimal Contact CTA */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-[#111111]/12 text-[#4A4A47] rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="pt-2 border-t border-[#111111]/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#6E6E6A]">
                Ready to collaborate?
              </p>
              <p className="text-xs md:text-sm font-medium text-[#111111]">
                Let&apos;s build something extraordinary together.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="mailto:yetithakur007@gmail.com"
                data-cursor="MAIL"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#111111] text-[#FAFAF8] text-xs font-medium tracking-tight rounded-full hover:bg-[#2B2B29] transition-colors"
              >
                yetithakur007@gmail.com
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                data-cursor="COPY"
                className="p-2 rounded-full border border-[#111111]/15 text-[#6E6E6A] hover:text-[#111111] hover:border-[#111111]/40 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#111111]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* RIGHT COLUMN: Interactive CRT Studio Monitor & Beyond Pixels Philosophy */}
      <div className="lg:col-span-6 flex flex-col justify-between py-5 md:py-6 lg:pl-10 gap-4 lg:gap-3 min-h-0">
        {/* CRT Monitor Stage */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-2 min-h-0"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.22em] font-medium text-[#6E6E6A]">
              Artist&apos;s Pick — Studio CRT
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6A]">
              CH {activeVideo.index} / 0{VIDEOS.length} — {activeVideo.title}
            </span>
          </div>

          <div className="w-full max-w-[580px] xl:max-w-[630px]">
            <CrtMonitor
              channel={channel}
              onChannelChange={onChannelChange}
              compact
            />
          </div>
        </motion.div>

        {/* Beyond Pixels / About the Artist */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-[#111111]/10 pt-3"
        >
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] uppercase tracking-[0.22em] font-medium text-[#6E6E6A]">
              About the Artist — Beyond Pixels
            </span>
            <button
              type="button"
              onClick={() => onSelectView("about")}
              className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#6E6E6A] hover:text-[#111111] transition-colors"
            >
              Philosophy <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
            {BEYOND_PIXELS.map((item) => (
              <div
                key={item.index}
                className="border border-[#111111]/10 rounded-xl p-3 bg-white/50 hover:border-[#111111]/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-[#111111]">{item.title}</span>
                  <span className="font-mono text-[10px] text-[#6E6E6A]">{item.index}</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#6E6E6A]">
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
