"use client";

import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";
import { site } from "@/content/site";
import { reveal } from "@/lib/animations";

const mv = site.missionVision;

export function MissionVision() {
  return (
    <section id="mission" className="scroll-mt-24 bg-cream text-ink">
      <div className="container-x section-pad">
        <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
          <motion.p
            {...reveal()}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-green"
          >
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
            Our guiding light
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
          </motion.p>
          <motion.h2 {...reveal(0.05)} className="fluid-h2 mt-4 font-display text-green-dark">
            Mission &amp; Vision
          </motion.h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {/* Mission — flat green card, white text, gold top border */}
          <motion.article
            {...reveal()}
            className="flex flex-col border-t-4 border-gold bg-green p-7 text-white sm:p-9"
          >
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-gold text-green-dark" aria-hidden="true">
                <Target className="h-6 w-6" />
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-white sm:text-3xl">
                {mv.mission.title}
              </h3>
            </div>
            <ul className="mt-6 list-disc space-y-4 pl-5 text-base leading-[1.7] text-white marker:text-gold sm:text-[1.05rem]">
              {mv.mission.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </motion.article>

          {/* Vision — flat cream card, green text, gold top border */}
          <motion.article
            {...reveal(0.1)}
            className="flex flex-col border border-ink/10 border-t-4 !border-t-gold bg-cream p-7 text-green-dark sm:p-9"
          >
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-green text-white" aria-hidden="true">
                <Eye className="h-6 w-6" />
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-green-dark sm:text-3xl">
                {mv.vision.title}
              </h3>
            </div>
            <p className="mt-6 text-base leading-[1.7] text-ink sm:text-[1.05rem]">
              {mv.vision.text}
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
