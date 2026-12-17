"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { X, Mail, Instagram } from "lucide-react";
import { site } from "@/content/site";
import { EASE } from "@/lib/animations";
import { emit } from "@/lib/bus";
import { getLenis, scrollToTarget } from "@/lib/scroll";

interface Props {
  open: boolean;
  onClose: () => void;
  active: string;
}

const links = [{ id: "hero", label: "Home" }, ...site.nav, { id: "get-involved", label: "Get Involved" }];

export function MobileMenu({ open, onClose, active }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const prev = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
    }, 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) onClose();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
      lenis?.start();
      prev?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  const go = (id: string) => {
    onClose();
    // Wait for the menu to release the scroll lock, then scroll.
    window.setTimeout(() => scrollToTarget(id), 60);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className="fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-gradient-to-br from-forest via-deep to-deep text-cream lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          {/* Faint gold sun */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-25"
            style={{ background: "radial-gradient(circle, rgba(184,150,62,0.35), transparent 65%)" }}
            aria-hidden="true"
          />

          <div className="container-x relative flex items-center justify-between py-4">
            <div className="flex items-center gap-2.5">
              <span className="rounded-xl bg-white p-1 shadow-sm ring-1 ring-gold/30">
                <Image src={site.logoWebp} alt={site.logoAlt} width={44} height={53} className="h-10 w-auto" />
              </span>
              <span className="font-display text-xl tracking-wide">ROTHYAWI</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream transition hover:bg-cream/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="container-x relative flex flex-1 flex-col justify-center py-4" aria-label="Mobile">
            <ul className="flex flex-col gap-1">
              {links.map((link, i) => {
                const isActive = active === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.045, duration: 0.45, ease: EASE }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        go(link.id);
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className={`group flex items-center justify-between border-b border-cream/10 py-3.5 font-display text-[clamp(1.6rem,6vw,2.1rem)] leading-tight transition-colors ${
                        isActive ? "text-gold" : "text-cream hover:text-gold"
                      }`}
                    >
                      {link.label}
                      <span className="text-xs font-sans font-medium tracking-[0.2em] text-cream/35">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.45, ease: EASE }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a
                href="#get-involved"
                onClick={(e) => {
                  e.preventDefault();
                  emit("rothyawi:tab", { id: "donate" });
                  go("get-involved");
                }}
                className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-forest shadow-[0_10px_28px_-14px_rgba(0,0,0,0.4)] transition hover:bg-gold-soft"
              >
                Donate
              </a>
              <a
                href="#get-involved"
                onClick={(e) => {
                  e.preventDefault();
                  emit("rothyawi:tab", { id: "volunteer" });
                  go("get-involved");
                }}
                className="inline-flex items-center rounded-full border border-cream/40 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-cream/10"
              >
                Become a volunteer
              </a>
            </motion.div>
          </nav>

          <div className="container-x relative flex flex-wrap items-center gap-x-6 gap-y-2 py-6 text-sm text-cream/75">
            <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 hover:text-gold">
              <Mail className="h-4 w-4" aria-hidden="true" />
              {site.contact.email}
            </a>
            <a
              href={site.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-gold"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              {site.contact.instagramHandle}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
