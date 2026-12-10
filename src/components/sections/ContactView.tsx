import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { SOCIAL_LINKS } from "../../data/portfolio";
import RoseText from "../ui/RoseText";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ContactView() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("yetithakur007@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="max-w-[1440px] mx-auto w-full lg:h-full px-5 md:px-10 py-6 md:py-10 pb-10 flex flex-col justify-between gap-8 min-h-0">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111111]/10 pb-4 shrink-0"
      >
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A]">Contact</span>
        <span className="text-xs text-[#6E6E6A]">Chandigarh · Himachal Pradesh</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
        className="my-auto py-4 lg:py-6 flex flex-col gap-5"
      >
        <div>
          <RoseText text="Say hello" className="text-[1.25rem] md:text-[1.45rem]" />
        </div>

        <h2 className="text-[clamp(2rem,8.2vw,4.5rem)] font-semibold tracking-[-0.04em] leading-[1.08] text-[#111111] max-w-4xl flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 gap-y-2">
          <span>Let&apos;s make something</span>
          <RoseText text="thoughtful" className="text-[0.95em]" />
          <span>together.</span>
        </h2>

        <p className="text-[14.5px] md:text-[15px] text-[#4A4A47] max-w-lg leading-relaxed">
          If you have a project in mind or just want to chat about visuals and motion, feel free to
          reach out.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="mailto:yetithakur007@gmail.com"
            className="inline-flex items-center gap-3 px-6 py-3.5 md:px-7 md:py-4 bg-[#111111] text-[#FAFAF8] text-sm md:text-base font-medium rounded-full hover:bg-[#2B2B29] transition-colors"
          >
            yetithakur007@gmail.com
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-5 py-3.5 md:py-4 rounded-full border border-[#111111]/15 text-xs md:text-sm font-medium text-[#111111] hover:border-[#111111]/45 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Email
              </>
            )}
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
        className="border-t border-[#111111]/10 pt-3 sm:pt-5 grid grid-cols-1 sm:grid-cols-5 divide-y sm:divide-y-0 divide-[#111111]/10 sm:gap-4 shrink-0"
      >
        <a
          href="https://www.linkedin.com/in/yatin-thakur-3b13b8179"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between py-3 sm:py-2 sm:border-b sm:border-transparent sm:hover:border-[#111111]/30 transition-colors"
        >
          <span className="text-xs uppercase tracking-[0.16em] text-[#6E6E6A] group-hover:text-[#111111] transition-colors">
            LinkedIn
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#6E6E6A] group-hover:text-[#111111] transition-colors" />
        </a>

        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between py-3 sm:py-2 sm:border-b sm:border-transparent sm:hover:border-[#111111]/30 transition-colors"
          >
            <span className="text-xs uppercase tracking-[0.16em] text-[#6E6E6A] group-hover:text-[#111111] transition-colors">
              {social.label}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#6E6E6A] group-hover:text-[#111111] transition-colors" />
          </a>
        ))}
      </motion.div>
    </div>
  );
}
