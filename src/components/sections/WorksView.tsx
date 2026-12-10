import { motion } from "framer-motion";
import { VIDEOS } from "../../data/portfolio";
import RoseText from "../ui/RoseText";
import CrtMonitor from "./CrtMonitor";

interface WorksViewProps {
  channel: number;
  onChannelChange: (nextChannel: number) => void;
}

export default function WorksView({ channel, onChannelChange }: WorksViewProps) {
  return (
    <div className="max-w-[1440px] mx-auto w-full lg:h-full px-5 md:px-10 py-6 lg:py-7 pb-10 lg:pb-7 flex flex-col justify-between gap-7 lg:gap-5 min-h-0">
      {/* Editorial Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 border-b border-[#111111]/10 pb-4 shrink-0"
      >
        <div>
          <span className="text-[11px] lg:text-[10px] uppercase tracking-[0.22em] text-[#6E6E6A]">
            Archive &amp; Selected Works
          </span>
          <h2 className="text-[1.9rem] sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#111111] mt-1.5 flex flex-wrap items-baseline gap-x-3">
            <span>Motion &amp; Visual</span>
            <RoseText text="Direction" className="text-[0.95em]" />
          </h2>
        </div>
        <p className="text-[13.5px] lg:text-xs text-[#6E6E6A] max-w-xs leading-relaxed">
          Tap a piece to load it onto the studio monitor or use the hardware channel controls.
        </p>
      </motion.div>

      {/* Main Split: Dominant Project Thumbnails + Studio CRT Monitor */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
        {/* Project Thumbnails Grid */}
        <div className="order-2 lg:order-1 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {VIDEOS.map((video, idx) => {
            const isActive = idx === channel;
            return (
              <motion.button
                key={video.id}
                type="button"
                onClick={() => onChannelChange(idx)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                data-cursor={isActive ? "PLAYING" : "LOAD"}
                className="group text-left flex flex-col focus:outline-none"
              >
                <div
                  className={`relative w-full aspect-[16/10] bg-[#111111] overflow-hidden rounded-xl border transition-colors duration-300 ${
                    isActive
                      ? "border-[#111111] ring-1 ring-[#111111]"
                      : "border-[#111111]/15 group-hover:border-[#111111]/50"
                  }`}
                >
                  <video
                    src={video.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FAFAF8]/90 text-[#111111] font-mono text-[10px] tracking-widest">
                    {video.index}
                  </div>
                  {isActive && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#111111] text-[#FAFAF8] text-[9px] uppercase tracking-[0.18em]">
                      On Air
                    </div>
                  )}
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="text-lg md:text-xl font-semibold tracking-tight text-[#111111] group-hover:translate-x-0.5 transition-transform">
                    {video.title}
                  </h3>
                  <span className="font-mono text-xs text-[#6E6E6A] shrink-0">{video.year}</span>
                </div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#6E6E6A] mt-0.5">
                  {video.category}
                </p>
                <p className="text-[13px] lg:text-xs text-[#4A4A47] leading-relaxed mt-2 lg:line-clamp-2">
                  {video.description}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Studio CRT Monitor */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 lg:col-span-5 flex flex-col gap-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] lg:text-[10px] uppercase tracking-[0.22em] text-[#6E6E6A]">
              Live Playback
            </span>
            <span className="font-mono text-[11px] lg:text-[10px] uppercase tracking-[0.16em] text-[#111111]">
              Studio CRT
            </span>
          </div>
          <CrtMonitor channel={channel} onChannelChange={onChannelChange} />
        </motion.div>
      </div>
    </div>
  );
}
