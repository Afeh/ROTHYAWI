"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Instagram, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { emit } from "@/lib/bus";
import { scrollToTarget, getLenis } from "@/lib/scroll";
import { EASE } from "@/lib/animations";

const SECTION_IDS = ["hero", ...site.nav.map((n) => n.id), "get-involved"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Sticky shadow after scrolling.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 12);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Active section highlighting.
  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length) return;
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        if (visible.size === 0) return;
        const current = Array.from(visible.entries()).sort((a, b) => b[1] - a[1])[0][0];
        setActive(current);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Mobile menu: lock scroll, Esc to close, close at desktop width.
  useEffect(() => {
    if (!menuOpen) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) closeMenu();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [menuOpen, closeMenu]);

  const handleNav = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (menuOpen) {
      closeMenu();
      window.setTimeout(() => scrollToTarget(id), 60);
    } else {
      scrollToTarget(id);
    }
  };

  const donate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    emit("rothyawi:tab", { id: "donate" });
    if (menuOpen) {
      closeMenu();
      window.setTimeout(() => scrollToTarget("get-involved"), 60);
    } else {
      scrollToTarget("get-involved");
    }
  };

  const volunteer = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    emit("rothyawi:tab", { id: "volunteer" });
    if (menuOpen) {
      closeMenu();
      window.setTimeout(() => scrollToTarget("get-involved"), 60);
    } else {
      scrollToTarget("get-involved");
    }
  };

  return (
    <>
      {/* Top bar — desktop only */}
      <div className="hidden bg-green-dark text-white lg:block">
        <div className="container-x flex items-center justify-between gap-6 py-2 text-xs">
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${site.contact.email}`}
              className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-gold"
            >
              <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {site.contact.email}
            </a>
            <a
              href={site.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-gold"
            >
              <Instagram className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {site.contact.instagramHandle}
            </a>
            <a
              href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {site.contact.phone}
            </a>
          </div>
          <a
            href="#contact"
            onClick={handleNav("contact")}
            className="inline-flex items-center gap-1.5 truncate text-white/85 transition-colors hover:text-gold"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span className="truncate">{site.contact.address}</span>
          </a>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-[80] border-b bg-white transition-shadow duration-300",
          scrolled || menuOpen
            ? "border-ink/10 shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
            : "border-transparent"
        )}
      >
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <Link
            href="#hero"
            onClick={handleNav("hero")}
            className="flex min-w-0 items-center gap-3"
            aria-label="ROTHYAWI — home"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[2px] bg-white ring-1 ring-ink/10">
              <Image
                src={site.logoWebp}
                alt=""
                width={44}
                height={53}
                priority
                className="h-10 w-auto object-contain"
              />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="font-display text-xl font-bold leading-none tracking-[0.04em] text-green-dark">
                ROTHYAWI
              </span>
              <span className="mt-1 hidden max-w-[13rem] text-[0.62rem] font-semibold leading-[1.2] tracking-[0.02em] text-muted sm:block">
                {site.fullName}
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {site.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNav(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-sm font-semibold transition-colors duration-300",
                    isActive ? "text-green" : "text-ink hover:text-green"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute inset-x-3 bottom-0 h-[2px] bg-gold"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#get-involved"
              onClick={donate}
              className="inline-flex items-center gap-1.5 rounded-[2px] bg-gold px-4 py-2.5 text-sm font-semibold text-green-dark transition-colors duration-300 hover:bg-green-dark hover:text-white sm:px-5"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Donate
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-haspopup="true"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center rounded-[2px] border border-ink/20 text-ink transition-colors hover:bg-ink/5 lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Simple slide-down mobile menu */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              ref={panelRef}
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="overflow-hidden border-t border-ink/10 bg-white lg:hidden"
            >
              <nav aria-label="Mobile" className="container-x flex max-h-[calc(100dvh-8rem)] flex-col overflow-y-auto py-4">
                <ul className="flex flex-col">
                  {[{ id: "hero", label: "Home" }, ...site.nav].map((link) => {
                    const isActive = active === link.id;
                    return (
                      <li key={link.id}>
                        <a
                          href={`#${link.id}`}
                          onClick={handleNav(link.id)}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "flex items-center justify-between border-b border-ink/10 py-3 font-display text-lg font-semibold transition-colors",
                            isActive ? "text-green" : "text-ink hover:text-green"
                          )}
                        >
                          {link.label}
                          {isActive && <span className="h-[2px] w-6 bg-gold" aria-hidden="true" />}
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-5 flex flex-col gap-3 xs:flex-row">
                  <a
                    href="#get-involved"
                    onClick={donate}
                    className="inline-flex flex-1 items-center justify-center rounded-[2px] bg-gold px-5 py-3 text-sm font-semibold text-green-dark transition-colors hover:bg-green-dark hover:text-white"
                  >
                    Donate Now
                  </a>
                  <a
                    href="#get-involved"
                    onClick={volunteer}
                    className="inline-flex flex-1 items-center justify-center rounded-[2px] bg-green px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-dark"
                  >
                    Get Involved
                  </a>
                </div>
                <div className="mt-5 flex flex-col gap-2 text-sm text-muted">
                  <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2 hover:text-green">
                    <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                    {site.contact.email}
                  </a>
                  <a href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-2 hover:text-green">
                    <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                    {site.contact.phone}
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
