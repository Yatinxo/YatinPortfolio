import { motion } from "framer-motion";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SOCIAL_LINKS, VIDEOS } from "../../data/portfolio";
import type { PortfolioView } from "../layout/Header";
import RoseText from "../ui/RoseText";
import CrtMonitor from "./CrtMonitor";

interface OverviewViewProps {
  channel: number;
  onChannelChange: (nextChannel: number) => void;
  onSelectView: (view: PortfolioView) => void;
}

const fadeUp = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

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
    <div className="max-w-[1440px] mx-auto w-full lg:h-full px-5 md:px-10 py-6 lg:py-0 flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-0 pb-10 lg:pb-0">
      {/* LEFT COLUMN (Desktop): Introduction, Selected Work & Direct Contact */}
      <div className="contents lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:py-8 lg:pr-10 lg:border-r lg:border-[#111111]/8 lg:gap-6 lg:min-h-0">
        {/* 1. Intro Block */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, ease: EASE }}
          className="order-1"
        >
          <h1 className="leading-none">
            <RoseText
              text="Yatin Thakur"
              className="text-[clamp(2.35rem,7.8vw,3rem)] lg:text-[clamp(2.6rem,4vw,4.1rem)]"
              letterGap="-0.025em"
              wordGap="0.34em"
            />
          </h1>

          <p className="mt-3 text-[15px] md:text-base font-normal tracking-tight text-[#6E6E6A]">
            Visual &amp; Motion Designer
          </p>

          <p className="mt-4 text-[14.5px] lg:text-[14px] leading-[1.7] text-[#3A3A37] max-w-md">
            I&apos;m based in Chandigarh, originally from Himachal Pradesh. Over the past 3–4
            years, I&apos;ve been designing, editing, and bringing ideas to life through visuals
            and motion.
          </p>
        </motion.div>

        {/* 2. Selected Work List (Synced with CRT Monitor) */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          className="order-3 lg:order-2"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A]">
              Selected Work
            </span>
            <button
              type="button"
              onClick={() => onSelectView("works")}
              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#6E6E6A] hover:text-[#111111] transition-colors"
            >
              View all <ArrowUpRight className="w-3 h-3" />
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
                  className="w-full py-3.5 flex items-center justify-between gap-4 text-left group transition-colors"
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-[11px] transition-colors ${
                        isSelected ? "text-[#111111] font-medium" : "text-[#6E6E6A]"
                      }`}
                    >
                      {video.index}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block text-[15px] tracking-tight transition-transform duration-300 group-hover:translate-x-1 ${
                          isSelected
                            ? "font-medium text-[#111111]"
                            : "font-normal text-[#6E6E6A] group-hover:text-[#111111]"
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
                    <span className="hidden sm:inline-block text-xs text-[#6E6E6A]">
                      {video.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#6E6E6A]">{video.year}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 3. Direct Contact */}
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
          className="order-4 lg:order-3 flex flex-col gap-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[14px] text-[#3A3A37]">Have a project in mind? Say hello.</p>

            <div className="flex items-center gap-2">
              <a
                href="mailto:yetithakur007@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#111111] text-[#FAFAF8] text-xs font-medium tracking-tight rounded-full hover:bg-[#2B2B29] transition-colors"
              >
                yetithakur007@gmail.com
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-2 rounded-full border border-[#111111]/15 text-[#6E6E6A] hover:text-[#111111] hover:border-[#111111]/40 transition-colors"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#111111]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile-only quiet link to About + social links */}
          <div className="flex md:hidden items-center justify-between pt-4 border-t border-[#111111]/10">
            <button
              type="button"
              onClick={() => onSelectView("about")}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#111111] font-medium"
            >
              More about me <ArrowUpRight className="w-3.5 h-3.5" />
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

      {/* RIGHT COLUMN (Desktop): Generous Studio CRT Preview */}
      <div className="contents lg:col-span-7 lg:flex lg:flex-col lg:justify-center lg:py-8 lg:pl-12 lg:min-h-0">
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
          className="order-2 lg:order-1 w-full max-w-[680px] mx-auto"
        >
          <CrtMonitor channel={channel} onChannelChange={onChannelChange} />
        </motion.div>
      </div>
    </div>
  );
}
