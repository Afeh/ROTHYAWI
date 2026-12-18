"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { emit } from "@/lib/bus";
import { scrollToTarget } from "@/lib/scroll";
import { reveal } from "@/lib/animations";

/** Cream banner with a gold triangle top-left and a green triangle bottom-right. */
export function CornerBanner() {
  const go = (tab: "donate" | "volunteer") => {
    emit("rothyawi:tab", { id: tab });
    scrollToTarget("get-involved");
  };

  return (
    <section aria-label="Join us" className="relative overflow-hidden bg-cream">
      {/* Gold triangle top-left */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 top-0 h-28 w-28 sm:h-40 sm:w-40"
        aria-hidden="true"
      >
        <polygon points="0,0 100,0 0,100" fill="#C9962B" />
      </svg>
      {/* Green triangle bottom-right */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 right-0 h-28 w-28 sm:h-40 sm:w-40"
        aria-hidden="true"
      >
        <polygon points="100,100 0,100 100,0" fill="#1F5A36" />
      </svg>

      <motion.div
        {...reveal()}
        className="container-x relative flex flex-col items-center gap-6 py-16 text-center sm:py-20 lg:flex-row lg:justify-between lg:text-left"
      >
        <h2 className="max-w-2xl font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-snug text-green-dark">
          {site.cornerBanner.text}
        </h2>
        <div className="flex flex-col gap-3 xs:flex-row">
          <Button variant="gold" size="lg" onClick={() => go("donate")}>
            {site.cornerBanner.primaryCta}
          </Button>
          <Button variant="green" size="lg" onClick={() => go("volunteer")}>
            {site.cornerBanner.secondaryCta}
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
