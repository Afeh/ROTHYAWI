import type { Transition } from "framer-motion";

/** Shared easing for the single scroll-reveal system. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const easeTransition = (duration = 0.6, delay = 0): Transition => ({
  duration,
  delay,
  ease: EASE,
});

/** Fade up 20px over ~0.6s, once. Stagger grid items by ~80ms. */
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 } as const,
  transition: { duration: 0.6, ease: EASE, delay },
});

export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;
