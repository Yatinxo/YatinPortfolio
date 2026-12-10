import { motion } from "framer-motion";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { BEYOND_PIXELS, SKILLS, SOCIAL_LINKS, VIDEOS } from "../../data/portfolio";
import type { PortfolioView } from "../layout/Header";
import RoseText from "../ui/RoseText";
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

const BEYOND_TAGS = ["A", "B", "C"];

export default function OverviewView({
  channel,
  onChannelChange,
  onSelectView,
}: OverviewViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("yetithakur007@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="max-w-[1440px] mx-auto w-full lg:h-full px-5 md:px-10 py-6 lg:py-0 flex flex-col lg:grid lg:grid-cols-12 gap-7 lg:gap-0 pb-10 lg:pb-0">
      {/* LEFT COLUMN (Desktop): Hero, Selected Works, Skills & Contact */}
      <div className="contents lg:col-span-6 lg:flex lg:flex-col lg:justify-between lg:py-6 lg:pr-10 lg:border-r lg:border-[#111111]/10 lg:gap-3 lg:min-h-0">
        {/* 1. Hero Block */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="order-1"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] lg:text-[10px] uppercase tracking-[0.2em] lg:tracking-[0.22em] font-medium text-[#111111]">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-1.9 14.7L6 12.6l1.5-1.5 2.6 2.6 6.4-6.4 1.5 1.5-7.9 7.9z" />
              </svg>
              Verified Editor
            </span>
          </div>

          <h1 className="leading-none pt-1">
            <RoseText
              text="Yatin Thakur"
              className="text-[clamp(2.15rem,7.2vw,2.75rem)] lg:text-[clamp(2.35rem,4vw,3.9rem)]"
              letterGap="-0.025em"
              wordGap="0.34em"
            />
          </h1>
          <p className="mt-2.5 text-[15px] md:text-base font-medium tracking-tight text-[#6E6E6A]">
            Visual &amp; Motion Designer
          </p>

          <p className="mt-3 text-[14px] lg:text-[13.5px] leading-[1.65] lg:leading-relaxed text-[#3A3A37] lg:text-[#4A4A47] max-w-xl">
            Currently based in Chandigarh, with roots in Himachal Pradesh. 3–4 years of experience
            creating captivating graphic designs and videos—blending strong visual aesthetics with
            user-centric design principles to transform complex ideas into intuitive digital
            experiences.
          </p>
        </motion.div>

        {/* 2. Selected Works List (Order 3 on Mobile below CRT, Order 2 on Desktop) */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="order-3 lg:order-2 border-t border-[#111111]/10 pt-4 lg:pt-3"
        >
          <div className="flex items-center justify-between mb-2.5 lg:mb-2">
            <span className="text-[11px] lg:text-[10px] uppercase tracking-[0.2em] lg:tracking-[0.22em] font-medium text-[#6E6E6A]">
              Selected Works
            </span>
            <button
              type="button"
              onClick={() => onSelectView("works")}
              className="inline-flex items-center gap-1 text-[11px] lg:text-[10px] uppercase tracking-[0.18em] text-[#6E6E6A] hover:text-[#111111] transition-colors"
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
                  className="w-full py-3.5 lg:py-2.5 flex items-center justify-between gap-4 text-left group transition-colors"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs lg:text-[11px] transition-colors ${
                        isSelected ? "text-[#111111] font-semibold" : "text-[#6E6E6A]"
                      }`}
                    >
                      {video.index}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block text-[15px] tracking-tight transition-transform duration-300 group-hover:translate-x-1 ${
                          isSelected
                            ? "font-semibold text-[#111111]"
                            : "font-normal text-[#4A4A47] group-hover:text-[#111111]"
                        }`}
                      >
                        {video.title}
                      </span>
                      <span className="block sm:hidden text-xs text-[#6E6E6A] mt-0.5">
                        {video.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline-block text-[11px] text-[#6E6E6A]">
                      {video.category}
                    </span>
                    <span className="font-mono text-xs lg:text-[11px] text-[#6E6E6A]">
                      {video.year}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                        isSelected
                          ? "bg-[#111111] opacity-100"
                          : "bg-[#111111]/20 opacity-0 group-hover:opacity-60"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 3. Skills (Desktop Overview) & Clean Contact CTA */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="order-4 lg:order-3 flex flex-col gap-4 lg:gap-3"
        >
          {/* Skill pills kept exclusively on desktop; mobile accesses Skills cleanly in About */}
          <div className="hidden lg:flex flex-wrap items-center gap-1.5">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-[#111111]/12 text-[#4A4A47] rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="lg:pt-2 lg:border-t lg:border-[#111111]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-3">
            <div>
              <p className="text-[11px] lg:text-[10px] uppercase tracking-[0.2em] text-[#6E6E6A]">
                Ready to collaborate?
              </p>
              <p className="text-[15px] lg:text-sm font-medium text-[#111111] mt-0.5 lg:mt-0">
                Let&apos;s build something extraordinary together.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="mailto:yetithakur007@gmail.com"
                data-cursor="MAIL"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 lg:px-4 lg:py-2 bg-[#111111] text-[#FAFAF8] text-[13px] lg:text-xs font-medium tracking-tight rounded-full hover:bg-[#2B2B29] transition-colors"
              >
                yetithakur007@gmail.com
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                data-cursor="COPY"
                className="p-2.5 lg:p-2 rounded-full border border-[#111111]/15 text-[#6E6E6A] hover:text-[#111111] hover:border-[#111111]/40 transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 lg:w-3.5 lg:h-3.5 text-[#111111]" />
                ) : (
                  <Copy className="w-4 h-4 lg:w-3.5 lg:h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile-only clean link to About + minimalist social links */}
          <div className="flex md:hidden items-center justify-between pt-4 border-t border-[#111111]/10">
            <button
              type="button"
              onClick={() => onSelectView("about")}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#111111] font-medium"
            >
              Skills &amp; Philosophy <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] uppercase tracking-[0.14em] text-[#6E6E6A] hover:text-[#111111] transition-colors"
                >
                  {social.name === "Instagram"
                    ? "IG"
                    : social.name === "Telegram"
                      ? "TG"
                      : social.name === "Discord"
                        ? "DC"
                        : "X"}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* RIGHT COLUMN (Desktop): Studio CRT Monitor & Beyond Pixels */}
      <div className="contents lg:col-span-6 lg:flex lg:flex-col lg:justify-between lg:py-6 lg:pl-10 lg:gap-3 lg:min-h-0">
        {/* CRT Monitor Stage (Order 2 on Mobile right below Hero, Order 1 on Desktop Right Column) */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 lg:order-1 flex flex-col gap-2.5 lg:gap-2 min-h-0"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] lg:text-[10px] uppercase tracking-[0.2em] lg:tracking-[0.22em] font-medium text-[#6E6E6A]">
              Artist&apos;s Pick — Studio CRT
            </span>
            <span className="font-mono text-[11px] lg:text-[10px] uppercase tracking-[0.16em] text-[#6E6E6A]">
              Broadcast Deck
            </span>
          </div>

          <div className="w-full max-w-[580px] xl:max-w-[630px]">
            <CrtMonitor channel={channel} onChannelChange={onChannelChange} compact />
          </div>
        </motion.div>

        {/* Beyond Pixels (Shown in Desktop Right Column; on Mobile accessed cleanly via About tab) */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:block lg:order-2 border-t border-[#111111]/10 pt-3"
        >
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] uppercase tracking-[0.22em] font-medium text-[#6E6E6A]">
              Beyond Pixels
            </span>
            <button
              type="button"
              onClick={() => onSelectView("about")}
              className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#6E6E6A] hover:text-[#111111] transition-colors"
            >
              Philosophy <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {BEYOND_PIXELS.map((item, idx) => (
              <div
                key={item.index}
                className="border border-[#111111]/10 rounded-xl p-3 bg-white/50 hover:border-[#111111]/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-[#111111]">{item.title}</span>
                  <span className="font-mono text-[10px] text-[#6E6E6A]">{BEYOND_TAGS[idx]}</span>
                </div>
                <p className="text-[11px] leading-relaxed text-[#6E6E6A]">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
