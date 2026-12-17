"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, FileText, Play } from "lucide-react";
import { site, type VideoItem } from "@/content/site";
import { VideoCard } from "@/components/ui/VideoCard";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { on } from "@/lib/bus";
import { EASE, VIEWPORT_ONCE } from "@/lib/animations";
import Image from "next/image";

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

  // Open from anywhere (hero "Watch our story", etc.)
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
    <section
      id="videos"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-deep to-forest pb-8 pt-20 text-cream sm:pt-24"
    >
      {/* Floating shapes */}
      <motion.div
        className="pointer-events-none absolute left-[6%] top-24 h-24 w-24 rounded-full border border-gold/30"
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute right-[8%] top-40 h-40 w-40 rounded-[2rem] border border-cream/15 bg-cream/5 backdrop-blur-sm"
        animate={{ y: [0, 20, 0], rotate: [8, 18, 8] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute bottom-24 left-[14%] h-16 w-16 rotate-45 rounded-[1rem] bg-gold/15"
        animate={{ y: [0, -14, 0], rotate: [45, 60, 45] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />

      <div className="container-x relative">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold"
          >
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Watch
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="fluid-h2 font-medium"
          >
            {site.videos.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-4 text-base text-cream/80 sm:text-lg"
          >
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
          <div className="rounded-b-3xl bg-deep text-cream">
            {/* Player area */}
            <div className="relative aspect-video w-full overflow-hidden bg-black sm:rounded-t-3xl">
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
                  <p className="p-6 text-cream">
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
                /* Fallback: poster card that opens the original Facebook link */
                <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 25%, rgba(184,150,62,0.18), transparent 45%), linear-gradient(135deg, #1f5a36 0%, #123422 100%)",
                    }}
                    aria-hidden="true"
                  />
                  <span className="relative rounded-2xl bg-white p-2.5 ring-1 ring-gold/30">
                    <Image
                      src={site.logoWebp}
                      alt=""
                      width={120}
                      height={144}
                      className="h-20 w-auto sm:h-24"
                    />
                  </span>
                  <p className="relative max-w-sm text-sm text-cream/85 sm:text-base">
                    This video is hosted on Facebook. Open it there to watch.
                  </p>
                  <Button
                    href={active.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="light"
                    size="md"
                    className="relative"
                  >
                    <Play className="h-4 w-4 fill-forest" aria-hidden="true" />
                    Watch on Facebook
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              )}
            </div>

            {/* Caption area */}
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
              <div>
                <h3 id="video-modal-title" className="font-display text-xl text-cream sm:text-2xl">
                  <PlaceholderText text={active.title} tone="dark" />
                </h3>
                <p className="mt-1 text-sm text-cream/70">
                  <PlaceholderText text={active.caption} tone="dark" />
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-6 text-sm">
                <a
                  href={active.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-gold underline-offset-4 hover:underline"
                >
                  Open on Facebook
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/transcript.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-cream/80 underline-offset-4 hover:text-gold hover:underline"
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
