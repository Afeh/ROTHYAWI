"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { site, type FocusArea } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { reveal } from "@/lib/animations";
import { emit } from "@/lib/bus";
import { scrollToTarget } from "@/lib/scroll";

export function Focus() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = site.focus.areas.find((a) => a.id === activeId) ?? null;

  const goVolunteer = (close = false) => {
    if (close) setActiveId(null);
    window.setTimeout(
      () => {
        emit("rothyawi:tab", { id: "volunteer" });
        scrollToTarget("get-involved");
      },
      close ? 80 : 0
    );
  };

  return (
    <section id="focus" className="scroll-mt-24 bg-white text-ink">
      <div className="container-x section-pad">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <motion.p
            {...reveal()}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-green"
          >
            <span className="h-0.5 w-8 bg-gold" aria-hidden="true" />
            What we do
          </motion.p>
          <motion.h2 {...reveal(0.05)} className="fluid-h2 mt-4 font-display text-green-dark">
            {site.focus.heading}
          </motion.h2>
          <motion.p {...reveal(0.1)} className="mt-4 text-base leading-[1.7] text-ink/75 sm:text-lg">
            {site.focus.intro}
          </motion.p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {site.focus.areas.map((area, i) => (
            <motion.article
              key={area.id}
              {...reveal((i % 3) * 0.08)}
              className="group flex flex-col border border-ink/10 bg-white p-6 shadow-[0_0_30px_rgba(0,0,0,0.05)] transition-colors duration-300 hover:border-gold sm:p-7"
            >
              <span
                className={`grid h-14 w-14 place-items-center ${
                  i % 2 === 0 ? "bg-green text-white" : "bg-gold text-green-dark"
                }`}
                aria-hidden="true"
              >
                <AreaIcon name={area.icon} />
              </span>

              <h3 className="mt-5 font-display text-xl font-bold leading-tight text-green-dark sm:text-2xl">
                {area.title}
              </h3>
              <p className="mt-3 flex-1 text-[0.95rem] leading-[1.7] text-muted">
                {area.description}
              </p>

              <button
                type="button"
                onClick={() => setActiveId(area.id)}
                aria-label={`Read more about ${area.title}`}
                className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-green transition-colors hover:text-green-dark"
              >
                Read more
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                <span
                  className="h-px w-8 bg-gold transition-[width] duration-300 group-hover:w-12"
                  aria-hidden="true"
                />
              </button>
            </motion.article>
          ))}
        </div>

        {/* Closing line under the grid */}
        <motion.div
          {...reveal()}
          className="mt-12 flex flex-col items-center gap-5 text-center sm:mt-14"
        >
          <span className="h-0.5 w-10 bg-gold" aria-hidden="true" />
          <p className="font-display text-2xl font-bold text-green-dark sm:text-3xl">
            {site.focus.closing.line}
          </p>
          <Button size="lg" variant="green" onClick={() => goVolunteer()}>
            {site.focus.closing.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </motion.div>
      </div>

      <Modal
        open={!!active}
        onClose={() => setActiveId(null)}
        labelledBy="focus-dialog-title"
      >
        {active && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-4 pr-12">
              <span className="grid h-14 w-14 shrink-0 place-items-center bg-green text-white" aria-hidden="true">
                <AreaIcon name={active.icon} />
              </span>
              <div>
                <h3 id="focus-dialog-title" className="font-display text-2xl font-bold text-green-dark sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-muted">{active.description}</p>
              </div>
            </div>

            <p className="mt-5 text-base leading-[1.7] text-ink/85">{active.details}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button variant="gold" onClick={() => goVolunteer(true)}>
                Get involved
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="outline-green" onClick={() => setActiveId(null)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

const ICON_PATHS: Record<FocusArea["icon"], string[]> = {
  graduation: ["M3 9.5 12 5l9 4.5L12 14 3 9.5Z", "M7 11.8V16c0 1.4 2.2 2.6 5 2.6s5-1.2 5-2.6v-4.2", "M21 9.5v5"],
  tools: ["M14.5 6.5a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3l8.5-8.5Z", "M6 4v3M4.5 5.5h3"],
  megaphone: [
    "M4 10v4a1.5 1.5 0 0 0 1.5 1.5H8l7 4V4.5l-7 4H5.5A1.5 1.5 0 0 0 4 10Z",
    "M18 8.5a5 5 0 0 1 0 7",
    "M9 15.5V19a1.5 1.5 0 0 0 3 0v-2",
  ],
  coins: ["M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5", "M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"],
  home: ["M4 11 12 4l8 7", "M6 10v9h12v-9", "M10 19v-5h4v5", "M15.5 6.8c1.8-.5 3.2-.2 4.5 1.2"],
  sprout: [
    "M12 20v-8",
    "M12 12c0-4 2.6-6.5 7-6.5 0 4.2-2.6 6.5-7 6.5Z",
    "M12 15c0-3.4-2.2-5.5-6-5.5 0 3.6 2.2 5.5 6 5.5Z",
  ],
};

function AreaIcon({ name }: { name: FocusArea["icon"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name].map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
