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
  const [isSwitching, setIsSwitching] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const switchTimerRef = useRef<number | null>(null);

  const activeVideo = VIDEOS[channel] ?? VIDEOS[0];

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || isSwitching) return;
    if (isPlaying) {
      videoEl.play().catch(() => {
        // Ignore autoplay promise rejection if browser blocks unmuted playback
      });
    } else {
      videoEl.pause();
    }
  }, [isPlaying, channel, isSwitching]);

  const switchChannel = (direction: "up" | "down") => {
    if (isSwitching || VIDEOS.length <= 1) return;

    setIsSwitching(true);
    switchTimerRef.current = window.setTimeout(() => {
      const next =
        direction === "up"
          ? (channel + 1) % VIDEOS.length
          : channel === 0
            ? VIDEOS.length - 1
            : channel - 1;
      onChannelChange(next);
      setIsPlaying(true);
      window.setTimeout(() => setIsSwitching(false), 180);
    }, 140);
  };

  return (
    <div className="w-full relative select-none">
      {/* Studio CRT Housing — crisp matte charcoal hardware on Swiss paper */}
      <div
        className={`bg-[#181817] rounded-2xl border border-[#111111]/15 shadow-[0_24px_60px_-20px_rgba(17,17,17,0.22)] flex flex-col sm:flex-row ${
          compact ? "p-2.5 md:p-3.5 gap-2.5 md:gap-4" : "p-3.5 md:p-6 gap-4 md:gap-6"
        }`}
      >
        {/* TV Screen Bezel */}
        <div
          className={`flex-1 bg-[#0B0B0A] rounded-xl border border-white/10 relative flex items-center justify-center shadow-[inset_0_0_32px_#000] overflow-hidden ${
            compact ? "p-2 md:p-3" : "p-2.5 md:p-4"
          }`}
        >
          {/* Display Tube */}
          <div className="relative w-full aspect-video bg-[#050505] rounded-lg overflow-hidden border border-[#242422]">
            <AnimatePresence mode="wait">
              {!isSwitching ? (
                <motion.video
                  key={`video-${activeVideo.id}`}
                  initial={{ opacity: 0, filter: "brightness(2.4) contrast(1.6)" }}
                  animate={{ opacity: 1, filter: "brightness(1) contrast(1.06)" }}
                  exit={{ opacity: 0, filter: "brightness(2.4)" }}
                  transition={{ duration: 0.18 }}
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
              ) : (
                <div className="w-full h-full bg-[#111] flex items-center justify-center">
                  <div
                    className="w-full h-full opacity-35 bg-repeat"
                    style={{
                      backgroundImage: `url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noise)"/></svg>')`,
                    }}
                  />
                </div>
              )}
            </AnimatePresence>

            {/* CRT Scanlines */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.16)_50%)] bg-[length:100%_4px] z-10 mix-blend-overlay" />

            {/* CRT Vignette */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)] z-10" />

            {/* Subtle Screen Glare */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/10 to-transparent z-10 w-full h-[55%] skew-y-12 origin-top-left opacity-15 transform -translate-y-8" />

            {/* Retro TV OSD */}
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
                {isPlaying ? "PLAY ►" : "PAUSE ❚❚"} {activeVideo.title}
              </span>
            </div>
          </div>
        </div>

        {/* Physical Control Deck */}
        <div
          className={`bg-[#131312] rounded-xl border border-white/10 flex flex-row sm:flex-col items-center justify-around sm:justify-center ${
            compact
              ? "w-full sm:w-20 md:w-24 p-2.5 sm:py-3 gap-2 sm:gap-3.5"
              : "w-full sm:w-28 p-3.5 sm:py-5 gap-3 sm:gap-5"
          }`}
        >
          {/* Play / Pause */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="text-[9px] uppercase font-medium text-[#7A7A76] tracking-[0.18em]">
              {isPlaying ? "PAUSE" : "PLAY"}
            </span>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              data-cursor={isPlaying ? "PAUSE" : "PLAY"}
              className={`${
                compact ? "w-10 h-10 md:w-11 md:h-11" : "w-12 h-12 md:w-14 md:h-14"
              } rounded-full bg-gradient-to-b from-[#2b2b29] to-[#1a1a19] border border-[#383835] shadow-[0_6px_14px_rgba(0,0,0,0.75),inset_0_1px_2px_rgba(255,255,255,0.12)] active:translate-y-0.5 transition-all flex items-center justify-center text-[#E5E2E1]`}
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
              } rounded-full bg-gradient-to-b from-[#2b2b29] to-[#1a1a19] border border-[#383835] shadow-[0_6px_14px_rgba(0,0,0,0.75),inset_0_1px_2px_rgba(255,255,255,0.12)] active:translate-y-0.5 transition-all flex items-center justify-center`}
            >
              <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#0d0d0c] shadow-[inset_0_2px_5px_rgba(0,0,0,0.9)]" />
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
              } rounded-full bg-gradient-to-b from-[#2b2b29] to-[#1a1a19] border border-[#383835] shadow-[0_6px_14px_rgba(0,0,0,0.75),inset_0_1px_2px_rgba(255,255,255,0.12)] active:translate-y-0.5 transition-all flex items-center justify-center`}
            >
              <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#0d0d0c] shadow-[inset_0_2px_5px_rgba(0,0,0,0.9)]" />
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
              } rounded-full bg-gradient-to-b from-[#2b2b29] to-[#1a1a19] border border-[#383835] shadow-[0_6px_14px_rgba(0,0,0,0.75),inset_0_1px_2px_rgba(255,255,255,0.12)] active:translate-y-0.5 transition-all flex items-center justify-center`}
            >
              <div
                className={`w-4 h-4 md:w-5 md:h-5 rounded-full shadow-[inset_0_2px_5px_rgba(0,0,0,0.9)] transition-colors ${
                  !isMuted
                    ? "bg-[#003300] border border-[#00ff00] shadow-[0_0_10px_rgba(0,255,0,0.7)]"
                    : "bg-[#0d0d0c]"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
