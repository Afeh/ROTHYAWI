"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import type { VideoItem } from "@/content/site";
import { PlaceholderText, PhotoPlaceholder } from "@/components/ui/Placeholder";
import { reveal } from "@/lib/animations";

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
      {...reveal(index * 0.08)}
      className="group relative overflow-hidden rounded-[2px] border border-ink/10 bg-white shadow-[0_0_30px_rgba(0,0,0,0.05)]"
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
            className="object-cover transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-[1.04]"
          />
        ) : (
          <PhotoPlaceholder
            label="[PLACEHOLDER: video thumbnail]"
            position="bottom"
            className="bg-muted/15 transition-colors duration-300 group-hover:bg-muted/20"
          />
        )}

        <span
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <span className="grid h-16 w-16 place-items-center bg-gold text-green-dark transition-colors duration-300 group-hover:bg-green-dark group-hover:text-white sm:h-18 sm:w-18">
            <Play className="h-7 w-7 translate-x-[1px] fill-current" />
          </span>
        </span>
      </button>

      <div className="flex flex-col gap-1.5 border-t border-ink/10 p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">
          <PlaceholderText text={item.title} />
        </h3>
        <p className="text-sm text-muted">
          <PlaceholderText text={item.caption} />
        </p>
      </div>
    </motion.article>
  );
}
