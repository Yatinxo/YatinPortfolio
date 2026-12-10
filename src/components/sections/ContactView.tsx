import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import { SOCIAL_LINKS } from "../../data/portfolio";
import RoseText from "../ui/RoseText";

export default function ContactView() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("yetithakur007@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="max-w-[1440px] mx-auto w-full h-full px-5 md:px-10 py-6 md:py-10 flex flex-col justify-between min-h-0">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between border-b border-[#111111]/10 pb-4 shrink-0"
      >
        <span className="text-[10px] uppercase tracking-[0.24em] text-[#6E6E6A]">
          Contact &amp; Inquiries
        </span>
        <span className="text-[10px] uppercase tracking-[0.24em] text-[#6E6E6A]">
          Chandigarh · Himachal Pradesh
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        className="my-auto py-6 flex flex-col gap-6"
      >
        <p className="text-xs uppercase tracking-[0.22em] text-[#6E6E6A]">
          Ready to collaborate?
        </p>

        <h2 className="text-[clamp(2.2rem,5vw,4.6rem)] font-semibold tracking-[-0.04em] leading-[1.06] text-[#111111] max-w-4xl flex flex-wrap items-baseline gap-x-4">
          <span>Let&apos;s build something</span>
          <RoseText text="extraordinary" className="text-[0.95em]" />
          <span>together.</span>
        </h2>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="mailto:yetithakur007@gmail.com"
            data-cursor="MAIL"
            className="inline-flex items-center gap-3 px-7 py-4 bg-[#111111] text-[#FAFAF8] text-sm md:text-base font-medium rounded-full hover:bg-[#2B2B29] transition-colors"
          >
            yetithakur007@gmail.com
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            data-cursor="COPY"
            className="inline-flex items-center gap-2 px-5 py-4 rounded-full border border-[#111111]/15 text-xs md:text-sm font-medium text-[#111111] hover:border-[#111111]/45 transition-colors"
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
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="border-t border-[#111111]/10 pt-5 grid grid-cols-2 sm:grid-cols-5 gap-4 shrink-0"
      >
        <a
          href="https://www.linkedin.com/in/yatin-thakur-3b13b8179"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="OPEN"
          className="group flex items-center justify-between py-2 border-b border-transparent hover:border-[#111111]/30 transition-colors"
        >
          <span className="text-xs uppercase tracking-[0.18em] text-[#6E6E6A] group-hover:text-[#111111] transition-colors">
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
            data-cursor="OPEN"
            className="group flex items-center justify-between py-2 border-b border-transparent hover:border-[#111111]/30 transition-colors"
          >
            <span className="text-xs uppercase tracking-[0.18em] text-[#6E6E6A] group-hover:text-[#111111] transition-colors">
              {social.label}
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#6E6E6A] group-hover:text-[#111111] transition-colors" />
          </a>
        ))}
      </motion.div>
    </div>
  );
}
