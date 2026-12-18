"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { site } from "@/content/site";
import { PhotoPlaceholder, PlaceholderText } from "@/components/ui/Placeholder";
import { reveal } from "@/lib/animations";

export function Team() {
  const { founder, openings } = site.team;

  return (
    <section id="team" className="scroll-mt-24 bg-white text-ink">
      <div className="container-x section-pad">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <motion.p
            {...reveal()}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-green"
          >
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
            {site.team.label}
          </motion.p>
          <motion.h2 {...reveal(0.05)} className="fluid-h2 mt-4 font-display text-green-dark">
            {site.team.heading}
          </motion.h2>
          <motion.p {...reveal(0.1)} className="mt-4 text-base leading-[1.7] text-ink/75">
            {site.team.intro}
          </motion.p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Founder */}
          <motion.article
            {...reveal()}
            className="flex flex-col border border-ink/10 bg-white shadow-[0_0_30px_rgba(0,0,0,0.05)]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              {founder.photo && !founder.photo.startsWith("[PLACEHOLDER") ? (
                <Image
                  src={founder.photo}
                  alt={`Portrait of ${founder.name}`}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                  className="object-cover"
                />
              ) : (
                <PhotoPlaceholder label="[PLACEHOLDER: portrait of Stella Odebode]" />
              )}
            </div>
            <div className="border-t-4 border-gold p-5 sm:p-6">
              <h3 className="font-display text-xl font-bold text-green-dark sm:text-2xl">{founder.name}</h3>
              <p className="mt-1 text-sm font-semibold text-muted">{founder.role}</p>
            </div>
          </motion.article>

          {/* Leadership slots — real names, roles and photos pending */}
          {openings.map((slot, i) => (
            <motion.article
              key={slot.id}
              {...reveal(0.08 + i * 0.08)}
              className="flex flex-col border border-dashed border-muted/50 bg-white"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <PhotoPlaceholder label={site.team.photoSlot} />
              </div>
              <div className="border-t border-dashed border-muted/50 p-5 sm:p-6">
                <p className="text-[0.95rem] leading-relaxed text-muted">
                  <PlaceholderText text={slot.placeholder} />
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
