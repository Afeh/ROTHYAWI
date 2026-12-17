"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface Props {
  value: number;
  placeholder: string;
  label: string;
  suffix?: string;
}

/** Count-up number that runs once at 40% visibility, with a gold sparkle at the end. */
export function Counter({ value, placeholder, label, suffix = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4, once: true });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reduced || value === 0) {
      setDisplay(value);
      setDone(true);
      return;
    }
    let raf = 0;
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDone(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value]);

  const hasValue = value > 0;

  return (
    <div ref={ref} className="relative flex flex-col items-center gap-2 text-center">
      <span className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-none text-forest tabular-nums">
        {hasValue ? `${display.toLocaleString("en-NG")}${suffix}` : placeholder}
      </span>
      <span className="text-sm font-medium tracking-wide text-ink/75 sm:text-base">{label}</span>

      {/* Gold sparkle burst at completion */}
      {done && hasValue && !reduced && (
        <span className="pointer-events-none absolute -top-3 left-1/2 h-0 w-0" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, i) => {
            const angle = (i / 10) * Math.PI * 2;
            return (
              <motion.span
                key={i}
                className="absolute block h-1.5 w-1.5 rounded-full bg-gold"
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(angle) * 46,
                  y: Math.sin(angle) * 36,
                  opacity: 0,
                  scale: 0.3,
                }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.015 }}
              />
            );
          })}
        </span>
      )}
    </div>
  );
}
