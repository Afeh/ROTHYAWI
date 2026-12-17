"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Heart, Play, Sparkles } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useFinePointer, useMounted } from "@/lib/hooks";
import { emit } from "@/lib/bus";
import { scrollToTarget } from "@/lib/scroll";
import { EASE } from "@/lib/animations";

const PARTICLES = [
  { left: "6%", top: "18%", size: 22, delay: 0, dur: 9, kind: "leaf", depth: 14 },
  { left: "14%", top: "72%", size: 14, delay: 1.2, dur: 7, kind: "spark", depth: 24 },
  { left: "38%", top: "12%", size: 12, delay: 0.6, dur: 8, kind: "spark", depth: 18 },
  { left: "46%", top: "82%", size: 20, delay: 2.1, dur: 11, kind: "leaf", depth: 10 },
  { left: "58%", top: "24%", size: 10, delay: 1.7, dur: 6.5, kind: "spark", depth: 28 },
  { left: "72%", top: "80%", size: 18, delay: 0.3, dur: 10, kind: "leaf", depth: 16 },
  { left: "88%", top: "16%", size: 16, delay: 2.6, dur: 8.5, kind: "spark", depth: 22 },
  { left: "93%", top: "62%", size: 24, delay: 1.0, dur: 12, kind: "leaf", depth: 12 },
  { left: "27%", top: "40%", size: 8, delay: 2.9, dur: 7.5, kind: "spark", depth: 30 },
  { left: "64%", top: "44%", size: 9, delay: 0.9, dur: 9.5, kind: "spark", depth: 20 },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const mounted = useMounted();
  // `reduced` only turns on after mount so server and client markup match.
  const reduced = mounted && !!reducedMotion;
  const fine = useFinePointer();
  const tiltEnabled = fine && !reduced;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const logoY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  // Mouse parallax tilt for the logo (±8°).
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 16 });
  const sry = useSpring(ry, { stiffness: 120, damping: 16 });

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!tiltEnabled || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(nx * 16); // ±8°
    rx.set(-ny * 16);
  };
  const onPointerLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-label="Welcome"
      className="sticky top-0 z-0 flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-br from-forest to-deep text-cream"
    >
      {/* Faint rotating gold sunburst echoing the logo rays */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -right-[22%] top-1/2 h-[90vmin] w-[90vmin] -translate-y-1/2 rounded-full opacity-60 sm:-right-[10%]"
          style={{ background: "radial-gradient(circle, rgba(184,150,62,0.12) 0%, rgba(184,150,62,0.04) 40%, transparent 68%)" }}
        />
        <svg
          viewBox="0 0 800 800"
          className={`absolute -right-[28%] top-1/2 h-[105vmin] w-[105vmin] -translate-y-1/2 opacity-[0.12] sm:-right-[14%] ${reduced ? "" : "animate-spin-slow"}`}
        >
          {Array.from({ length: 28 }).map((_, i) => {
            const a = (i / 28) * Math.PI * 2;
            const r1 = 150;
            const r2 = i % 2 === 0 ? 390 : 320;
            return (
              <line
                key={i}
                x1={Math.round((400 + Math.cos(a) * r1) * 10) / 10}
                y1={Math.round((400 + Math.sin(a) * r1) * 10) / 10}
                x2={Math.round((400 + Math.cos(a) * r2) * 10) / 10}
                y2={Math.round((400 + Math.sin(a) * r2) * 10) / 10}
                stroke="#B8963E"
                strokeWidth={i % 2 === 0 ? 4 : 2}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        {/* Subtle adire-inspired dot texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #FFFFFF 1px, transparent 0), repeating-linear-gradient(45deg, transparent 0 22px, rgba(255,255,255,0.6) 22px 23px)",
            backgroundSize: "26px 26px, 100% 100%",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-deep/70 to-transparent" />
      </div>

      {/* Floating leaves and sparkles at different depths */}
      {!reduced &&
        PARTICLES.map((p, i) => (
          <motion.div
            key={i}
            className={`pointer-events-none absolute hidden sm:block ${p.kind === "leaf" ? "text-sage/60" : "text-gold-soft/60"}`}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            aria-hidden="true"
            animate={{
              y: [0, -p.depth, 0, p.depth * 0.6, 0],
              x: [0, p.depth * 0.5, 0, -p.depth * 0.4, 0],
              rotate: [0, 18, -10, 12, 0],
              opacity: [0.2, 0.55, 0.28, 0.45, 0.2],
            }}
            transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          >
            {p.kind === "leaf" ? <LeafIcon /> : <Sparkles className="h-full w-full" />}
          </motion.div>
        ))}

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="container-x relative z-10 grid w-full items-center gap-8 pt-24 pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6 lg:pt-28 lg:pb-20"
      >
        {/* Text column */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
            className="mx-auto mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-[0.66rem] font-medium uppercase tracking-[0.16em] text-cream/90 backdrop-blur-sm sm:text-xs lg:mx-0"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span className="text-balance">{site.hero.eyebrow}</span>
          </motion.p>

          <h1 className="fluid-h1 font-display font-medium tracking-[-0.01em]">
            {site.hero.words.map((word, i) => (
              <span key={word} className="relative block overflow-hidden pb-1">
                <motion.span
                  className="inline-block will-change-transform"
                  initial={{ y: reduced ? 0 : "108%", opacity: reduced ? 0 : 1 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.14 }}
                >
                  {i === 2 ? (
                    <span className="relative inline-block italic">
                      <span className="text-gradient-gold">{word}</span>
                      {/* Gold brush stroke under "Transform." */}
                      <svg
                        viewBox="0 0 320 22"
                        preserveAspectRatio="none"
                        className="absolute -bottom-2 left-0 h-3 w-full sm:-bottom-3 sm:h-4"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M4 14 C 60 4, 120 20, 180 10 S 280 6, 316 12"
                          fill="none"
                          stroke="#B8963E"
                          strokeWidth="6"
                          strokeLinecap="round"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 1.1, ease: EASE, delay: 1.15 }}
                        />
                      </svg>
                    </span>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.85 }}
            className="mx-auto mt-6 max-w-xl text-[0.98rem] leading-relaxed text-cream/80 sm:text-lg lg:mx-0"
          >
            {site.hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 1.0 }}
            className="mt-8 flex flex-col items-center gap-3 xs:flex-row xs:flex-wrap xs:justify-center lg:justify-start"
          >
            <MagneticButton>
              <Button
                href="#get-involved"
                variant="light"
                size="lg"
                onClick={(e) => {
                  e.preventDefault();
                  emit("rothyawi:tab", { id: "donate" });
                  scrollToTarget("get-involved");
                }}
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                {site.hero.primaryCta}
              </Button>
            </MagneticButton>
            <Button
              href="#videos"
              variant="outline-light"
              size="lg"
              onClick={(e) => {
                e.preventDefault();
                emit("rothyawi:video", { id: "video-a" });
              }}
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-cream/15">
                <Play className="h-3.5 w-3.5 translate-x-[1px] fill-cream" aria-hidden="true" />
              </span>
              {site.hero.secondaryCta}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.25 }}
            className="mt-5"
          >
            <a
              href="#get-involved"
              onClick={(e) => {
                e.preventDefault();
                emit("rothyawi:tab", { id: "volunteer" });
                scrollToTarget("get-involved");
              }}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-cream/85 underline decoration-gold/60 decoration-2 underline-offset-4 transition hover:text-gold"
            >
              {site.hero.tertiaryCta}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </motion.div>
        </div>

        {/* Logo column */}
        <motion.div
          style={reduced ? undefined : { y: logoY }}
          className="order-1 flex items-center justify-center lg:order-2"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
            className="relative"
          >
            {/* Decorative rings */}
            <div
              className="pointer-events-none absolute inset-0 -m-6 rounded-full border border-dashed border-gold/35 sm:-m-10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 -m-3 rounded-full border border-cream/15 sm:-m-5"
              aria-hidden="true"
            />
            <motion.div
              style={tiltEnabled ? { rotateX: srx, rotateY: sry, transformPerspective: 900 } : undefined}
              className={reduced ? "" : "animate-float"}
            >
              <div className="rounded-[2rem] bg-white p-4 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.5)] ring-1 ring-gold/30 sm:p-5">
                <Image
                  src={site.logoWebp}
                  alt={site.logoAlt}
                  width={420}
                  height={506}
                  priority
                  sizes="(max-width: 1024px) 62vw, 380px"
                  className="h-auto w-[min(52vw,200px)] sm:w-[230px] lg:w-[300px] xl:w-[340px]"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute inset-x-0 bottom-5 z-10 flex justify-center"
      >
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget("about");
          }}
          className="group flex flex-col items-center gap-1.5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-cream/65 transition hover:text-gold"
          aria-label="Scroll to About"
        >
          <span>Scroll</span>
          <motion.span
            animate={reduced ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="grid h-8 w-8 place-items-center rounded-full border border-cream/25 group-hover:border-gold/70"
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor" aria-hidden="true">
      <path d="M20 4C10 4 4 9 4 16c0 1.4.3 2.7.8 3.8C6 15 9.5 11.6 14 10c-3.6 2.2-6.6 5.4-8 10 1.1.5 2.4.8 3.8.8C17 20.8 21 14.5 20 4Z" />
    </svg>
  );
}
