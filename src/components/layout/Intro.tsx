"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { site } from "@/content/site";
import { getLenis } from "@/lib/scroll";
import { EASE } from "@/lib/animations";

const STORAGE_KEY = "rothyawi:intro-seen";

/** Brief page-load intro (≤ ~1.8s), shown once per session, skippable. */
export function Intro() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);

  const dismiss = useCallback(() => setShow(false), []);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    if (rm || seen) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* private mode */
    }
    setShow(true);
    const timer = window.setTimeout(() => setShow(false), 1350);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") setShow(false);
    };
    const onClick = () => setShow(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, []);

  // Lock scroll while the intro is visible.
  useEffect(() => {
    if (!show) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && !reduced && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[200] overflow-hidden"
          role="status"
          aria-label="Loading ROTHYAWI"
          exit={{ opacity: 1 }}
          transition={{ duration: 0 }}
        >
          {/* Curtain panels that split open */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-forest to-deep"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.65, ease: EASE }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-deep to-forest"
            exit={{ y: "100%" }}
            transition={{ duration: 0.65, ease: EASE }}
          />

          <motion.div
            className="relative z-10 flex h-full flex-col items-center justify-center gap-4 px-6 text-center"
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="relative grid h-40 w-40 place-items-center sm:h-48 sm:w-48">
              {/* Gold ring draws itself */}
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                <motion.circle
                  cx="50"
                  cy="50"
                  r="47"
                  fill="none"
                  stroke="#B8963E"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.9 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.95, ease: EASE }}
                />
              </svg>
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <span className="rounded-2xl bg-white p-3 ring-1 ring-gold/30">
                  <Image
                    src={site.logoWebp}
                    alt=""
                    width={128}
                    height={154}
                    priority
                    className="h-20 w-auto object-contain sm:h-24"
                  />
                </span>
              </motion.div>
            </div>

            <TypeLine text={site.tagline} />

            <button
              type="button"
              onClick={dismiss}
              className="mt-2 rounded-full border border-cream/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-cream/70 transition hover:border-gold hover:text-gold"
            >
              Skip intro
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function TypeLine({ text }: { text: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          window.clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 34);
    return () => window.clearInterval(id);
  }, [text]);
  return (
    <p className="min-h-[1.8em] font-display text-lg italic text-cream sm:text-2xl" aria-hidden="true">
      {text.slice(0, count)}
      <span className="animate-caret ml-0.5 inline-block text-gold">|</span>
    </p>
  );
}
