import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";
import { VIDEOS, type VideoProject } from "../../data/portfolio";
import RoseText from "../ui/RoseText";
import RoseFontView from "./RoseFontView";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function WorkVideoCard({ video, index }: { video: VideoProject; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: EASE }}
      className="group flex flex-col"
    >
      <div
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            togglePlay();
          }
        }}
        aria-label={`${isPlaying ? "Pause" : "Play"} ${video.title}`}
        className="relative w-full aspect-[16/10] bg-[#141413] overflow-hidden rounded-xl border border-[#111111]/12 group-hover:border-[#111111]/35 transition-colors duration-300 cursor-pointer"
      >
        <video
          ref={videoRef}
          src={video.src}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />

        {/* Top-left index */}
        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#FAFAF8]/90 text-[#111111] font-mono text-[10px] tracking-widest">
          {video.index}
        </span>

        {/* Bottom-right playback & audio controls */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5 opacity-90 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity duration-300">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
            className="p-2 rounded-full bg-[#FAFAF8]/90 text-[#111111] hover:bg-[#FAFAF8] transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? `Unmute ${video.title}` : `Mute ${video.title}`}
            className="p-2 rounded-full bg-[#FAFAF8]/90 text-[#111111] hover:bg-[#FAFAF8] transition-colors"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="leading-none">
          <RoseText text={video.title} className="text-[1.4rem] md:text-[1.65rem]" />
        </h3>
        <span className="font-mono text-xs text-[#6E6E6A] shrink-0">{video.year}</span>
      </div>
      <p className="text-xs text-[#6E6E6A] mt-2">{video.category}</p>
      <p className="text-[13.5px] md:text-[13px] text-[#4A4A47] leading-relaxed mt-1.5">
        {video.description}
      </p>
    </motion.article>
  );
}

interface WorksViewProps {
  subpage: "videos" | "rose-font";
  onSubpageChange: (subpage: "videos" | "rose-font") => void;
}

export default function WorksView({ subpage, onSubpageChange }: WorksViewProps) {
  return (
    <AnimatePresence mode="wait">
      {subpage === "rose-font" ? (
        <motion.div
          key="rose-font-subpage"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: EASE }}
          className="min-h-full lg:h-full w-full"
        >
          <RoseFontView onBack={() => onSubpageChange("videos")} />
        </motion.div>
      ) : (
        <motion.div
          key="work-videos-page"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: EASE }}
          className="max-w-[1440px] mx-auto w-full lg:h-full px-5 md:px-10 py-6 lg:py-8 pb-10 lg:pb-8 flex flex-col justify-between gap-7 lg:gap-8 min-h-0"
        >
          {/* Editorial Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#111111]/10 pb-4 shrink-0"
          >
            <div>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#6E6E6A]">
                Selected Work
              </span>
              <h2 className="text-[1.9rem] sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#111111] mt-2 flex flex-wrap items-baseline gap-x-3">
                <span>Motion &amp; Visual</span>
                <RoseText text="Direction" className="text-[0.95em]" />
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <p className="text-[13px] lg:text-xs text-[#6E6E6A]">
                Click any video to pause or unmute.
              </p>
              <button
                type="button"
                onClick={() => onSubpageChange("rose-font")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#111111]/18 text-xs font-medium text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-[#FAFAF8] transition-colors"
              >
                <span>Rose Font — Story &amp; Letters</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Pure Full-Width Work Videos Grid */}
          <div className="flex-1 min-h-0 flex items-center">
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-7 lg:gap-9">
              {VIDEOS.map((video, idx) => (
                <WorkVideoCard key={video.id} video={video} index={idx} />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
