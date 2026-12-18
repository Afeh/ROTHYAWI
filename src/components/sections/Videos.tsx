"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, FileText, Play } from "lucide-react";
import { site, type VideoItem } from "@/content/site";
import { VideoCard } from "@/components/ui/VideoCard";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { PlaceholderText, PhotoPlaceholder } from "@/components/ui/Placeholder";
import { on } from "@/lib/bus";
import { reveal } from "@/lib/animations";

const VIDEOS: VideoItem[] = site.videos.items.map((v) => ({ ...v }));

function fbEmbedUrl(item: VideoItem): string | null {
  const canonical =
    item.facebookEmbedUrl && /facebook\.com\/.+\/videos\/\d+/.test(item.facebookEmbedUrl)
      ? item.facebookEmbedUrl
      : /facebook\.com\/.+\/videos\/\d+/.test(item.originalUrl)
        ? item.originalUrl
        : null;
  if (!canonical) return null;
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(canonical)}&show_text=false&autoplay=true`;
}

export function Videos() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = VIDEOS.find((v) => v.id === activeId) ?? null;

  // Open from anywhere (statement band "Play our story", etc.)
  useEffect(() => {
    return on("rothyawi:video", ({ id }) => {
      const exists = VIDEOS.some((v) => v.id === id);
      setActiveId(exists ? id : VIDEOS[0].id);
    });
  }, []);

  const embedUrl = active && active.mode === "facebook" ? fbEmbedUrl(active) : null;
  const useFile = active?.mode === "file" && !!active.src;
  const useEmbed = active?.mode === "facebook" && !!embedUrl;

  return (
    <section id="videos" className="scroll-mt-24 bg-green text-white">
      <div className="container-x section-pad">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <motion.p
            {...reveal()}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white"
          >
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
            Watch
          </motion.p>
          <motion.h2 {...reveal(0.05)} className="fluid-h2 mt-4 font-display text-white">
            {site.videos.heading}
          </motion.h2>
          <motion.p {...reveal(0.1)} className="mt-4 text-base text-white/85 sm:text-lg">
            {site.videos.subheading}
          </motion.p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {VIDEOS.map((item, i) => (
            <VideoCard key={item.id} item={item} index={i} onPlay={() => setActiveId(item.id)} />
          ))}
        </div>
      </div>

      <Modal
        open={!!active}
        onClose={() => setActiveId(null)}
        wide
        title={active?.title}
        labelledBy="video-modal-title"
      >
        {active && (
          <div className="bg-green-dark text-white">
            {/* Player area */}
            <div className="relative aspect-video w-full overflow-hidden bg-green-dark">
              {useFile && active.src ? (
                <video
                  key={active.id}
                  controls
                  autoPlay
                  playsInline
                  poster={active.poster || undefined}
                  className="h-full w-full"
                  aria-label={active.title}
                >
                  <source src={active.src} type="video/mp4" />
                  <p className="p-6 text-white">
                    Your browser cannot play this video.{" "}
                    <a href={active.originalUrl} target="_blank" rel="noopener noreferrer" className="underline">
                      Open it on Facebook
                    </a>
                    .
                  </p>
                </video>
              ) : useEmbed && embedUrl ? (
                <iframe
                  key={active.id}
                  title={active.title}
                  src={embedUrl}
                  className="h-full w-full"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                /* Fallback: opens the original Facebook link */
                <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 bg-green-dark p-6 text-center">
                  <span className="grid place-items-center bg-white p-2">
                    <Image
                      src={site.logoWebp}
                      alt=""
                      width={110}
                      height={132}
                      className="h-16 w-auto sm:h-20"
                    />
                  </span>
                  <p className="max-w-sm text-sm text-white/85 sm:text-base">
                    This video is hosted on Facebook. Open it there to watch.
                  </p>
                  <Button
                    href={active.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="gold"
                    size="md"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    Watch on Facebook
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              )}
            </div>

            {/* Caption area */}
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
              <div>
                <h3 id="video-modal-title" className="font-display text-xl font-bold text-white sm:text-2xl">
                  <PlaceholderText text={active.title} tone="dark" />
                </h3>
                <p className="mt-1 text-sm text-white/75">
                  <PlaceholderText text={active.caption} tone="dark" />
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-5 text-sm">
                <a
                  href={active.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-gold underline-offset-4 hover:underline"
                >
                  Open on Facebook
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/transcript.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-white/85 underline-offset-4 hover:text-gold hover:underline"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Read the transcript
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
