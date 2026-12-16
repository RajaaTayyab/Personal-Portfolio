"use client";

import { useEffect } from "react";

/* Any [data-reveal] fades up once it reaches the lower part of the viewport, and anything
   already scrolled past is shown at once, so a fast scroll or a jump link never leaves
   content invisible. Picks up elements React adds later too. Without JS everything is shown. */
export function RevealRoot() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    let pending: HTMLElement[] = [];
    let raf = 0;
    const check = () => {
      raf = 0;
      const line = innerHeight * 0.92;
      pending = pending.filter((el) => {
        if (!el.isConnected) return false;
        if (el.getBoundingClientRect().top < line) { el.classList.add("is-in"); return false; }
        return true;
      });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(check); };
    const scan = () => {
      pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
      queue();
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => { mo.disconnect(); removeEventListener("scroll", queue); removeEventListener("resize", queue); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
