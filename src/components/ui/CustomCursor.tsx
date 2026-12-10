import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hoverState, setHoverState] = useState<{ active: boolean; label: string }>({
    active: false,
    label: "",
  });

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 420, mass: 0.4 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [data-cursor]");
      if (interactive) {
        const label = interactive.getAttribute("data-cursor") || "";
        setHoverState({ active: true, label });
      } else {
        setHoverState({ active: false, label: "" });
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]">
      {/* Outer reactive ring / pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hoverState.label ? 56 : hoverState.active ? 34 : 22,
          height: hoverState.label ? 24 : hoverState.active ? 34 : 22,
          backgroundColor: hoverState.label
            ? "rgba(17, 17, 17, 0.92)"
            : hoverState.active
              ? "rgba(17, 17, 17, 0.06)"
              : "rgba(17, 17, 17, 0)",
          borderColor: hoverState.active
            ? "rgba(17, 17, 17, 0.45)"
            : "rgba(17, 17, 17, 0.22)",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="fixed top-0 left-0 rounded-full border flex items-center justify-center"
      >
        {hoverState.label ? (
          <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#FAFAF8]">
            {hoverState.label}
          </span>
        ) : null}
      </motion.div>

      {/* Precision inner dot */}
      {!hoverState.label && (
        <motion.div
          style={{
            x: cursorX,
            y: cursorY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            scale: hoverState.active ? 0.5 : 1,
          }}
          className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#111111]"
        />
      )}
    </div>
  );
}
