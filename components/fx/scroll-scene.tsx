"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Mode = "pin" | "view" | "exit" | "horizontal";

/**
 * Drives scroll-linked animation with one CSS variable.
 * --p runs from 0 to 1 as the visitor scrolls through the section:
 *   pin        tall section with a sticky inner frame (0 at its top, 1 when the frame is released)
 *   view       0 when the section enters the bottom of the screen, 1 when it leaves the top
 *   exit       0 at the top of the page section, 1 once it has scrolled out
 *   horizontal like pin, and the section is made tall enough to slide its [data-track] sideways
 * With steps, data-step says which step the visitor is on. Everything stays still
 * for visitors who prefer reduced motion (handled in CSS).
 */
export function ScrollScene({
  mode = "view",
  steps = 0,
  className = "",
  style,
  children,
  label,
}: {
  mode?: Mode;
  steps?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  label?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const measure = () => {
      if (mode !== "horizontal") return;
      const track = el.querySelector<HTMLElement>("[data-track]");
      const frameEl = el.querySelector<HTMLElement>("[data-frame]");
      if (!track || !frameEl) return;
      if (reduce.matches || window.innerWidth < 768) {
        el.style.height = "";
        el.style.setProperty("--dist", "0px");
        return;
      }
      const dist = Math.max(0, track.scrollWidth - frameEl.clientWidth);
      el.style.setProperty("--dist", `${dist}px`);
      el.style.height = `${dist + window.innerHeight}px`;
    };

    // Progress eases towards where the page is, so a notched mouse wheel
    // (which jumps 100px at a time on Windows) still gives smooth motion.
    let target = 0;
    let current = -1;
    const read = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === "pin" || mode === "horizontal") p = -r.top / Math.max(1, r.height - vh);
      else if (mode === "exit") p = -r.top / Math.max(1, r.height);
      else p = (vh - r.top) / (vh + r.height);
      return Math.min(1, Math.max(0, p));
    };
    const tick = () => {
      frame = 0;
      target = read();
      if (steps > 0) el.dataset.step = String(Math.min(steps - 1, Math.floor(target * steps)));
      const diff = target - current;
      current = current < 0 || reduce.matches || Math.abs(diff) < 0.0008 ? target : current + diff * 0.16;
      el.style.setProperty("--p", current.toFixed(4));
      if (current !== target) frame = requestAnimationFrame(tick);
    };
    const update = tick;

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    reduce.addEventListener?.("change", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener?.("change", onResize);
    };
  }, [mode, steps]);

  return (
    <section
      ref={ref}
      aria-label={label}
      data-step={steps > 0 ? 0 : undefined}
      className={`scene scene-${mode} ${className}`}
      style={{ "--p": 0, ...style } as CSSProperties}
    >
      {children}
    </section>
  );
}
