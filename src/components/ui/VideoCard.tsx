"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Video } from "lucide-react";
import type { VideoItem } from "@/content/site";
import { site } from "@/content/site";
import { PlaceholderText } from "@/components/ui/Placeholder";

export function VideoCard({
  item,
  index,
  onPlay,
}: {
  item: VideoItem;
  index: number;
  onPlay: () => void;
}) {
  const poster = item.cardPoster || item.poster;

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-[1.75rem] border border-cream/15 bg-deep/60 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)] backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Play video: ${item.title}`}
        className="relative block aspect-video w-full overflow-hidden text-left"
      >
        {poster ? (
          <Image
            src={poster}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-[1.05]"
          />
        ) : (
          <span className="absolute inset-0 block">
            {/* Styled poster placeholder (no real thumbnail supplied yet) */}
            <span
              className="absolute inset-0 block"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, rgba(184,150,62,0.2), transparent 45%), linear-gradient(135deg, #1f5a36 0%, #123422 100%)",
              }}
            />
            <span
              className="absolute inset-0 block opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, transparent 0 16px, rgba(255,255,255,0.3) 16px 17px)",
              }}
            />
            <span className="absolute right-4 top-4 rounded-xl bg-white/90 p-1.5 ring-1 ring-gold/30">
              <Image
                src={site.logoWebp}
                alt=""
                width={110}
                height={132}
                className="h-12 w-auto sm:h-16"
              />
            </span>
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-5 text-sm text-cream/80">
              <Video className="h-4 w-4 text-gold" aria-hidden="true" />
              <PlaceholderText text="[PLACEHOLDER: video thumbnail]" tone="dark" />
            </span>
          </span>
        )}

        {/* Dark wash for play-button contrast */}
        <span className="pointer-events-none absolute inset-0 bg-deep/25 transition-colors duration-500 group-hover:bg-deep/10" aria-hidden="true" />

        {/* Glassmorphic play button with pulse ring */}
        <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="relative grid h-16 w-16 place-items-center rounded-full border border-cream/40 bg-cream/15 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md transition-transform duration-500 ease-[var(--ease-brand)] group-hover:scale-110 sm:h-20 sm:w-20">
            <span className="absolute inset-0 animate-ping rounded-full border border-gold/50 opacity-40 [animation-duration:2.4s]" />
            <Play className="h-6 w-6 translate-x-[2px] fill-cream text-cream sm:h-7 sm:w-7" />
          </span>
        </span>
      </button>

      <div className="flex flex-col gap-1.5 p-5 sm:p-6">
        <h3 className="font-display text-xl text-cream sm:text-2xl">
          <PlaceholderText text={item.title} tone="dark" className="text-[0.9em]" />
        </h3>
        <p className="text-sm text-cream/70">
          <PlaceholderText text={item.caption} tone="dark" />
        </p>
      </div>
    </motion.article>
  );
}
