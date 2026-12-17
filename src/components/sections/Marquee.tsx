"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { site } from "@/content/site";
import { useMounted } from "@/lib/hooks";

/** Infinite purple ticker. Pauses on hover; reverses with scroll direction. */
export function Marquee() {
  const reducedMotion = !!useReducedMotion();
  const mounted = useMounted();
  // Render the moving ticker on the server and first client render to avoid a
  // hydration mismatch, then switch to the static list if motion is reduced.
  const reduced = mounted && reducedMotion;
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const directionRef = useRef(1);
  const offsetRef = useRef(0);
  const visibleRef = useRef(true);

  useEffect(() => {
    if (reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;

    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY + 1) directionRef.current = 1;
      else if (y < lastY - 1) directionRef.current = -1;
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(track);

    let raf = 0;
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(48, now - prev);
      prev = now;
      if (!pausedRef.current && visibleRef.current && !document.hidden) {
        const half = track.scrollWidth / 2;
        if (half > 0) {
          offsetRef.current = (offsetRef.current + (48 * dt) / 1000 * directionRef.current) % half;
          if (offsetRef.current < 0) offsetRef.current += half;
          track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  const row = (ariaHidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {site.marquee.map((word) => (
        <span key={word} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-6 py-5 font-display text-lg italic tracking-wide text-cream sm:px-8 sm:text-xl">
            {word}
          </span>
          <span className="h-2 w-2 shrink-0 rotate-45 rounded-[2px] bg-gold" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  if (reduced) {
    return (
      <section aria-label="What we stand for" className="relative z-10 rounded-t-[2rem] bg-purple text-cream sm:rounded-t-[2.5rem]">
        <div className="container-x flex flex-wrap justify-center gap-x-6 gap-y-1 py-5 text-center">
          {site.marquee.map((word) => (
            <span key={word} className="font-display text-lg italic">
              {word}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="What we stand for"
      className="relative z-10 -mt-6 overflow-hidden rounded-t-[2rem] border-y border-gold/25 bg-purple text-cream shadow-[0_-18px_50px_-24px_rgba(22,33,15,0.55)] sm:rounded-t-[2.5rem]"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") pausedRef.current = true;
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") pausedRef.current = false;
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden="true">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "repeating-linear-gradient(60deg, transparent 0 18px, rgba(240,255,214,0.25) 18px 19px), repeating-linear-gradient(-60deg, transparent 0 18px, rgba(240,255,214,0.18) 18px 19px)",
          }}
        />
      </div>
      <div className="relative overflow-hidden py-0.5">
        <div
          ref={trackRef}
          className="flex w-max will-change-transform"
          style={{ transform: "translate3d(0,0,0)" }}
        >
          {row(false)}
          {row(true)}
        </div>
      </div>
      {/* Screen-reader friendly static list */}
      <ul className="sr-only">
        {site.marquee.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
    </section>
  );
}
