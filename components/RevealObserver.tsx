"use client";

import { useEffect } from "react";

// Fades elements marked with data-reveal into view as they are scrolled to.
// Content is never hidden without JavaScript: elements only start hidden once
// this has run, and anything already on screen is shown straight away.
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const showAll = () => els.forEach((el) => el.classList.add("is-visible"));
    if (reduce.matches || !("IntersectionObserver" in window)) {
      showAll();
      return;
    }

    // Show what is already in view before hiding anything, so nothing flickers.
    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.classList.add("is-visible", "no-anim");
    });
    root.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    els.filter((el) => !el.classList.contains("is-visible")).forEach((el) => io.observe(el));

    // If the visitor turns on "reduce motion" while the page is open, show everything.
    const onChange = () => {
      if (reduce.matches) {
        io.disconnect();
        showAll();
      }
    };
    reduce.addEventListener("change", onChange);
    return () => {
      io.disconnect();
      reduce.removeEventListener("change", onChange);
    };
  }, []);

  return null;
}
