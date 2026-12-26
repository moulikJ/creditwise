"use client";

// Drifting particles that lean towards the pointer.
// Adapted from Magic UI's Particles component (MIT, magicui.design).
import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; tx: number; ty: number; size: number; alpha: number; target: number; dx: number; dy: number; mag: number };

export function Particles({ className = "", quantity = 80, color = "#f59e0b", staticity = 50, ease = 50 }: { className?: string; quantity?: number; color?: string; staticity?: number; ease?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current;
    const cv = canvas.current;
    if (!box || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = window.devicePixelRatio || 1;
    const hex = color.replace("#", "");
    const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
    let w = 0, h = 0, raf = 0;
    const mouse = { x: 0, y: 0 };
    let dots: Dot[] = [];

    const make = (): Dot => ({
      x: Math.random() * w, y: Math.random() * h, tx: 0, ty: 0,
      size: Math.floor(Math.random() * 2) + 0.5, alpha: reduce ? 0.4 : 0,
      target: Math.random() * 0.6 + 0.1,
      dx: (Math.random() - 0.5) * 0.15, dy: (Math.random() - 0.5) * 0.15,
      mag: 0.1 + Math.random() * 4,
    });
    const init = () => {
      w = box.offsetWidth; h = box.offsetHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = `${w}px`; cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = w < 640 ? Math.round(quantity * 0.35) : quantity;
      dots = Array.from({ length: n }, make);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        ctx.beginPath();
        ctx.arc(d.x + d.tx, d.y + d.ty, d.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${d.alpha})`;
        ctx.fill();
      }
    };
    const step = () => {
      dots.forEach((d, i) => {
        const edge = Math.min(d.x + d.tx, w - d.x - d.tx, d.y + d.ty, h - d.y - d.ty);
        const k = Math.max(0, Math.min(1, edge / 20));
        d.alpha = k >= 1 ? Math.min(d.target, d.alpha + 0.02) : d.target * k;
        d.x += d.dx; d.y += d.dy;
        d.tx += (mouse.x / (staticity / d.mag) - d.tx) / ease;
        d.ty += (mouse.y / (staticity / d.mag) - d.ty) / ease;
        if (d.x < -10 || d.x > w + 10 || d.y < -10 || d.y > h + 10) dots[i] = make();
      });
      draw();
      if (visible) raf = requestAnimationFrame(step);
    };
    const onMove = (e: MouseEvent) => {
      const r = cv.getBoundingClientRect();
      const x = e.clientX - r.left - w / 2, y = e.clientY - r.top - h / 2;
      if (Math.abs(x) < w / 2 && Math.abs(y) < h / 2) { mouse.x = x; mouse.y = y; }
    };
    const onResize = () => { init(); if (reduce) draw(); };

    init();
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(step);
    });
    io.observe(box);
    if (reduce) draw();
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [quantity, color, staticity, ease]);

  return <div ref={wrap} aria-hidden="true" className={`pointer-events-none ${className}`}><canvas ref={canvas} className="block h-full w-full" /></div>;
}
