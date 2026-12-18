"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import { Counter } from "@/components/ui/Counter";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { reveal } from "@/lib/animations";

/**
 * Why us / numbers band. The whole section is hidden until real figures are supplied
 * — flip `impact.showImpact` in src/content/site.ts.
 */
export function Impact() {
  if (!site.impact.showImpact) return null;

  return (
    <section id="impact" aria-labelledby="impact-heading" className="scroll-mt-24 bg-green text-white">
      <div className="container-x section-pad">
        <div className="mb-10 max-w-2xl">
          <motion.p
            {...reveal()}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white"
          >
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
            By the numbers
          </motion.p>
          <motion.h2 {...reveal(0.05)} id="impact-heading" className="fluid-h2 mt-4 font-display text-white">
            {site.impact.heading}
          </motion.h2>
          <p className="mt-4 text-white/85">
            <PlaceholderText text={site.impact.note} tone="dark" />
          </p>
        </div>

        <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
          {site.impact.counters.map((counter, i) => (
            <motion.div key={counter.id} {...reveal((i % 2) * 0.08)}>
              <Counter
                value={counter.value}
                placeholder={counter.placeholder}
                label={counter.label}
                tone={i % 2 === 0 ? "gold" : "green"}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
