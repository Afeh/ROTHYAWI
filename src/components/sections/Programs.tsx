"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { site } from "@/content/site";
import { PlaceholderText, PhotoPlaceholder } from "@/components/ui/Placeholder";
import { reveal } from "@/lib/animations";

export function Programs() {
  return (
    <section id="programmes" className="scroll-mt-24 border-t border-ink/10 bg-white text-ink">
      <div className="container-x section-pad">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <motion.p
            {...reveal()}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-green"
          >
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
            What&apos;s happening
          </motion.p>
          <motion.h2 {...reveal(0.05)} className="fluid-h2 mt-4 font-display text-green-dark">
            {site.programmes.heading}
          </motion.h2>
          <motion.p {...reveal(0.1)} className="mt-4 text-base leading-[1.7] text-ink/75">
            <PlaceholderText text={site.programmes.intro} />
          </motion.p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {site.programmes.cards.map((card, i) => (
            <motion.article
              key={card.id}
              {...reveal((i % 4) * 0.08)}
              className="flex flex-col border border-ink/10 bg-white shadow-[0_0_30px_rgba(0,0,0,0.05)]"
            >
              {/* Photo */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {card.image ? (
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 280px"
                    className="object-cover"
                  />
                ) : (
                  <PhotoPlaceholder label="[PLACEHOLDER: photo]" iconClassName="h-7 w-7" />
                )}
                <span className="absolute left-2 top-2 bg-gold px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-green-dark">
                  <PlaceholderText text={card.tag} />
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2.5 p-5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <CalendarDays className="h-3.5 w-3.5 text-green" aria-hidden="true" />
                  <PlaceholderText text={card.date} />
                </p>
                <h3 className="font-display text-xl font-bold leading-snug text-green-dark">
                  <PlaceholderText text={card.title} />
                </h3>
                <p className="flex-1 text-sm leading-[1.7] text-muted">
                  <PlaceholderText text={card.summary} />
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
