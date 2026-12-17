"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/animations";

interface Props {
  text: string;
  className?: string;
  /** Optional classes applied to a specific word, e.g. the last word. */
  accentLastWord?: boolean;
  accentClassName?: string;
  delay?: number;
  stagger?: number;
  /** Play immediately instead of waiting to enter the viewport. */
  immediate?: boolean;
}

/** Headline that reveals word by word with a mask slide-up. */
export function RevealText({
  text,
  className,
  accentLastWord = false,
  accentClassName,
  delay = 0,
  stagger = 0.12,
  immediate = false,
}: Props) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduced ? 0 : stagger, delayChildren: delay } },
  };
  const word = {
    hidden: { y: reduced ? 0 : "110%", opacity: reduced ? 0 : 1 },
    show: {
      y: "0%",
      opacity: 1,
      transition: { duration: reduced ? 0.3 : 0.85, ease: EASE },
    },
  };

  return (
    <motion.span
      className={cn("inline-block", className)}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={immediate ? undefined : { once: true, amount: 0.4 }}
      animate={immediate ? "show" : undefined}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]" aria-hidden="true">
          <motion.span
            variants={word}
            className={cn(
              "inline-block will-change-transform",
              accentLastWord && i === words.length - 1 && accentClassName
            )}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
