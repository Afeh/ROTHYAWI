"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/animations";

/** Animated check-mark inside a circle, drawn on mount. */
export function SuccessCheck({ className = "h-16 w-16" }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <div
      className={`mx-auto grid place-items-center rounded-full bg-forest/10 text-forest ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <motion.circle
          cx="24"
          cy="24"
          r="20"
          stroke="#1E5E2E"
          strokeWidth="2"
          strokeOpacity="0.35"
          initial={{ pathLength: reduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
        />
        <motion.path
          d="M15 24.5 21.5 31 33.5 17.5"
          initial={{ pathLength: reduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 0.5, ease: EASE, delay: reduced ? 0 : 0.35 }}
        />
      </svg>
    </div>
  );
}
