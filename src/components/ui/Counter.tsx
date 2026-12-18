"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface Props {
  value: number;
  placeholder: string;
  label: string;
  suffix?: string;
  tone?: "gold" | "green";
}

/** Count-up number that runs once at 40% visibility. No sparkles. */
export function Counter({ value, placeholder, label, suffix = "", tone = "gold" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4, once: true });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced || value === 0) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value]);

  const hasValue = value > 0;

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center gap-1 p-6 text-center ${
        tone === "gold" ? "bg-gold text-green-dark" : "bg-green-dark text-white"
      }`}
    >
      <span className="font-display text-[clamp(2.2rem,5vw,3.5rem)] font-bold leading-none tabular-nums">
        {hasValue ? `${display.toLocaleString("en-NG")}${suffix}` : placeholder}
      </span>
      <span className="text-sm font-semibold tracking-wide sm:text-base">{label}</span>
    </div>
  );
}
