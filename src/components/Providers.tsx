"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { setLenis, scrollToTarget } from "@/lib/scroll";

export function Providers({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();

  // Smooth scrolling (Lenis) + anchor handling.
  useEffect(() => {
    if (reduced) {
      setLenis(null);
      return;
    }
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    setLenis(lenis);
    // If the intro overlay is already holding the scroll, keep Lenis stopped.
    if (document.body.style.overflow === "hidden") lenis.stop();

    let rafId = 0;
    let running = true;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Pause the loop when the tab is hidden.
    const onVisibility = () => {
      document.documentElement.classList.toggle("is-tab-hidden", document.hidden);
      if (document.hidden && running) {
        cancelAnimationFrame(rafId);
        running = false;
      } else if (!document.hidden && !running) {
        running = true;
        rafId = requestAnimationFrame(raf);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenis(null);
    };
  }, [reduced]);

  // Anchor links (skip-to-content etc.) use Lenis with navbar offset.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const anchor = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const id = href.slice(1);
      if (!document.getElementById(id)) return;
      e.preventDefault();
      scrollToTarget(id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
