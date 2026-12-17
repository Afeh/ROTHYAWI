import type { Transition, Variants } from "framer-motion";

/** Shared easing used across UI animations. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const easeTransition = (duration = 0.6, delay = 0): Transition => ({
  duration,
  delay,
  ease: EASE,
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: easeTransition(0.7) },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: easeTransition(0.7) },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: easeTransition(0.5) },
};

export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;
