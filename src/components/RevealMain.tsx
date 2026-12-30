"use client";

import { useEffect } from "react";

/** Scroll-in motion for the main site: headings and list items rise into view, cascading across each row. */
export function RevealMain() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    const seen = new Map<Element, number>();
    document.querySelectorAll<HTMLElement>("main section:not(#top) :is(h2, ul > li, ol > li, aside, form)").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      const p = el.parentElement!;
      const n = seen.get(p) ?? 0;
      seen.set(p, n + 1);
      el.style.setProperty("--rd", `${Math.min(n, 5) * 0.08}s`);
      el.classList.add("rv");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
