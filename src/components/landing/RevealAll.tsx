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
    return () => io.disconnect();
  }, []);
  return null;
}
