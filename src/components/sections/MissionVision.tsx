"use client";

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Eye, RotateCw, Target } from "lucide-react";
import { site } from "@/content/site";
import { FlipCard } from "@/components/ui/FlipCard";
import { OrganicDivider } from "@/components/ui/OrganicDivider";
import { EASE, VIEWPORT_ONCE } from "@/lib/animations";

const mv = site.missionVision;

function CardFace({
  children,
  label,
  email,
  className,
}: {
  children: ReactNode;
  label: string;
  email: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-[1.75rem] bg-sage p-5 text-deep shadow-[0_30px_60px_-30px_rgba(31,58,20,0.55)] ring-1 ring-deep/15 xs:p-7 sm:p-9 lg:p-10 ${className ?? ""}`}
    >
      {/* Subtle paper-grain overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #1F3A14 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
        aria-hidden="true"
      />
      <div className="relative flex items-center gap-3 text-cream">
        <span className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.24em] sm:text-xs">
          {label}
        </span>
        <span className="h-px flex-1 bg-deep/70" aria-hidden="true" />
      </div>

      <div className="relative flex flex-1 flex-col justify-center py-4">{children}</div>

      <div className="relative flex items-center gap-3">
        <span className="h-px max-w-[46%] flex-1 bg-deep/70" aria-hidden="true" />
        <span className="font-sans text-[0.78rem] font-medium text-cream sm:text-sm lg:text-base">
          {email}
        </span>
      </div>
    </div>
  );
}

export function MissionVision() {
  const [missionFlipped, setMissionFlipped] = useState(false);
  const [visionFlipped, setVisionFlipped] = useState(false);

  const missionFront = (
    <CardFace label={mv.label} email={mv.email} className="relative cursor-pointer">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-deep/10 text-deep sm:h-14 sm:w-14">
        <Target className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      </div>
      <h3 className="font-display text-[clamp(2.8rem,6vw,4.4rem)] font-medium uppercase leading-none tracking-wide text-cream">
        {mv.mission.title}
      </h3>
      <span className="mt-5 mb-5 block h-px w-full bg-deep/70" aria-hidden="true" />
      <p className="inline-flex items-center gap-2 text-sm font-medium text-deep/80">
        <RotateCw className="h-4 w-4" aria-hidden="true" />
        Tap or click to read our mission
      </p>
    </CardFace>
  );

  const missionBack = (
    <CardFace label={mv.label} email={mv.email}>
      <h3 className="font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-medium uppercase leading-none tracking-wide text-cream">
        {mv.mission.title}
      </h3>
      <span className="mt-3 mb-4 block h-px w-full bg-deep/70" aria-hidden="true" />
      <ul className="list-disc space-y-2.5 pl-5 text-[0.92rem] leading-[1.55] marker:text-deep sm:text-base lg:text-[1.05rem]">
        {mv.mission.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </CardFace>
  );

  const visionFront = (
    <CardFace label={mv.label} email={mv.email} className="relative cursor-pointer">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-deep/10 text-deep sm:h-14 sm:w-14">
        <Eye className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      </div>
      <h3 className="font-display text-[clamp(2.8rem,6vw,4.4rem)] font-medium uppercase leading-none tracking-wide text-cream">
        {mv.vision.title}
      </h3>
      <span className="mt-5 mb-5 block h-px w-full bg-deep/70" aria-hidden="true" />
      <p className="inline-flex items-center gap-2 text-sm font-medium text-deep/80">
        <RotateCw className="h-4 w-4" aria-hidden="true" />
        Tap or click to read our vision
      </p>
    </CardFace>
  );

  const visionBack = (
    <CardFace label={mv.label} email={mv.email}>
      <h3 className="font-display text-[clamp(1.9rem,3.6vw,2.6rem)] font-medium uppercase leading-none tracking-wide text-cream">
        {mv.vision.title}
      </h3>
      <span className="mt-3 mb-4 block h-px w-full bg-deep/70" aria-hidden="true" />
      <p className="text-[1.05rem] leading-[1.6] sm:text-[1.15rem] lg:text-[1.3rem] lg:leading-[1.6]">
        {mv.vision.text}
      </p>
    </CardFace>
  );

  return (
    <section id="mission" className="relative scroll-mt-24 overflow-hidden bg-paper text-ink">
      <div className="container-x relative pt-16 pb-20 sm:pt-20 sm:pb-24">
        <div className="mb-10 flex flex-col items-center text-center sm:mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest"
          >
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Our guiding light
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="fluid-h2 font-medium"
          >
            Mission &amp; Vision
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 max-w-xl text-base text-ink/70"
          >
            Hover or tap a card to turn it over and read the full statement.
          </motion.p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <FlipCard
              flipped={missionFlipped}
              onToggle={() => setMissionFlipped((v) => !v)}
              front={missionFront}
              back={missionBack}
              showBackLabel="Show mission text"
              showFrontLabel="Show mission heading"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.12 }}
          >
            <FlipCard
              flipped={visionFlipped}
              onToggle={() => setVisionFlipped((v) => !v)}
              front={visionFront}
              back={visionBack}
              showBackLabel="Show vision text"
              showFrontLabel="Show vision heading"
            />
          </motion.div>
        </div>
      </div>

      <OrganicDivider fill="var(--color-forest)" />
    </section>
  );
}
