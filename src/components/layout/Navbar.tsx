"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, Heart } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { emit } from "@/lib/bus";
import { scrollToTarget } from "@/lib/scroll";
import { MobileMenu } from "./MobileMenu";

const SECTION_IDS = ["hero", ...site.nav.map((n) => n.id), "get-involved"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Scroll: compact after leaving the top, hide on scroll down, reveal on scroll up.
  useEffect(() => {
    lastY.current = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const goingDown = y > lastY.current + 4;
      const goingUp = y < lastY.current - 4;
      setScrolled(y > 28);
      if (y < 140) {
        setHidden(false);
      } else if (goingDown) {
        setHidden(true);
      } else if (goingUp) {
        setHidden(false);
      }
      lastY.current = y;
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
        // Pick the section closest to the middle band.
        const current = Array.from(visible.entries()).sort((a, b) => b[1] - a[1])[0][0];
        setActive(current);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const onDark = !scrolled && !menuOpen;
  const textColor = onDark ? "text-cream" : "text-ink";

  const handleNav = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToTarget(id);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-[transform,background-color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-brand)]",
          scrolled || menuOpen
            ? "glass border-b border-ink/10 shadow-[0_10px_30px_-22px_rgba(22,33,15,0.55)]"
            : "bg-transparent",
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
        )}
      >
        <div
          className={cn(
            "container-x flex items-center justify-between gap-4 transition-[padding] duration-500 ease-[var(--ease-brand)]",
            scrolled ? "py-2" : "py-3.5 lg:py-4"
          )}
        >
          <a
            href="#hero"
            onClick={handleNav("hero")}
            className="flex shrink-0 items-center gap-2.5"
            aria-label="ROTHYAWI — home"
          >
            <span className="shrink-0 rounded-xl bg-white p-1 shadow-sm ring-1 ring-gold/30">
              <Image
                src={site.logoWebp}
                alt=""
                width={56}
                height={67}
                priority
                className={cn(
                  "w-auto transition-[height] duration-500 ease-[var(--ease-brand)]",
                  scrolled ? "h-8" : "h-10 lg:h-11"
                )}
              />
            </span>
            <span className={cn("font-display text-lg leading-none tracking-wide transition-colors lg:text-xl", textColor)}>
              ROTHYAWI
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {site.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNav(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-[0.82rem] font-medium tracking-wide transition-colors xl:px-3.5 xl:text-[0.86rem]",
                    onDark
                      ? isActive
                        ? "text-white"
                        : "text-cream/85 hover:text-cream"
                      : isActive
                        ? "text-forest"
                        : "text-ink/70 hover:text-forest"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gold"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#get-involved"
              onClick={(e) => {
                e.preventDefault();
                emit("rothyawi:tab", { id: "donate" });
                scrollToTarget("get-involved");
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold shadow-[0_8px_20px_-14px_rgba(18,52,34,0.5)] transition-[background-color,color,transform,box-shadow] duration-300 hover:shadow-[0_10px_24px_-14px_rgba(18,52,34,0.55)] active:scale-95 sm:px-5 sm:py-2.5",
                onDark ? "bg-white text-forest hover:bg-gold-soft" : "bg-forest text-white hover:bg-deep"
              )}
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Donate
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full border transition-colors lg:hidden",
                onDark
                  ? "border-cream/30 text-cream hover:bg-cream/10"
                  : "border-ink/20 text-ink hover:bg-ink/5"
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} active={active} />
    </>
  );
}
