"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/animations";

interface FlipCardProps {
  flipped: boolean;
  onToggle: () => void;
  front: ReactNode;
  back: ReactNode;
  /** Accessible label of the toggle when the front (heading) is showing. */
  showBackLabel: string;
  /** Accessible label of the toggle when the back (text) is showing. */
  showFrontLabel: string;
  /** Flip on mouse hover (desktop). */
  hoverFlip?: boolean;
  className?: string;
}

/**
 * Accessible 3D flip card. The whole card is a toggle button; hidden faces are
 * `inert` and `aria-hidden`, so screen readers only read the visible side.
 */
export function FlipCard({
  flipped,
  onToggle,
  front,
  back,
  showBackLabel,
  showFrontLabel,
  hoverFlip = true,
  className,
}: FlipCardProps) {
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  const effective = flipped || hovered;

  return (
    <div
      className={cn("perspective-1500 relative h-[560px] w-full select-none sm:h-[570px] lg:h-[600px]", className)}
      onPointerEnter={(e) => {
        if (hoverFlip && e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHovered(false);
      }}
    >
      <motion.div
        className="preserve-3d relative h-full w-full"
        animate={{ rotateY: effective ? 180 : 0 }}
        transition={{ duration: reduced ? 0 : 0.8, ease: EASE }}
      >
        {/* Front: heading only */}
        <div
          className="backface-hidden absolute inset-0"
          aria-hidden={effective || undefined}
          inert={effective}
        >
          {front}
        </div>
        {/* Back: full text */}
        <div
          className="backface-hidden rotate-y-180 absolute inset-0"
          aria-hidden={!effective || undefined}
          inert={!effective}
        >
          {back}
        </div>
      </motion.div>

      <button
        type="button"
        onClick={onToggle}
        aria-pressed={flipped}
        aria-label={effective ? showFrontLabel : showBackLabel}
        className="absolute inset-0 z-20 rounded-[1.75rem] focus-visible:outline-offset-4"
      />
    </div>
  );
}
