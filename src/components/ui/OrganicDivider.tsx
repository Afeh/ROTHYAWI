"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMounted } from "@/lib/hooks";

const WAVE = "M0,56 C160,96 300,14 480,30 C650,45 760,92 930,74 C1090,57 1220,8 1440,40 L1440,130 L0,130 Z";

/**
 * Organic curved divider between sections. Filled with the colour of the NEXT
 * section so the curve reads as a wave. A second, translucent wave drifts
 * slightly with scroll for a gentle morph effect.
 */
export function OrganicDivider({
  fill,
  className,
  flip = false,
}: {
  /** Any CSS colour, e.g. "var(--color-paper)". */
  fill: string;
  className?: string;
  flip?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [8, -10]);

  return (
    <div
      ref={ref}
      className={cn("pointer-events-none relative w-full overflow-hidden leading-none", className)}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className={cn("block h-[52px] w-full sm:h-[76px] md:h-[96px]", flip && "rotate-180")}
      >
        {/* Base wave — static, always reaches the bottom edge */}
        <path d={WAVE} fill={fill} />
        {/* Drifting overlay wave for the subtle morph */}
        <motion.path
          d={WAVE}
          fill={fill}
          fillOpacity={0.45}
          style={mounted && !reduced ? { y: drift } : undefined}
        />
      </svg>
    </div>
  );
}
