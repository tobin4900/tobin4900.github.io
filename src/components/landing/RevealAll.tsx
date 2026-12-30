"use client";

import { useEffect } from "react";

/** Fades sections in as they scroll into view. Content stays visible without JavaScript or with reduced motion. */
export function RevealAll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll<HTMLElement>(".lp section > div, .lp footer > div").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.9) { el.classList.add("rv"); io.observe(el); }
    });
    // Elements marked .rv in the markup are revealed the same way, wherever they are on the page.
    document.querySelectorAll<HTMLElement>(".lp .rv:not(.in)").forEach((el) => io.observe(el));
    // Stagger siblings so rows of cards cascade in instead of appearing together.
    const seen = new Map<Element, number>();
    document.querySelectorAll<HTMLElement>(".lp .rv").forEach((el) => {
      const p = el.parentElement!;
      const n = seen.get(p) ?? 0;
      seen.set(p, n + 1);
      el.style.setProperty("--rd", `${Math.min(n, 5) * 0.09}s`);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
