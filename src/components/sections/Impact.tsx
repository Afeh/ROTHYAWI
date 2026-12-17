"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import { Counter } from "@/components/ui/Counter";
import { EASE, VIEWPORT_ONCE } from "@/lib/animations";
import { PlaceholderText } from "@/components/ui/Placeholder";

/**
 * Impact counters. The whole section is hidden until real figures are supplied
 * — flip `impact.showImpact` in src/content/site.ts.
 */
export function Impact() {
  if (!site.impact.showImpact) return null;

  return (
    <section id="impact" aria-labelledby="impact-heading" className="relative scroll-mt-24 bg-paper text-ink">
      <div className="container-x section-pad">
        <div className="mb-12 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest"
          >
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            By the numbers
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </motion.p>
          <h2 id="impact-heading" className="fluid-h2 font-medium">
            {site.impact.heading}
          </h2>
          <p className="mt-4">
            <PlaceholderText text={site.impact.note} />
          </p>
        </div>

        <div className="grid gap-8 rounded-[2rem] border border-forest/10 bg-white/70 px-6 py-10 shadow-[0_30px_70px_-50px_rgba(22,33,15,0.6)] sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          {site.impact.counters.map((counter) => (
            <Counter
              key={counter.id}
              value={counter.value}
              placeholder={counter.placeholder}
              label={counter.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
