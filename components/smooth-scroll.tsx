"use client";

import { useEffect } from "react";

/**
 * Light inertia for mouse-wheel scrolling on desktop. Touch, trackpad pinch,
 * keyboard and nested scroll areas keep the browser's normal behaviour, and it
 * stays off when the visitor prefers reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let frame = 0;
    const max = () => document.documentElement.scrollHeight - window.innerHeight;

    const scrollsItself = (el: Element | null) => {
      while (el && el !== document.body) {
        const s = getComputedStyle(el);
        if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight) return true;
        el = el.parentElement;
      }
      return false;
    };

    const tick = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo(0, current);
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (scrollsItself(e.target as Element)) return;
      e.preventDefault();
      if (!frame) { current = window.scrollY; target = current; }
      const step = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      target = Math.max(0, Math.min(max(), target + step));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Keep in step when the page is scrolled another way (keys, scrollbar, links).
    const onScroll = () => { if (!frame) { current = window.scrollY; target = current; } };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
