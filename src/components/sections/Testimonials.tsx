"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { site } from "@/content/site";
import { reveal } from "@/lib/animations";

/**
 * Plain fade carousel. Hidden until real testimonials are supplied
 * — flip `testimonials.showTestimonials` in src/content/site.ts.
 */
export function Testimonials() {
  const { items, showTestimonials } = site.testimonials;
  const [index, setIndex] = useState(0);

  if (!showTestimonials || items.length === 0) return null;

  const item = items[index % items.length];

  return (
    <section aria-label="Testimonials" className="bg-cream text-ink">
      <div className="container-x section-pad">
        <motion.div {...reveal()} className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-green">
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
            {site.testimonials.label}
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
          </p>
          <h2 className="fluid-h2 mt-4 font-display text-green-dark">{site.testimonials.heading}</h2>

          <div className="relative mt-8 border border-ink/10 bg-white p-7 sm:p-10" aria-live="polite">
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <blockquote className="text-lg leading-[1.7] text-ink sm:text-xl">
                “{item.quote}”
              </blockquote>
              <p className="mt-5 text-sm font-semibold text-green-dark">{item.name}</p>
              <p className="text-sm text-muted">{item.role}</p>
            </motion.div>

            {items.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
                  aria-label="Previous testimonial"
                  className="grid h-10 w-10 place-items-center border border-ink/20 text-ink transition-colors hover:bg-green hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i + 1) % items.length)}
                  aria-label="Next testimonial"
                  className="grid h-10 w-10 place-items-center border border-ink/20 text-ink transition-colors hover:bg-green hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
