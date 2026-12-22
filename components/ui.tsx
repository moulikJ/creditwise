import Link from "next/link";
import { CreditCard } from "@/lib/types";

export function Badge({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "brand" | "pos" | "warn" }) {
  const tones: Record<string, string> = {
    default: "bg-surface-2 text-fg-2",
    brand: "bg-brand-soft text-brand",
    pos: "bg-pos-soft text-pos",
    warn: "bg-surface-2 text-warn",
  };
  return <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-surface ${className}`}>{children}</div>;
}

export function CardArt({ card, className = "" }: { card: CreditCard; className?: string }) {
  const network = card.network?.[0];
  return (
    <div
      className={`card-art relative shrink-0 overflow-hidden text-white ${className}`}
      style={{ background: `linear-gradient(135deg, ${shade(card.color, 8)} 0%, ${card.color} 45%, ${shade(card.color, -32)} 100%)` }}
    >
      <div className="relative flex h-full flex-col justify-between p-[9%]">
        <div className="flex items-start justify-between">
          <div className="ca-text text-[clamp(6px,0.9vw,10px)] font-medium uppercase tracking-[0.12em] opacity-80">{card.bank}</div>
          <div className="chip h-[18%] min-h-2 w-[14%] min-w-3" />
        </div>
        <div className="ca-text flex items-end justify-between gap-2 leading-tight">
          <div className="text-[clamp(8px,1.2vw,13px)] font-semibold tracking-tight">{card.name}</div>
          {network && <div className="text-[clamp(6px,0.8vw,9px)] font-semibold uppercase italic tracking-wide opacity-80">{network}</div>}
        </div>
      </div>
    </div>
  );
}

export function shade(hex: string, pct: number): string {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v: number) => Math.max(0, Math.min(255, v));
  const r = clamp((n >> 16) + Math.round(2.55 * pct));
  const g = clamp(((n >> 8) & 0xff) + Math.round(2.55 * pct));
  const b = clamp((n & 0xff) + Math.round(2.55 * pct));
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
}

export function Button({
  children, href, onClick, variant = "primary", size = "md", type, disabled, className = "",
}: {
  children: React.ReactNode; href?: string; onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost"; size?: "sm" | "md" | "lg";
  type?: "button" | "submit"; disabled?: boolean; className?: string;
}) {
  const v: Record<string, string> = {
    primary: "btn-glow bg-brand text-brand-fg hover:brightness-110",
    secondary: "glass border border-line text-fg hover:border-fg-2/40",
    ghost: "text-fg-2 hover:text-fg hover:bg-surface-2",
  };
  const s: Record<string, string> = { sm: "px-3.5 py-1.5 text-sm", md: "px-4.5 py-2 text-sm", lg: "px-6 py-3 text-[15px]" };
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed ${v[variant]} ${s[size]} ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={cls}>{children}</button>;
}

export function Stat({ label, value, tone = "default", sub }: { label: string; value: string; tone?: "default" | "pos" | "warn" | "brand"; sub?: string }) {
  const c: Record<string, string> = { default: "text-fg", pos: "text-pos", warn: "text-warn", brand: "text-brand" };
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="eyebrow">{label}</div>
      <div className={`mt-1 text-2xl font-semibold tabular ${c[tone]}`}>{value}</div>
      {sub && <div className="mt-0.5 text-xs text-muted">{sub}</div>}
    </div>
  );
}

export function inr(n: number): string {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}
