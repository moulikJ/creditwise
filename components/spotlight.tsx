"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

/** A link tile with a soft light that follows the pointer. */
export function SpotlightLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  function onMove(e: MouseEvent<HTMLAnchorElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return <Link href={href} onMouseMove={onMove} className={`spot ${className}`}>{children}</Link>;
}
