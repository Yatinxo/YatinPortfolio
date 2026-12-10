import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { VIDEOS } from "../../data/portfolio";

interface CrtMonitorProps {
  channel: number;
  onChannelChange: (nextChannel: number) => void;
  compact?: boolean;
}

export default function CrtMonitor({
  channel,
  onChannelChange,
  compact = false,
}: CrtMonitorProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeVideo = VIDEOS[channel] ?? VIDEOS[0];

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (isPlaying) {
      videoEl.play().catch(() => {
        // Ignore autoplay promise rejection if browser blocks unmuted playback
      });
    } else {
      videoEl.pause();
    }
  }, [isPlaying, channel]);

  const switchChannel = (direction: "up" | "down") => {
    if (VIDEOS.length <= 1) return;
    const next =
      direction === "up"
        ? (channel + 1) % VIDEOS.length
        : channel === 0
          ? VIDEOS.length - 1
          : channel - 1;
    onChannelChange(next);
    setIsPlaying(true);
  };

  return (
    <div className="w-full relative select-none">
      {/* Studio Monitor Housing */}
      <div
        className={`bg-[#181817] rounded-2xl border border-[#111111]/12 shadow-[0_12px_32px_-16px_rgba(17,17,17,0.16)] flex flex-col sm:flex-row ${
          compact ? "p-2 md:p-3.5 gap-2 md:gap-4" : "p-2.5 md:p-5 gap-2.5 md:gap-5"
        }`}
      >
        {/* Screen Bezel */}
        <div
          className={`flex-1 bg-[#0B0B0A] rounded-xl border border-white/10 relative flex items-center justify-center overflow-hidden ${
            compact ? "p-1.5 md:p-3" : "p-2 md:p-4"
          }`}
        >
          {/* Clean Display Frame */}
          <div className="relative w-full aspect-video bg-[#050505] rounded-lg overflow-hidden border border-[#242422]">
            <AnimatePresence mode="wait">
              <motion.video
                key={`video-${activeVideo.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                ref={videoRef}
                src={activeVideo.src}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                onClick={() => setIsPlaying((prev) => !prev)}
                data-cursor={isPlaying ? "PAUSE" : "PLAY"}
                className="w-full h-full object-contain cursor-pointer"
              />
            </AnimatePresence>

            {/* Monitor OSD */}
            <div className="absolute top-3 right-3 md:top-4 md:right-5 z-20 pointer-events-none opacity-85 mix-blend-screen text-right">
              <span className="block font-mono text-[11px] md:text-[15px] text-[#00ff00] font-bold drop-shadow-[0_0_8px_rgba(0,255,0,0.8)]">
                CH {activeVideo.index}
              </span>
              <span className="block font-mono text-[9px] md:text-[11px] text-[#00ff00] font-bold drop-shadow-[0_0_8px_rgba(0,255,0,0.8)] mt-0.5">
                VOL {isMuted ? "MUTE" : "ON"}
              </span>
            </div>

            <div className="absolute bottom-3 left-3 md:bottom-4 md:left-5 z-20 pointer-events-none opacity-85 mix-blend-screen">
              <span className="font-mono text-[9px] md:text-[11px] uppercase tracking-widest text-[#00ff00] font-bold drop-shadow-[0_0_8px_rgba(0,255,0,0.8)]">
                {isPlaying ? "► RUNNING" : "❚❚ PAUSED"}
              </span>
            </div>
          </div>
        </div>

        {/* Physical Control Deck */}
        <div
          className={`bg-[#131312] rounded-xl border border-white/10 flex flex-row sm:flex-col items-center justify-around sm:justify-center ${
            compact
              ? "w-full sm:w-20 md:w-24 px-2 py-2 sm:py-3 gap-2 sm:gap-3.5"
              : "w-full sm:w-28 px-3 py-2.5 sm:py-5 gap-3 sm:gap-5"
          }`}
        >
          {/* Play / Pause */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[9px] uppercase font-medium text-[#7A7A76] tracking-[0.18em]">
              {isPlaying ? "HOLD" : "PLAY"}
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              data-cursor={isPlaying ? "PAUSE" : "PLAY"}
              className={`${
                compact ? "w-10 h-10 md:w-11 md:h-11" : "w-12 h-12 md:w-14 md:h-14"
              } rounded-full bg-[#242422] hover:bg-[#2E2E2B] border border-[#383835] active:translate-y-0.5 transition-all flex items-center justify-center text-[#E5E2E1]`}
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current ml-0.5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
          </div>

          {/* Channel UP */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[9px] uppercase font-medium text-[#7A7A76] tracking-[0.18em]">
              CH UP
            </span>
            <button
              type="button"
              onClick={() => switchChannel("up")}
              aria-label="Next Channel"
              data-cursor="NEXT"
              className={`${
                compact ? "w-10 h-10 md:w-11 md:h-11" : "w-12 h-12 md:w-14 md:h-14"
              } rounded-full bg-[#242422] hover:bg-[#2E2E2B] border border-[#383835] active:translate-y-0.5 transition-all flex items-center justify-center`}
            >
              <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#111110]" />
            </button>
          </div>

          {/* Channel DOWN */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[9px] uppercase font-medium text-[#7A7A76] tracking-[0.18em]">
              CH DN
            </span>
            <button
              type="button"
              onClick={() => switchChannel("down")}
              aria-label="Previous Channel"
              data-cursor="PREV"
              className={`${
                compact ? "w-10 h-10 md:w-11 md:h-11" : "w-12 h-12 md:w-14 md:h-14"
              } rounded-full bg-[#242422] hover:bg-[#2E2E2B] border border-[#383835] active:translate-y-0.5 transition-all flex items-center justify-center`}
            >
              <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#111110]" />
            </button>
          </div>

          {/* Volume */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[9px] uppercase font-medium text-[#7A7A76] tracking-[0.18em]">
              VOL
            </span>
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label="Toggle Volume"
              data-cursor={isMuted ? "UNMUTE" : "MUTE"}
              className={`${
                compact ? "w-10 h-10 md:w-11 md:h-11" : "w-12 h-12 md:w-14 md:h-14"
              } rounded-full bg-[#242422] hover:bg-[#2E2E2B] border border-[#383835] active:translate-y-0.5 transition-all flex items-center justify-center`}
            >
              <div
                className={`w-4 h-4 md:w-5 md:h-5 rounded-full transition-colors ${
                  !isMuted
                    ? "bg-[#003300] border border-[#00ff00]"
                    : "bg-[#111110]"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
