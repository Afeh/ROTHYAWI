"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Heart } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PhotoPlaceholder } from "@/components/ui/Placeholder";
import { emit } from "@/lib/bus";
import { scrollToTarget } from "@/lib/scroll";
import { reveal } from "@/lib/animations";

export function About() {
  const donate = () => {
    emit("rothyawi:tab", { id: "donate" });
    scrollToTarget("get-involved");
  };

  return (
    <section id="about" className="scroll-mt-24 bg-white text-ink">
      <div className="container-x section-pad grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Offset photo collage */}
        <motion.div {...reveal()} className="relative mx-auto w-full max-w-md pb-12 pr-6 lg:max-w-none">
          {/* White corner notch behind the main photo */}
          <div className="absolute -left-3 -top-3 h-20 w-20 border border-ink/10 bg-white" aria-hidden="true" />
          <div className="relative aspect-[4/5] w-[86%] overflow-hidden bg-white p-2 shadow-[0_0_30px_rgba(0,0,0,0.08)]">
            {site.about.photos?.[0] ? (
              <Image
                src={site.about.photos[0]}
                alt={site.about.photoAlts[0]}
                fill
                sizes="(max-width: 1024px) 80vw, 420px"
                className="object-cover"
              />
            ) : (
              <PhotoPlaceholder label="[PLACEHOLDER: photo]" />
            )}
          </div>
          <div className="absolute bottom-0 right-0 aspect-[4/3] w-[56%] overflow-hidden border-4 border-white bg-white shadow-[0_0_30px_rgba(0,0,0,0.12)]">
            {site.about.photos?.[1] ? (
              <Image
                src={site.about.photos[1]}
                alt={site.about.photoAlts[1]}
                fill
                sizes="(max-width: 1024px) 50vw, 260px"
                className="object-cover"
              />
            ) : (
              <PhotoPlaceholder label="[PLACEHOLDER: photo]" iconClassName="h-6 w-6" />
            )}
          </div>
        </motion.div>

        {/* Copy */}
        <div>
          <motion.p
            {...reveal()}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-green"
          >
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
            {site.about.label}
          </motion.p>

          <motion.h2 {...reveal(0.05)} className="fluid-h2 mt-4 font-display text-green-dark">
            {site.about.heading}
          </motion.h2>

          <div className="mt-5 space-y-4 text-base leading-[1.7] text-ink/80">
            {site.about.paragraphs.map((p, i) => (
              <motion.p key={i} {...reveal(0.08 + i * 0.05)}>
                {p}
              </motion.p>
            ))}
          </div>

          <motion.ul {...reveal(0.2)} className="mt-6 space-y-2.5">
            {site.about.checklist.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[0.98rem] font-semibold text-ink">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center bg-green text-white" aria-hidden="true">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div
            {...reveal(0.25)}
            className="mt-8 flex flex-col items-start gap-4 bg-gold p-6 text-green-dark sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="font-display text-xl font-bold leading-snug">
              {site.tagline}
            </p>
            <Button
              variant="green"
              onClick={donate}
              className="shrink-0 !bg-green-dark hover:!bg-green"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              {site.about.cta}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
