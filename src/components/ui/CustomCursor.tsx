import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const lastXRef = useRef<number | null>(null);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const rawRoll = useMotionValue(0);

  const springConfig = { damping: 34, stiffness: 850, mass: 0.25 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);
  const smoothRoll = useSpring(rawRoll, { damping: 24, stiffness: 260, mass: 0.35 });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      if (lastXRef.current !== null) {
        const dx = e.clientX - lastXRef.current;
        rawRoll.set(rawRoll.get() + dx * 0.9);
      }
      lastXRef.current = e.clientX;

      document.documentElement.classList.add("custom-cursor-ready");
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const clickable = target?.closest(
        'a, button, [role="button"], video, input, textarea, select, [data-cursor]'
      );
      setIsHovering(Boolean(clickable));
    };

    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);
    const onLeave = () => {
      setVisible(false);
      setIsHovering(false);
      setIsClicking(false);
      lastXRef.current = null;
      document.documentElement.classList.remove("custom-cursor-ready");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("custom-cursor-ready");
    };
  }, [cursorX, cursorY, rawRoll]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="fixed top-0 left-0 w-[22px] h-[22px]"
      >
        {/* Minimalist Kicking Foot — anchored to the left of the football without shifting hotspot */}
        <AnimatePresence>
          {isHovering && (
            <motion.div
              key="kicking-foot"
              initial={{ opacity: 0, x: -12, y: -6, rotate: -26, scale: 0.8 }}
              animate={{
                opacity: 1,
                x: isClicking ? 2 : 0,
                y: isClicking ? 1 : 0,
                rotate: isClicking ? 16 : -6,
                scale: 1,
              }}
              exit={{ opacity: 0, x: -10, y: -4, rotate: -24, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 520, damping: 26 }}
              style={{ originX: 0.2, originY: 0.2 }}
              className="absolute right-[17px] -top-[4px] drop-shadow-[0_2px_6px_rgba(17,17,17,0.16)]"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Stylized minimalist foot / cleat poised to strike */}
                <path
                  d="M7 5.5C9.5 4.8 12.2 5.4 13.4 7.6L16.2 13.8C17.1 15.6 18.8 16.9 20.8 17.5L25.8 19C27.5 19.5 28.4 21.1 27.9 22.6C27.4 24 25.8 24.7 23.8 24.6L11.2 23.6C8.8 23.4 7.2 21.8 6.8 19.4L5.2 9.4C4.9 7.5 5.6 5.9 7 5.5Z"
                  fill="#111111"
                  stroke="#FAFAF8"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {/* Minimalist lace / vamp detail */}
                <path
                  d="M15.4 15.2L17.4 14.3M17.2 17.2L19 16.1"
                  stroke="#FAFAF8"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimalist Swiss Football Pointer */}
        <motion.div
          style={{ rotate: smoothRoll }}
          animate={{
            scale: isClicking ? 0.88 : isHovering ? 1.12 : 1,
            x: isClicking && isHovering ? 5 : 0,
            y: isClicking && isHovering ? -2 : 0,
          }}
          transition={{ type: "spring", stiffness: 550, damping: 24 }}
          className="drop-shadow-[0_2px_5px_rgba(17,17,17,0.18)]"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer ball */}
            <circle
              cx="12"
              cy="12"
              r="9.75"
              fill="#FAFAF8"
              stroke="#111111"
              strokeWidth="1.75"
            />
            {/* Center pentagon */}
            <polygon
              points="12,7.6 16.1,10.6 14.5,15.4 9.5,15.4 7.9,10.6"
              fill="#111111"
            />
            {/* Seam lines */}
            <path
              d="M12 7.6V2.4M16.1 10.6L21.1 9M14.5 15.4L17.8 19.8M9.5 15.4L6.2 19.8M7.9 10.6L2.9 9"
              stroke="#111111"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            {/* Subtle outer patch arcs for authentic soccer ball feel */}
            <path
              d="M9.7 2.6L12 3.8L14.3 2.6M20.2 6.8L20.1 9.3L21.5 11.1M19.4 18.4L17.4 19.4L15.7 21.1M4.6 18.4L6.6 19.4L8.3 21.1M3.8 6.8L3.9 9.3L2.5 11.1"
              stroke="#111111"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
