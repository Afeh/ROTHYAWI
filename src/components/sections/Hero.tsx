"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Users } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PhotoPlaceholder } from "@/components/ui/Placeholder";
import { emit } from "@/lib/bus";
import { scrollToTarget } from "@/lib/scroll";
import { EASE } from "@/lib/animations";

export function Hero() {
  const go = (tab: "donate" | "volunteer") => {
    emit("rothyawi:tab", { id: tab });
    scrollToTarget("get-involved");
  };

  return (
    <section id="hero" aria-label="Welcome" className="bg-cream">
      <div className="container-x grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-green-dark sm:text-sm">
            <span className="h-0.5 w-8 shrink-0 bg-gold" aria-hidden="true" />
            {site.hero.label}
          </p>

          <h1 className="fluid-h1 mt-5 font-display font-bold text-green-dark">
            {site.hero.headline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-[1.7] text-ink/80 sm:text-lg">
            {site.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <Button href="#get-involved" variant="gold" size="lg" onClick={(e) => { e.preventDefault(); go("donate"); }}>
              <Heart className="h-4 w-4" aria-hidden="true" />
              {site.hero.primaryCta}
            </Button>
            <Button href="#get-involved" variant="green" size="lg" onClick={(e) => { e.preventDefault(); go("volunteer"); }}>
              <Users className="h-4 w-4" aria-hidden="true" />
              {site.hero.secondaryCta}
            </Button>
          </div>
        </motion.div>

        {/* Photo with offset block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <div
            className="absolute inset-0 translate-x-4 translate-y-4 bg-gold sm:translate-x-5 sm:translate-y-5"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-white p-2 shadow-[0_0_30px_rgba(0,0,0,0.08)] sm:p-3">
            {site.hero.photo ? (
              <div className="relative h-full w-full overflow-hidden">
                <Image
                  src={site.hero.photo}
                  alt={site.hero.photoAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 560px"
                  className="animate-slow-zoom object-cover"
                />
              </div>
            ) : (
              <PhotoPlaceholder label={site.hero.photoAlt} />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
