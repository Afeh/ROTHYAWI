"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { EASE, VIEWPORT_ONCE } from "@/lib/animations";
import { emit } from "@/lib/bus";
import { scrollToTarget } from "@/lib/scroll";
import { useMounted } from "@/lib/hooks";

export function Scholarship() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const mounted = useMounted();
  const reduced = mounted && !!reducedMotion;

  const enquire = () => {
    emit("rothyawi:prefill-contact", { subject: site.scholarship.subject });
    scrollToTarget("contact");
  };

  return (
    <section
      id="scholarship"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden bg-deep py-20 text-cream sm:py-28"
    >
      {/* Subtle green and gold tint washes, plus a fine pattern */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-forest/40 blur-3xl" />
        <div className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent 0 22px, #FFFFFF 22px 23px), repeating-linear-gradient(-45deg, transparent 0 22px, #FFFFFF 22px 23px)",
          }}
        />
      </div>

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
              className="font-display text-[clamp(1.9rem,4.6vw,3.6rem)] font-medium leading-[1.12] text-white"
            >
              <span aria-hidden="true" className="text-gold">
                “
              </span>
              {site.scholarship.headline}
              <span aria-hidden="true" className="text-gold">
                ”
              </span>
            </motion.h2>

            {/* Thin gold accent line */}
            <span className="mt-6 block h-px w-24 bg-gold" aria-hidden="true" />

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
                <Button variant="light" size="lg" onClick={enquire}>
                  <span className="inline-flex items-center gap-2">
                    {site.scholarship.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Button>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Animated graduation-cap illustration */}
          <div className="relative hidden justify-center lg:flex">
            <motion.div
              animate={reduced ? undefined : { y: [0, -10, 0], rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="relative grid h-72 w-72 place-items-center rounded-full border border-gold/30 bg-white/5 backdrop-blur-sm xl:h-80 xl:w-80"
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
                  fill="rgba(184,150,62,0.16)"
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
                  fill="#B8963E"
                  variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.4, ease: EASE } } }}
                />
                {/* Book lines */}
                <motion.path
                  d="M58 58c14-4 28-2 40 6 12-8 26-10 40-6"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="2"
                  variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 0.8, ease: EASE } } }}
                />
              </motion.svg>

              {/* Two slow orbiting sparkles */}
              {!reduced &&
                [0, 1].map((i) => (
                  <motion.span
                    key={i}
                    className="absolute text-gold"
                    style={{ width: 14, height: 14 }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30 + i * 12, repeat: Infinity, ease: "linear" }}
                  >
                    <span
                      className="absolute block h-1.5 w-1.5 rounded-full bg-gold/80"
                      style={{
                        transform: `translate(${Math.round(Math.cos((i / 2) * Math.PI * 2) * 140)}px, ${Math.round(Math.sin((i / 2) * Math.PI * 2) * 140)}px)`,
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
