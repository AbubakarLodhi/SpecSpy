"use client";

import { useEffect } from "react";

/**
 * 3D tilt for cards marked with [data-tilt]: they lean toward the mouse pointer
 * and show a moving light reflection. Scroll fade-ins are pure CSS (globals.css).
 *
 * Starts only after the page has fully loaded, so it never touches elements
 * React is still hydrating. Skipped for touch screens and reduced-motion users.
 */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let active: HTMLElement | null = null;
    let frame = 0;
    const reset = (el: HTMLElement) => {
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
      el.style.removeProperty("--gx");
      el.style.removeProperty("--gy");
      el.classList.remove("tilting");
    };
    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse") return;
      const el = (ev.target as Element | null)?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (active && active !== el) reset(active);
      active = el;
      if (!el) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width; // 0..1
        const py = (ev.clientY - r.top) / r.height;
        const max = Number(el.dataset.tilt) || 8; // degrees
        el.style.setProperty("--ry", `${(px - 0.5) * 2 * max}deg`);
        el.style.setProperty("--rx", `${(0.5 - py) * 2 * max}deg`);
        el.style.setProperty("--gx", `${px * 100}%`);
        el.style.setProperty("--gy", `${py * 100}%`);
        el.classList.add("tilting");
      });
    };
    const onLeaveWindow = () => active && reset(active);

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      document.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    };
    // Wait for full load (hydration done) before touching any element.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onLoad = () => { timer = setTimeout(start, 300); };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      cancelAnimationFrame(frame);
      if (active) reset(active);
    };
  }, []);

  return null;
}
