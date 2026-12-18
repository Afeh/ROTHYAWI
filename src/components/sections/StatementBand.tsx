"use client";

import { ArrowDown, Play } from "lucide-react";
import { site } from "@/content/site";
import { emit } from "@/lib/bus";
import { scrollToTarget } from "@/lib/scroll";

/** Flat gold statement band: play button, one-line statement, scroll tab. */
export function StatementBand() {
  return (
    <section aria-label="Our promise" className="bg-gold text-green-dark">
      <div className="container-x flex flex-col items-stretch gap-5 py-6 sm:py-7 lg:flex-row lg:items-center lg:gap-7">
        <button
          type="button"
          onClick={() => emit("rothyawi:video", { id: "video-a" })}
          aria-label={site.statement.playLabel}
          className="group inline-flex shrink-0 items-center gap-3 self-start lg:self-auto"
        >
          <span className="grid h-14 w-14 place-items-center bg-green-dark text-gold transition-colors duration-300 group-hover:bg-white group-hover:text-green-dark">
            <Play className="h-6 w-6 translate-x-[1px] fill-current" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-green-dark underline-offset-4 group-hover:underline lg:sr-only">
            {site.statement.playLabel}
          </span>
        </button>

        <p className="flex-1 font-display text-lg font-bold leading-snug text-green-dark sm:text-xl lg:text-2xl">
          {site.statement.text}
        </p>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollToTarget("about");
          }}
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-[2px] bg-green px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-green-dark lg:self-auto"
        >
          {site.statement.scrollCta}
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
