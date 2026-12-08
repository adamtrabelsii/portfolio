"use client";

import { useEffect } from "react";

// Progressive scroll reveal for every [data-reveal] element.
// Only elements that start below the viewport are hidden, and only once JS runs,
// so content is always visible without JS, with reduced motion, and above the fold.
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("reveal-in");
          e.target.classList.remove("reveal-pending");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    const vh = window.innerHeight;
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < vh) return; // already on screen: leave it alone
      el.classList.add("reveal-pending");
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  return null;
}
