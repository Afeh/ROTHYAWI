"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Facebook, Instagram, Mail } from "lucide-react";
import { site } from "@/content/site";
import { scrollToTarget } from "@/lib/scroll";
import { EASE, VIEWPORT_ONCE } from "@/lib/animations";
import { useMounted } from "@/lib/hooks";

const WORDMARK = "ROTHYAWI".split("");

export function Footer() {
  const reducedMotion = useReducedMotion();
  const mounted = useMounted();
  const reduced = mounted && !!reducedMotion;
  const year = new Date().getFullYear();

  const explore = [
    ...site.nav,
    { id: "get-involved", label: "Get Involved" },
  ];

  return (
    <footer className="relative overflow-hidden bg-deep text-cream">
      {/* soft glow */}
      <div
        className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #1F5A36, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="container-x relative pt-16 pb-8 sm:pt-20">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_1fr] md:gap-8">
          {/* Brand */}
          <div>
            <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToTarget(0); }} className="inline-flex items-center gap-3" aria-label="ROTHYAWI — back to top">
              <span className="rounded-2xl bg-white p-2 shadow-sm ring-1 ring-gold/30">
                <Image src={site.logoWebp} alt={site.logoAlt} width={72} height={87} className="h-14 w-auto sm:h-16" />
              </span>
              <span className="font-display text-2xl tracking-wide">ROTHYAWI</span>
            </a>
            <p className="mt-4 max-w-sm font-display text-xl italic text-gold sm:text-2xl">{site.footer.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/70">{site.fullName}</p>
            <p className="mt-1 text-sm text-cream/70">{site.footer.credit}</p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {site.footer.quickLinksTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1">
              {explore.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(item.id);
                    }}
                    className="text-sm text-cream/80 underline-offset-4 transition hover:text-gold hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact & socials */}
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              {site.footer.contactTitle}
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex items-center gap-2.5 text-cream/85 underline-offset-4 transition hover:text-gold hover:underline"
                >
                  <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-cream/85 underline-offset-4 transition hover:text-gold hover:underline"
                >
                  <Instagram className="h-4 w-4 text-gold" aria-hidden="true" />
                  {site.contact.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-cream/85 underline-offset-4 transition hover:text-gold hover:underline"
                >
                  <Facebook className="h-4 w-4 text-gold" aria-hidden="true" />
                  ROTHYAWI on Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Large animated wordmark (decorative, hidden from screen readers) */}
        <div className="relative mt-14 overflow-hidden sm:mt-16" aria-hidden="true">
          <div className="flex justify-between font-display text-[clamp(2.2rem,12.5vw,10.5rem)] font-semibold leading-none tracking-[0.02em] text-cream">
            {WORDMARK.map((letter, i) => (
              <motion.span
                key={`${letter}-${i}`}
                initial={{ y: reduced ? 0 : "70%", opacity: reduced ? 0.14 : 0 }}
                whileInView={{ y: "0%", opacity: 0.14 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
                className="inline-block will-change-transform"
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-cream/12 pt-6 sm:flex-row">
          <p className="text-center text-xs text-cream/60 sm:text-left">
            © {year} ROTHYAWI. All rights reserved.
          </p>
          <p className="text-center text-xs text-cream/60">{site.footer.credit}</p>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="group inline-flex items-center gap-2 rounded-full border border-cream/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cream/80 transition hover:border-gold hover:text-gold"
          >
            <HandUpIcon className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

function HandUpIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10" />
      <path d="M12 10V4.5a1.5 1.5 0 0 1 3 0V10" />
      <path d="M15 10V6.5a1.5 1.5 0 0 1 3 0V13c0 4.4-2.7 7.5-6.8 7.5-2.5 0-4.3-1.3-5.5-3.5L4 13.4a1.6 1.6 0 0 1 2.7-1.7L9 14" />
    </svg>
  );
}
