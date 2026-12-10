import type { PortfolioView } from "./Header";

interface FooterProps {
  onSelectView: (view: PortfolioView) => void;
}

export default function Footer({ onSelectView }: FooterProps) {
  return (
    <footer className="w-full shrink-0 border-t border-[#111111]/10 bg-[#FAFAF8]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-11 md:h-12 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="text-[10px] md:text-[11px] tracking-[0.28em] font-medium uppercase text-[#6E6E6A]">
            ©2026 YETI
          </span>
          <span className="hidden sm:inline-block text-[10px] tracking-[0.24em] uppercase text-[#6E6E6A]/70">
            Himachal Pradesh, IN
          </span>
        </div>

        <div className="flex items-center gap-5 md:gap-8">
          <a
            href="https://www.linkedin.com/in/yatin-thakur-3b13b8179"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="OPEN"
            className="text-[10px] md:text-[11px] tracking-[0.28em] font-medium uppercase text-[#6E6E6A] hover:text-[#111111] transition-colors"
          >
            LINKEDIN
          </a>
          <button
            type="button"
            onClick={() => onSelectView("works")}
            className="text-[10px] md:text-[11px] tracking-[0.28em] font-medium uppercase text-[#6E6E6A] hover:text-[#111111] transition-colors"
          >
            ARCHIVE
          </button>
          <a
            href="mailto:yetithakur007@gmail.com"
            data-cursor="MAIL"
            className="text-[10px] md:text-[11px] tracking-[0.28em] font-medium uppercase text-[#6E6E6A] hover:text-[#111111] transition-colors"
          >
            EMAIL
          </a>
        </div>
      </div>
    </footer>
  );
}
