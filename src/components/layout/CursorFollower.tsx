"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useFinePointer } from "@/lib/hooks";

/** Soft gold ring that follows the pointer. Desktop / fine pointer only. */
export function CursorFollower() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.35 });

  const [mode, setMode] = useState<"idle" | "hover" | "play">("idle");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as Element | null;
      if (target?.closest?.('[data-cursor="play"]')) {
        setMode("play");
      } else if (target?.closest?.("a, button, [role='button'], input, textarea, select, [data-cursor='hover']")) {
        setMode("hover");
      } else {
        setMode("idle");
      }
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = mode === "play" ? 84 : mode === "hover" ? 54 : 34;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[150] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold/90 bg-gold/10 shadow-[0_0_24px_rgba(232,185,35,0.35)] backdrop-blur-[1px] md:flex"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
      animate={{ width: size, height: size }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      {mode === "play" && (
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold" style={{ color: "#f6d465" }}>
          Play
        </span>
      )}
    </motion.div>
  );
}
