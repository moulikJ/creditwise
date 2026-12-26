"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/explore", label: "Explore" },
  { href: "/compare", label: "Compare" },
  { href: "/recommend", label: "Recommend" },
  { href: "/learn", label: "Learn" },
];

export function Header({ user }: { user: { name: string; role: string } | null }) {
  const path = usePathname();
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  function toggleTheme() {
    const el = document.documentElement;
    const next = !el.classList.contains("dark");
    el.classList.toggle("dark", next);
    localStorage.setItem("cw-theme", next ? "dark" : "light");
    setDark(next);
  }
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="glass mx-auto flex h-14 max-w-6xl items-center gap-3 rounded-full border border-line pl-3 pr-2 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.6)]">
        <Link href="/" aria-label="CreditWise home" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-sm font-bold text-brand-fg">C</span>
          <span className="text-[15px] tracking-tight">CreditWise</span>
        </Link>
        <nav className="ml-4 hidden items-center gap-0.5 md:flex" aria-label="Primary navigation">
          {NAV.map((n) => {
            const active = path === n.href || path.startsWith(n.href + "/");
            return <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined} className={`rounded-full px-3.5 py-1.5 text-sm transition ${active ? "bg-surface-2 text-fg font-medium" : "text-fg-2 hover:text-fg"}`}>{n.label}</Link>;
          })}
        </nav>
        <Link href="/about" className="ml-auto hidden text-xs text-muted transition hover:text-fg lg:inline">by <span className="font-medium text-fg-2">Moulik Jindal</span></Link>
        <div className="ml-auto flex items-center gap-1 lg:ml-3">
          <button onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-fg-2 transition hover:bg-surface-2 hover:text-fg">{dark ? (
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></svg>
          ) : (
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
          )}</button>
          {user ? <Link href="/account" className="shrink-0 rounded-full px-3 py-1.5 text-sm text-fg-2 hover:bg-surface-2 hover:text-fg">{user.role === "admin" ? "Admin" : user.name.split(" ")[0]}</Link> : <Link href="/login" className="hidden shrink-0 rounded-full px-3 py-1.5 text-sm text-fg-2 transition hover:text-fg sm:inline">Sign in</Link>}
          <Link href="/recommend" className="btn-glow shrink-0 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-fg transition hover:brightness-110">Find my card</Link>
        </div>
      </div>
      <nav className="mx-auto mt-2 flex max-w-6xl gap-1 overflow-x-auto md:hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Mobile navigation">
        {NAV.map((n) => { const active = path === n.href || path.startsWith(n.href + "/"); return <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined} className={`glass shrink-0 rounded-full border border-line px-4 py-1.5 text-sm transition ${active ? "text-fg font-medium" : "text-fg-2"}`}>{n.label}</Link>; })}
        {!user && <Link href="/login" className="glass shrink-0 rounded-full border border-line px-4 py-1.5 text-sm text-fg-2">Sign in</Link>}
      </nav>
    </header>
  );
}
