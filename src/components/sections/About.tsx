"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { site } from "@/content/site";
import { EASE, VIEWPORT_ONCE } from "@/lib/animations";
import { useMounted } from "@/lib/hooks";

export function About() {
  return (
    <section id="about" className="relative z-10 scroll-mt-24 overflow-hidden bg-paper pt-40 text-ink sm:pt-44">
      {/* Soft sage wash behind the section */}
      <div
        className="pointer-events-none absolute -left-40 top-24 h-[26rem] w-[26rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #82A672, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="container-x relative grid gap-12 pb-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        {/* Sticky left column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest"
          >
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            About us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="fluid-h2 font-medium text-ink"
          >
            {site.about.heading}
          </motion.h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-ink/70">
            A non-governmental organisation in Nigeria, convened by {site.convener}.
          </p>

          {/* Hand-and-leaf illustration that draws itself on view */}
          <HandLeafArt />
        </div>

        {/* Scrolling paragraphs with word-by-word highlight */}
        <div className="flex flex-col gap-8 lg:pt-10">
          {site.about.paragraphs.map((p, i) => (
            <ScrubParagraph key={i} text={p} first={i === 0} />
          ))}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE }}
            className="mt-2 rounded-2xl border border-forest/15 bg-white/60 p-6 shadow-[0_18px_50px_-36px_rgba(22,33,15,0.5)] sm:p-7"
          >
            <p className="font-display text-xl italic leading-snug text-forest sm:text-2xl">
              “{site.tagline}”
            </p>
            <p className="mt-2 text-sm font-medium uppercase tracking-[0.18em] text-ink/60">
              {site.name} · {site.convener}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ScrubParagraph({ text, first }: { text: string; first?: boolean }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });

  const words = text.split(" ");
  const total = words.length;

  return (
    <p
      ref={ref}
      className={
        first
          ? "text-[1.15rem] leading-relaxed text-ink sm:text-[1.3rem] sm:leading-[1.75]"
          : "text-[1.05rem] leading-relaxed text-ink sm:text-[1.15rem] sm:leading-[1.8]"
      }
    >
      {words.map((word, i) => (
        <ScrubWord
          key={`${word}-${i}`}
          progress={scrollYProgress}
          start={i / total}
          end={Math.min(1, (i + 2) / total)}
          reduced={!!reduced}
        >
          {word}
        </ScrubWord>
      ))}
    </p>
  );
}

function ScrubWord({
  children,
  progress,
  start,
  end,
  reduced,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  start: number;
  end: number;
  reduced: boolean;
}) {
  const opacity = useTransform(progress, [start, end], [0.25, 1]);
  const mounted = useMounted();
  // First render matches the server; after mount, reduced-motion visitors see
  // static full-opacity text instead of the scroll-scrubbed effect.
  return (
    <motion.span style={mounted && reduced ? { opacity: 1 } : { opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

function HandLeafArt() {
  // Same initial state on server and client; the draw-in is a simple path
  // reveal, so it is kept for everyone (no transform motion).
  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.4 },
    transition: { pathLength: { duration: 1.6, ease: EASE, delay }, opacity: { duration: 0.3, delay } },
  });

  return (
    <motion.svg
      viewBox="0 0 360 210"
      className="mt-8 hidden h-auto w-full max-w-[330px] text-forest lg:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Open hand */}
      <motion.path
        d="M40 178 C70 168 92 156 112 138 C124 127 120 112 108 116 C96 120 86 136 74 150"
        {...draw(0.1)}
      />
      <motion.path
        d="M112 138 C128 124 150 128 168 124 C190 119 214 114 236 110 C250 107 256 122 242 130 C224 140 200 146 180 152 C164 157 150 160 138 168 C122 178 104 184 86 184"
        {...draw(0.35)}
      />
      <motion.path
        d="M106 122 C104 110 108 98 118 92"
        stroke="#E8B923"
        strokeWidth="3"
        {...draw(0.7)}
      />
      {/* Sprout stem + leaves */}
      <motion.path
        d="M168 124 C170 96 164 72 176 46"
        {...draw(0.55)}
      />
      <motion.path
        d="M176 48 C156 50 136 40 128 20 C150 16 170 26 176 48 Z"
        fill="#82A672"
        fillOpacity="0.35"
        {...draw(0.85)}
      />
      <motion.path
        d="M176 48 C196 46 214 34 222 14 C200 12 182 24 176 48 Z"
        fill="#1E5E2E"
        fillOpacity="0.16"
        {...draw(1.0)}
      />
      <motion.path
        d="M174 80 C188 74 204 76 216 86 C200 94 184 92 174 80 Z"
        fill="#E8B923"
        fillOpacity="0.35"
        stroke="#E8B923"
        {...draw(1.15)}
      />
      {/* Sparkle */}
      <motion.path
        d="M300 42 l0 18 M291 51 l18 0"
        stroke="#E8B923"
        strokeWidth="3"
        {...draw(1.3)}
      />
      <motion.path
        d="M268 158 l0 12 M262 164 l12 0"
        stroke="#E8B923"
        strokeWidth="2.4"
        {...draw(1.45)}
      />
    </motion.svg>
  );
}
