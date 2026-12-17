// Shared smooth-scroll helper. Lenis instance is registered by <SmoothScroll/>.
import type Lenis from "lenis";
import { prefersReducedMotion } from "./utils";

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

const NAV_OFFSET = -76;

export function scrollToTarget(target: string | number, immediate = false) {
  if (typeof target === "number") {
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { immediate });
    } else {
      window.scrollTo({ top: target, behavior: immediate || prefersReducedMotion() ? "auto" : "smooth" });
    }
    return;
  }
  const id = target.replace(/^#/, "");
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { immediate, offset: NAV_OFFSET });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET;
    window.scrollTo({ top, behavior: immediate || prefersReducedMotion() ? "auto" : "smooth" });
  }
  // Keep the URL hash in sync without a jump.
  if (history.replaceState) {
    history.replaceState(null, "", `#${id}`);
  }
}
