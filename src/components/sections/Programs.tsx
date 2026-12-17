"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, CalendarDays, ImageIcon } from "lucide-react";
import { site } from "@/content/site";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { EASE, VIEWPORT_ONCE } from "@/lib/animations";
import { useFinePointer } from "@/lib/hooks";

export function Programs() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxDrag, setMaxDrag] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [progress, setProgress] = useState(0);
  const x = useMotionValue(0);
  const fine = useFinePointer();
  const reduced = useReducedMotion();

  const measure = useCallback(() => {
    const vp = viewportRef.current;
    const tr = trackRef.current;
    if (!vp || !tr) return;
    const max = Math.max(0, tr.scrollWidth - vp.clientWidth);
    setMaxDrag(max);
    const cur = x.get();
    const clamped = Math.max(-max, Math.min(0, cur));
    if (clamped !== cur) x.set(clamped);
  }, [x]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useMotionValueEvent(x, "change", (v) => {
    const clamped = Math.max(-maxDrag, Math.min(0, v));
    setAtStart(clamped > -2);
    setAtEnd(maxDrag === 0 || clamped < -maxDrag + 2);
    setProgress(maxDrag === 0 ? 1 : Math.min(1, Math.max(0, -clamped / maxDrag)));
  });

  useEffect(() => {
    setAtEnd(maxDrag === 0);
    setProgress(maxDrag === 0 ? 1 : Math.min(1, Math.max(0, -x.get() / maxDrag)));
  }, [maxDrag, x]);

  const step = useCallback(
    (dir: 1 | -1) => {
      const tr = trackRef.current;
      const first = tr?.firstElementChild as HTMLElement | null;
      const card = first ? first.offsetWidth + 24 : 340;
      const target = Math.max(-maxDrag, Math.min(0, x.get() - dir * card));
      animate(x, target, reduced ? { duration: 0 } : { type: "spring", stiffness: 210, damping: 32 });
    },
    [maxDrag, reduced, x]
  );

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      animate(x, 0, { duration: reduced ? 0 : 0.35, ease: EASE });
    } else if (e.key === "End") {
      e.preventDefault();
      animate(x, -maxDrag, { duration: reduced ? 0 : 0.35, ease: EASE });
    }
  };

  return (
    <section id="programmes" className="relative scroll-mt-24 overflow-hidden bg-paper pt-10 pb-20 text-ink sm:pt-14 sm:pb-24">
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-6 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, ease: EASE }}
              className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest"
            >
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              What&apos;s happening
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
              className="fluid-h2 font-medium"
            >
              {site.programmes.heading}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-4 text-base text-ink/70"
            >
              <PlaceholderText text={site.programmes.intro} />
            </motion.p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              aria-label="Previous programmes"
              className="grid h-11 w-11 place-items-center rounded-full border border-forest/25 text-forest transition hover:bg-forest hover:text-cream disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              aria-label="Next programmes"
              className="grid h-11 w-11 place-items-center rounded-full border border-forest/25 text-forest transition hover:bg-forest hover:text-cream disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Rail */}
      <div
        ref={viewportRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Programmes and updates"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="container-x overflow-hidden focus-visible:outline-offset-[-4px]"
      >
        <motion.div
          ref={trackRef}
          drag="x"
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.06}
          dragMomentum={false}
          style={{ x, touchAction: "pan-y" }}
          whileDrag={{ cursor: "grabbing" }}
          className={`flex w-max gap-6 pb-2 ${maxDrag > 0 ? "cursor-grab" : ""}`}
        >
          {site.programmes.cards.map((card, i) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
              whileHover={fine && !reduced ? { y: -8, rotate: i % 2 === 0 ? -1.2 : 1.2 } : undefined}
              className="w-[78vw] max-w-[330px] shrink-0 select-none overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white shadow-[0_24px_60px_-40px_rgba(22,33,15,0.55)] sm:w-[330px]"
            >
              {/* Image slot */}
              <div className="relative flex aspect-[4/3] flex-col items-center justify-center gap-2 border-b border-dashed border-forest/20 bg-gradient-to-br from-sage/35 via-paper to-gold/15 text-forest/80">
                <ImageIcon className="h-9 w-9 opacity-70" aria-hidden="true" />
                <span className="text-xs font-medium uppercase tracking-[0.18em]">
                  <PlaceholderText text="[PLACEHOLDER: photo]" />
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-purple-deep ring-1 ring-purple/20">
                  <PlaceholderText text={card.tag} />
                </span>
              </div>

              <div className="flex flex-col gap-2.5 p-5">
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/60">
                  <CalendarDays className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <PlaceholderText text={card.date} />
                </p>
                <h3 className="font-display text-xl leading-snug text-ink sm:text-[1.35rem]">
                  <PlaceholderText text={card.title} />
                </h3>
                <p className="text-sm leading-relaxed text-ink/70">
                  <PlaceholderText text={card.summary} />
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Progress indicator */}
      <div className="container-x mt-6 flex items-center gap-4">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
          <div
            className="h-full origin-left rounded-full bg-forest transition-transform duration-200 ease-[var(--ease-brand)]"
            style={{ transform: `scaleX(${Math.max(0.1, progress)})` }}
          />
        </div>
        <span className="text-xs font-medium tabular-nums text-ink/55">
          {Math.round(progress * 100)}%
        </span>
      </div>
      <p className="sr-only">
        Drag the cards, use the arrow buttons, or focus the carousel and press the Left and Right arrow keys.
      </p>
    </section>
  );
}
