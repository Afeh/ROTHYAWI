"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { EASE, VIEWPORT_ONCE } from "@/lib/animations";
import { emit } from "@/lib/bus";
import { scrollToTarget } from "@/lib/scroll";
import { useFinePointer, useMounted } from "@/lib/hooks";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  rotate: number;
}

export function Scholarship() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const mounted = useMounted();
  const reduced = mounted && !!reducedMotion;
  const fine = useFinePointer();
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const idRef = useRef(0);
  const lastRef = useRef(0);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!fine || reduced || e.pointerType !== "mouse" || !sectionRef.current) return;
    const now = performance.now();
    if (now - lastRef.current < 60) return;
    lastRef.current = now;
    const rect = sectionRef.current.getBoundingClientRect();
    const id = ++idRef.current;
    const sparkle: Sparkle = {
      id,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top + sectionRef.current.scrollTop,
      size: 8 + Math.random() * 10,
      rotate: Math.random() * 90,
    };
    setSparkles((prev) => [...prev.slice(-16), sparkle]);
    window.setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== id));
    }, 750);
  };

  const enquire = () => {
    emit("rothyawi:prefill-contact", { subject: site.scholarship.subject });
    scrollToTarget("contact");
  };

  return (
    <section
      id="scholarship"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      className="relative scroll-mt-24 overflow-hidden bg-purple py-20 text-cream sm:py-28"
    >
      {/* Decorative gradient blobs and pattern */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-forest/40 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent 0 22px, #F0FFD6 22px 23px), repeating-linear-gradient(-45deg, transparent 0 22px, #F0FFD6 22px 23px)",
          }}
        />
      </div>

      {/* Sparkle trail following the cursor (desktop) */}
      {fine && !reduced && (
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
          <AnimatePresence>
            {sparkles.map((s) => (
              <motion.span
                key={s.id}
                className="absolute text-gold"
                style={{ left: s.x, top: s.y, width: s.size, height: s.size }}
                initial={{ opacity: 0.95, scale: 1, x: "-50%", y: "-50%", rotate: s.rotate }}
                animate={{ opacity: 0, scale: 0.2, y: "-130%" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <SparkleStar />
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      )}

      <div className="container-x relative z-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6, ease: EASE }}
              className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold"
            >
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Scholarship spotlight
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
              className="font-display text-[clamp(1.9rem,4.6vw,3.6rem)] font-medium leading-[1.12]"
            >
              <span aria-hidden="true" className="text-gold">
                “
              </span>
              {site.scholarship.headline}
              <span aria-hidden="true" className="text-gold">
                ”
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg"
            >
              {site.scholarship.body}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-4 text-sm text-cream/75"
            >
              <PlaceholderText text={site.scholarship.note} tone="dark" />
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: EASE, delay: 0.25 }}
              className="mt-8"
            >
              <MagneticButton>
                <Button size="lg" onClick={enquire} className="overflow-hidden">
                  <span className="relative z-10 inline-flex items-center gap-2">
                    {site.scholarship.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full" aria-hidden="true">
                    <span className="animate-shimmer absolute inset-y-0 left-0 w-1/3 bg-white/45" />
                  </span>
                </Button>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Animated graduation-cap illustration */}
          <div className="relative hidden justify-center lg:flex">
            <motion.div
              animate={reduced ? undefined : { y: [0, -14, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative grid h-72 w-72 place-items-center rounded-full border border-gold/30 bg-cream/5 backdrop-blur-sm xl:h-80 xl:w-80"
            >
              <div className="absolute inset-4 rounded-full border border-dashed border-cream/20" aria-hidden="true" />
              <motion.svg
                viewBox="0 0 160 140"
                className="h-44 w-44 text-gold xl:h-52 xl:w-52"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18 } } }}
                aria-hidden="true"
              >
                <motion.path
                  d="M20 56 80 28l60 28-60 28-60-28Z"
                  fill="rgba(232,185,35,0.18)"
                  variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 1.1, ease: EASE } } }}
                />
                <motion.path
                  d="M46 68v26c0 10 15 18 34 18s34-8 34-18V68"
                  variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 0.9, ease: EASE } } }}
                />
                <motion.path
                  d="M138 58v34"
                  variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 0.5, ease: EASE } } }}
                />
                <motion.circle
                  cx="138"
                  cy="98"
                  r="5"
                  fill="#E8B923"
                  variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.4, ease: EASE } } }}
                />
                {/* Book lines */}
                <motion.path
                  d="M58 58c14-4 28-2 40 6 12-8 26-10 40-6"
                  stroke="rgba(240,255,214,0.55)"
                  strokeWidth="2"
                  variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 0.8, ease: EASE } } }}
                />
              </motion.svg>

              {/* Orbiting sparkles */}
              {!reduced &&
                [0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="absolute text-gold"
                    style={{ width: 18, height: 18 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 18 + i * 6, repeat: Infinity, ease: "linear" }}
                  >
                    <span
                      className="absolute block h-2 w-2 rounded-full bg-gold"
                      style={{
                        transform: `translate(${Math.round(Math.cos((i / 3) * Math.PI * 2) * 140)}px, ${Math.round(Math.sin((i / 3) * Math.PI * 2) * 140)}px)`,
                      }}
                    />
                  </motion.span>
                ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SparkleStar() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5C16.9 12.7 12.7 16.9 12 22.5 11.3 16.9 7.1 12.7 1.5 12 7.1 11.3 11.3 7.1 12 1.5Z" />
    </svg>
  );
}
