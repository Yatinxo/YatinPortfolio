import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});

    let pageLoaded = document.readyState === "complete";
    let minElapsed = false;
    let completed = false;

    const tryFinish = () => {
      if (!completed && pageLoaded && minElapsed) {
        completed = true;
        onComplete();
      }
    };

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryFinish();
    }, 1800);

    const maxTimer = window.setTimeout(() => {
      if (!completed) {
        completed = true;
        onComplete();
      }
    }, 3500);

    const onLoad = () => {
      pageLoaded = true;
      tryFinish();
    };

    if (!pageLoaded) {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener("load", onLoad);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[90] bg-black flex items-center justify-center p-6 select-none"
    >
      <video
        ref={videoRef}
        src="/Logo_Y.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 object-contain pointer-events-none"
      />
    </motion.div>
  );
}
