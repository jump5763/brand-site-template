import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Height of the sticky chrome that covers the top of the viewport: the page
 * header plus the section tab bar. Measured live because both are driven by
 * breakpoints and content, so no hardcoded value can stay correct.
 */
export function stickyStackHeight() {
  const header = document.querySelector<HTMLElement>('[data-codeforma-layout-slot="header"]');
  const bar = document.querySelector<HTMLElement>("[data-section-tab-bar]");
  return (header?.offsetHeight ?? 0) + (bar?.offsetHeight ?? 0);
}

/**
 * Scrolls the page so `target`'s top rule lands exactly on the tab bar's bottom
 * rule, which keeps a single visible divider, while the target's own top padding
 * keeps its heading clear of the sticky chrome.
 *
 * Measured at call time, so it still lands correctly where `scroll-margin-top`
 * is unsupported or where the sticky heights differ from the stylesheet.
 */
export function scrollToSection(target: HTMLElement) {
  const stack = stickyStackHeight();
  const desired = window.scrollY + target.getBoundingClientRect().top - stack + 1;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: Math.max(0, Math.round(desired)),
    behavior: reduceMotion ? "auto" : "smooth",
  });
}
