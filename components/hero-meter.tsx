"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CreditCard, SpendCategory } from "@/lib/types";
import { valuateCard, inr } from "@/lib/engine";
import { CardArt } from "./ui";
import { TiltCard } from "./tilt-card";

type Profile = Partial<Record<SpendCategory, number>>;

// How a month's spending is split for each style (shares add up to 1).
const STYLES: Record<string, { label: string; split: Profile }> = {
  everyday: { label: "Everyday", split: { groceries: 0.25, upi: 0.2, bills: 0.15, online: 0.15, dining: 0.1, fuel: 0.1, other: 0.05 } },
  online: { label: "Online shopper", split: { online: 0.45, dining: 0.15, groceries: 0.15, bills: 0.1, upi: 0.1, other: 0.05 } },
  foodie: { label: "Foodie", split: { dining: 0.4, groceries: 0.2, online: 0.15, upi: 0.1, bills: 0.1, other: 0.05 } },
  traveller: { label: "Traveller", split: { travel: 0.35, international: 0.15, dining: 0.15, online: 0.15, bills: 0.1, other: 0.1 } },
};

export function HeroMeter({ cards }: { cards: CreditCard[] }) {
  const [monthly, setMonthly] = useState(40000);
  const [style, setStyle] = useState<keyof typeof STYLES>("everyday");

  const ranked = useMemo(() => {
    const profile: Profile = {};
    for (const [k, share] of Object.entries(STYLES[style].split)) profile[k as SpendCategory] = Math.round(monthly * (share ?? 0));
    return cards
      .map((c) => ({ card: c, v: valuateCard(c, profile) }))
      .sort((a, b) => b.v.net - a.v.net)
      .slice(0, 3);
  }, [cards, monthly, style]);

  const top = ranked[0];

  return (
    <div className="border-anim relative rounded-[28px] p-px">
      <div className="relative rounded-[27px] bg-surface/90 p-5 backdrop-blur-xl sm:p-6">
        <div className="flex items-center justify-between">
          <div className="eyebrow">Live estimate</div>
          <div className="flex items-center gap-1.5 text-[11px] text-muted"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" /> Updates as you drag</div>
        </div>

        <div className="mt-5 grid items-center gap-5 sm:grid-cols-[1fr_auto]">
          <div>
            <div className="text-sm text-fg-2">Best card for you could earn</div>
            <div className="mt-1 text-4xl font-semibold tabular tracking-tight sm:text-5xl">
              <span className="text-gradient">{inr(Math.max(0, top?.v.net ?? 0))}</span><span className="text-lg text-muted">/yr</span>
            </div>
            <div className="mt-1 text-xs text-muted">after fees, with {top?.card.name} ({top?.card.bank})</div>
          </div>
          {top && (
            <TiltCard className="mx-auto w-48 sm:w-44">
              <Link href={`/card/${top.card.slug}`} aria-label={`${top.card.name} details`}><CardArt card={top.card} className="aspect-[1.586] w-full" /></Link>
            </TiltCard>
          )}
        </div>

        <label className="mt-6 block">
          <div className="flex items-baseline justify-between text-sm"><span className="text-fg-2">Monthly card spend</span><span className="font-mono font-medium tabular">{inr(monthly)}</span></div>
          <input type="range" min={10000} max={200000} step={5000} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="range mt-3 w-full" aria-label="Monthly card spend" />
        </label>

        <div className="mt-5 flex flex-wrap gap-2" role="radiogroup" aria-label="Spending style">
          {Object.entries(STYLES).map(([k, s]) => (
            <button key={k} role="radio" aria-checked={style === k} onClick={() => setStyle(k)} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${style === k ? "border-brand bg-brand text-brand-fg" : "border-line text-fg-2 hover:text-fg"}`}>{s.label}</button>
          ))}
        </div>

        <ol className="mt-5 space-y-2 border-t border-line pt-4">
          {ranked.map((r, i) => (
            <li key={r.card.id}>
              <Link href={`/card/${r.card.slug}`} className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-surface-2">
                <span className="w-4 font-mono text-xs text-muted">{i + 1}</span>
                <CardArt card={r.card} className="h-7 w-11 rounded-md" />
                <span className="min-w-0 flex-1 truncate text-sm">{r.card.name} <span className="text-muted">· {r.card.bank}</span></span>
                <span className="font-mono text-sm tabular text-pos">{inr(r.v.net)}</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[11px] leading-4 text-muted">Estimate from the <Link href="/methodology" className="underline decoration-line underline-offset-2 hover:text-fg-2">published rules</Link>. Eligibility isn&apos;t checked here; the recommender does that.</p>
      </div>
    </div>
  );
}
