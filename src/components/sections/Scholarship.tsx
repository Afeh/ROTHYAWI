"use client";

import { motion } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { reveal } from "@/lib/animations";
import { emit } from "@/lib/bus";
import { scrollToTarget } from "@/lib/scroll";

export function Scholarship() {
  const enquire = () => {
    emit("rothyawi:prefill-contact", { subject: site.scholarship.subject });
    scrollToTarget("contact");
  };

  return (
    <section id="scholarship" className="relative scroll-mt-24 overflow-hidden bg-green-dark text-white">
      {/* Flat gold accent square, top right */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-24 w-24 bg-gold sm:h-32 sm:w-32"
        aria-hidden="true"
      />

      <div className="container-x section-pad relative">
        <div className="max-w-3xl">
          <motion.p
            {...reveal()}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold"
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            Scholarship spotlight
          </motion.p>

          <motion.h2
            {...reveal(0.05)}
            className="mt-5 font-display text-[clamp(1.9rem,4.2vw,3.4rem)] font-bold leading-[1.15] text-white"
          >
            {site.scholarship.headline}
          </motion.h2>

          {/* Thin gold accent line */}
          <span className="mt-6 block h-0.5 w-20 bg-gold" aria-hidden="true" />

          <motion.p {...reveal(0.12)} className="mt-5 max-w-2xl text-base leading-[1.7] text-white/85 sm:text-lg">
            {site.scholarship.body}
          </motion.p>

          <motion.p {...reveal(0.16)} className="mt-4 text-sm text-white/80">
            <PlaceholderText text={site.scholarship.note} tone="dark" />
          </motion.p>

          <motion.div {...reveal(0.2)} className="mt-7">
            <Button variant="gold" size="lg" onClick={enquire}>
              {site.scholarship.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
