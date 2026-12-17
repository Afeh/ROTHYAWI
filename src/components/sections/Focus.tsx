"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowRight, Plus, X } from "lucide-react";
import { site, type FocusArea } from "@/content/site";
import { EASE, VIEWPORT_ONCE } from "@/lib/animations";
import { useFinePointer } from "@/lib/hooks";
import { Button } from "@/components/ui/Button";
import { getLenis, scrollToTarget } from "@/lib/scroll";
import { emit } from "@/lib/bus";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Focus() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = site.focus.areas.find((a) => a.id === activeId) ?? null;

  const close = useCallback(() => setActiveId(null), []);

  return (
    <section id="focus" className="relative scroll-mt-24 overflow-hidden bg-mist pb-4 text-ink">
      {/* soft organic shapes */}
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-24 h-80 w-80 rounded-full bg-sage/40 blur-3xl" aria-hidden="true" />

      <div className="container-x relative pt-20 pb-20 sm:pt-24 sm:pb-24">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest"
          >
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            What we do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE, delay: 0.05 }}
            className="fluid-h2 font-medium"
          >
            {site.focus.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-4 text-base text-ink/70 sm:text-lg"
          >
            {site.focus.intro}
          </motion.p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {site.focus.areas.map((area, i) => (
            <motion.div
              key={area.id}
              layout
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE, delay: (i % 3) * 0.08 }}
            >
              <AreaCard area={area} onOpen={() => setActiveId(area.id)} dimmed={activeId === area.id} />
            </motion.div>
          ))}
        </div>

        {/* Closing line under the grid */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-12 flex flex-col items-center gap-5 text-center sm:mt-16"
        >
          <span className="h-px w-12 bg-gold" aria-hidden="true" />
          <p className="font-display text-2xl italic text-deep sm:text-3xl">
            {site.focus.closing.line}
          </p>
          <Button
            size="lg"
            onClick={() => {
              emit("rothyawi:tab", { id: "volunteer" });
              scrollToTarget("get-involved");
            }}
          >
            {site.focus.closing.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </motion.div>
      </div>

      <AnimatePresence>
        {active && <FocusDialog key="focus-dialog" area={active} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}

function AreaCard({
  area,
  onOpen,
  dimmed,
}: {
  area: FocusArea;
  onOpen: () => void;
  dimmed: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const tilt = fine && !reduced;

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(31,90,54,0.08), transparent 55%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 12);
    rx.set(-(py - 0.5) * 12);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(50);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={onOpen}
      style={tilt ? { rotateX: srx, rotateY: sry, transformPerspective: 900 } : undefined}
      animate={{ opacity: dimmed ? 0 : 1 }}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white p-6 shadow-[0_24px_50px_-36px_rgba(22,33,15,0.45)] backdrop-blur-sm transition-colors duration-300 hover:border-gold/60 sm:p-7"
    >
      {/* Glare */}
      {tilt && (
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glare }}
          aria-hidden="true"
        />
      )}

      <div className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-soft/60 text-forest ring-1 ring-gold/40">
        <AreaIcon name={area.icon} />
      </div>

      <h3 className="relative font-display text-[1.4rem] leading-tight text-ink sm:text-2xl">{area.title}</h3>
      <p className="relative mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink/70">{area.description}</p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
        className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-forest/25 px-4 py-2 text-sm font-medium text-forest transition-colors duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-white"
        aria-label={`Learn more about ${area.title}`}
      >
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
    </motion.div>
  );
}

function FocusDialog({ area, onClose }: { area: FocusArea; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<Element | null>(null);

  useEffect(() => {
    restoreRef.current = document.activeElement;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      panelRef.current?.focus({ preventScroll: true });
    }, 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Tab" && panelRef.current) {
        const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (!nodes.length) {
          e.preventDefault();
          return;
        }
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lenis?.start();
      const prev = restoreRef.current as HTMLElement | null;
      // Return focus to the card's "Learn more" button.
      if (prev && typeof prev.focus === "function") prev.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div
        className="absolute inset-0 bg-deep/75 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={panelRef}
        layoutId="focus-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="focus-dialog-title"
        tabIndex={-1}
        initial={{ opacity: 0, scale: reducedScale() }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: reducedScale() }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative z-10 max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-paper p-6 text-ink shadow-2xl outline-none sm:p-9"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ink/8 text-ink transition hover:bg-ink hover:text-cream"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-forest/10 text-forest ring-1 ring-forest/20">
          <AreaIcon name={area.icon} large />
        </div>
        <h3 id="focus-dialog-title" className="pr-10 font-display text-3xl text-ink sm:text-4xl">
          {area.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-ink/75 sm:text-lg">{area.description}</p>

        <div className="mt-6 rounded-2xl border border-forest/10 bg-mist/60 p-4 text-[0.95rem] leading-relaxed text-ink/85 sm:p-5">
          <p>{area.details}</p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              window.setTimeout(() => {
                emit("rothyawi:tab", { id: "volunteer" });
                scrollToTarget("get-involved");
              }, 80);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-deep"
          >
            Get involved
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-ink/70 transition hover:text-forest"
          >
            <Plus className="h-4 w-4 rotate-45" aria-hidden="true" />
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function reducedScale() {
  return 0.97;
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

/** Hand-drawn line icons that draw themselves when scrolled into view. */
function AreaIcon({ name, large = false }: { name: FocusArea["icon"]; large?: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className={large ? "h-9 w-9" : "h-7 w-7"}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
    >
      {ICON_PATHS[name].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            show: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: 0.9, ease: EASE, delay: i * 0.1 },
            },
          }}
        />
      ))}
    </motion.svg>
  );
}
