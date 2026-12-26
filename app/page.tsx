import Link from "next/link";
import type { CSSProperties } from "react";
import { Shell } from "@/components/shell";
import { CardArt, Button, inr } from "@/components/ui";
import { SpotlightLink } from "@/components/spotlight";
import { CategoryIcon } from "@/components/icons";
import { HeroMeter } from "@/components/hero-meter";
import { ScrollScene } from "@/components/fx/scroll-scene";
import { NumberTicker } from "@/components/fx/number-ticker";
import { Particles } from "@/components/fx/particles";
import { cardRepo } from "@/lib/repo";
import { valuateCard, type SpendProfile } from "@/lib/engine";
import { CARD_CATEGORIES, type CreditCard, type SpendCategory } from "@/lib/types";

const CAT_BLURB: Record<string, string> = {
  Cashback: "Direct money back on every spend",
  Travel: "Miles, lounges and low forex",
  Fuel: "Save at the pump",
  Shopping: "Online and retail rewards",
  Premium: "Lounges, concierge, high rewards",
  Student: "Easy entry, build your score",
  Rewards: "Flexible points programmes",
  "Co-brand": "Brand-specific accelerators",
};

const VERIFIED_IDS = ["hdfc-pixel-play", "hdfc-swiggy", "airtel-axis", "axis-cashback", "scapia-axis"];
const FEATURED_IDS = ["amazon-pay-icici", "hdfc-millennia", "scapia-federal", "axis-atlas"];
const HERO_IDS = ["axis-atlas", "hdfc-swiggy", "scapia-axis"];

// The same "Everyday" split the live estimate uses, at ₹40,000 a month.
const MONTHLY = 40000;
const SPLIT: [SpendCategory, string, number][] = [
  ["groceries", "Groceries", 0.25],
  ["upi", "UPI", 0.2],
  ["bills", "Bills", 0.15],
  ["online", "Online", 0.15],
  ["dining", "Dining", 0.1],
  ["fuel", "Fuel", 0.1],
  ["other", "Other", 0.05],
];

const STATEMENT = "Every swipe should earn its keep. CreditWise works out what each card really pays you after fees, for the way you actually spend.";

const v = (o: Record<string, string | number>) => o as CSSProperties;

export default function HomePage() {
  const cards = cardRepo.all();
  const banks = cardRepo.banks();
  const byId = (id: string) => cards.find((c) => c.id === id);
  const isCard = (c: CreditCard | undefined): c is CreditCard => !!c;
  const heroCards = HERO_IDS.map(byId).filter(isCard);
  const verifiedCards = cards.filter((c) => VERIFIED_IDS.includes(c.id));
  const gallery = [...FEATURED_IDS.map(byId).filter(isCard), ...verifiedCards];
  const counts = CARD_CATEGORIES.map((cat) => ({ cat, n: cards.filter((c) => c.category === cat).length }));
  const freeCount = cards.filter((c) => c.annualFee === 0).length;

  const profile: SpendProfile = {};
  for (const [k, , share] of SPLIT) profile[k] = Math.round(MONTHLY * share);
  const ranked = cards
    .map((card) => ({ card, val: valuateCard(card, profile) }))
    .sort((a, b) => b.val.net - a.val.net)
    .slice(0, 3);
  const best = ranked[0];
  const words = STATEMENT.split(" ");
  const half = Math.ceil(banks.length / 2);

  return (
    <Shell>
      {/* ---------- Hero ---------- */}
      <ScrollScene mode="exit" label="Introduction" className="hero full-bleed relative -mt-10 overflow-hidden">
        <div className="hero-bg" aria-hidden="true">
          <svg className="spotlight" viewBox="0 0 3787 2842" fill="none" preserveAspectRatio="none">
            <g filter="url(#cw-spot)">
              <ellipse cx="1924.71" cy="273.501" rx="1924.71" ry="273.501" transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)" fill="currentColor" fillOpacity="0.2" />
            </g>
            <defs>
              <filter id="cw-spot" x="0.860352" y="0.838989" width="3785.16" height="2840.26" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="bg" />
                <feBlend mode="normal" in="SourceGraphic" in2="bg" result="shape" />
                <feGaussianBlur stdDeviation="151" result="blur" />
              </filter>
            </defs>
          </svg>
          <div className="hero-grid" />
          <Particles className="absolute inset-0" quantity={90} />
        </div>

        <div className="relative mx-auto grid min-h-[88svh] max-w-6xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[1.05fr_.95fr]">
          <div className="hero-copy relative min-w-0">
            <Link href="/methodology" className="shiny-pill inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-xs text-fg-2 backdrop-blur transition hover:text-fg">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> <span className="shiny-text">Rewards after fees, with the maths shown</span> <span aria-hidden="true">→</span>
            </Link>
            <h1 className="mt-6 text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-5xl xl:text-[4rem]">
              {"Find the card that pays you the most.".split(" ").map((w, i) => (
                <span key={i}><span className={`blur-word ${w === "pays" || w === "you" ? "text-brand" : ""}`} style={v({ "--i": i })}>{w}</span>{" "}</span>
              ))}
            </h1>
            <p className="fade-up mt-6 max-w-lg text-base leading-7 text-fg-2 md:text-lg md:leading-8" style={v({ "--d": "700ms" })}>
              Compare {cards.length} Indian credit cards, see what each one is really worth after fees, and get a shortlist built around how you actually spend.
            </p>
            <div className="fade-up mt-8 flex flex-wrap gap-3" style={v({ "--d": "850ms" })}>
              <Link href="/recommend" className="shine-btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-6 py-3 text-[15px] font-semibold text-brand-fg transition hover:-translate-y-0.5">
                Find my best card <span aria-hidden="true">→</span>
              </Link>
              <Button href="/explore" size="lg" variant="secondary">Browse all {cards.length} cards</Button>
            </div>
            <div className="fade-up mt-10 flex items-center gap-3 text-xs text-muted" style={v({ "--d": "1000ms" })}>
              <span className="scroll-cue" aria-hidden="true"><span /></span> Scroll to see how it works
            </div>
          </div>

          <div className="hero-stage relative mx-auto aspect-[1.1] w-full max-w-[340px] sm:max-w-[460px]" aria-hidden="true">
            <div className="hero-glow" />
            {heroCards.map((c, i) => (
              <div key={c.id} className="hero-card" style={v({ "--i": i })}>
                <CardArt card={c} className="aspect-[1.586] w-full" />
              </div>
            ))}
            <div className="hero-chip rounded-2xl border border-line bg-surface px-4 py-3 text-left">
              <div className="eyebrow">Top pick at {inr(MONTHLY)}/month</div>
              <div className="mt-1 font-mono text-xl font-semibold text-brand">{inr(best.val.net)}<span className="text-sm text-muted">/yr</span></div>
              <div className="text-[11px] text-muted">after fees · {best.card.name}</div>
            </div>
          </div>
        </div>
      </ScrollScene>

      {/* ---------- Numbers ---------- */}
      <section className="relative mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4" aria-label="CreditWise in numbers">
        {[
          { n: cards.length, l: "Indian credit cards compared" },
          { n: banks.length, l: "banks and issuers covered" },
          { n: freeCount, l: "cards with no annual fee" },
          { n: verifiedCards.length, l: "checked against issuer pages" },
        ].map((s) => (
          <div key={s.l} className="bg-surface px-5 py-7 md:px-7">
            <div className="text-4xl font-semibold tracking-tight md:text-5xl"><NumberTicker value={s.n} /></div>
            <div className="mt-2 text-sm text-fg-2">{s.l}</div>
          </div>
        ))}
      </section>

      {/* ---------- Banks ---------- */}
      <section className="mt-14 space-y-3" aria-label="Banks covered">
        <div className="eyebrow text-center">Cards from {banks.length} issuers</div>
        {[banks.slice(0, half), banks.slice(half)].map((row, r) => (
          <div key={r} className="marquee overflow-hidden">
            <div className={`marquee-track ${r ? "marquee-reverse" : ""}`}>
              {[...row, ...row].map((b, i) => (
                <span key={i} aria-hidden={i >= row.length} className="whitespace-nowrap rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-fg-2">{b}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ---------- Pinned story: how it works ---------- */}
      <ScrollScene mode="pin" steps={3} label="How it works" className="story full-bleed">
        <div className="story-frame">
          <div className="mx-auto grid h-full w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr]">
            <div className="min-w-0">
              <div className="eyebrow">How it works</div>
              <h2 className="mt-2 text-2xl font-semibold md:text-3xl">From confused to <span className="text-brand">confident</span> in three steps</h2>
              <div className="relative mt-8 pl-6">
                <div className="story-rail" aria-hidden="true"><span /></div>
                <ol className="space-y-6">
                  {[
                    { t: "Tell us how you spend", d: "Rough monthly numbers by category. No statements, documents or sign-up." },
                    { t: "We do the maths", d: `Rewards, caps, fee waivers and fees, worked out across all ${cards.length} cards.` },
                    { t: "See what fits", d: "A ranked shortlist with the yearly value after fees, and why each card made it." },
                  ].map((s, i) => (
                    <li key={s.t} className="story-step" data-i={i}>
                      <div className="font-mono text-xs text-muted">0{i + 1}</div>
                      <div className="mt-1 text-lg font-semibold">{s.t}</div>
                      <p className="mt-1 text-sm leading-6 text-fg-2">{s.d}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="story-panel relative min-w-0 rounded-3xl border border-line bg-surface p-6 shadow-2xl md:p-8">
              <span className="beam" aria-hidden="true" />
              <div className="story-layer" data-i={0}>
                <div className="flex items-baseline justify-between"><div className="eyebrow">Your month</div><div className="font-mono text-sm">{inr(MONTHLY)}</div></div>
                <ul className="mt-6 space-y-3">
                  {SPLIT.map(([k, label, share], i) => (
                    <li key={k} className="grid grid-cols-[72px_1fr_76px] items-center gap-3 text-sm">
                      <span className="text-fg-2">{label}</span>
                      <span className="h-2.5 overflow-hidden rounded-full bg-surface-2"><span className="spend-bar" style={v({ "--w": share / 0.25, "--i": i })} /></span>
                      <span className="text-right font-mono text-xs text-fg-2">{inr(MONTHLY * share)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="story-layer" data-i={1}>
                <div className="eyebrow">The maths for {best.card.name}</div>
                <div className="mt-6 space-y-3 font-mono text-sm md:text-base">
                  <div className="flex justify-between border-b border-line pb-3"><span className="text-pos">Rewards a year</span><span>{inr(best.val.gross)}</span></div>
                  <div className="flex justify-between border-b border-line pb-3"><span className="text-neg">Annual fee that applies</span><span>− {inr(best.val.fee)}</span></div>
                  <div className="flex justify-between pt-1 text-lg font-semibold md:text-xl"><span>Net value</span><span className="text-brand">{inr(best.val.net)}</span></div>
                </div>
                <p className="mt-6 text-xs leading-5 text-muted">Monthly caps and fee waivers are applied before anything is ranked, so a big headline rate never hides a big fee.</p>
              </div>
              <div className="story-layer" data-i={2}>
                <div className="eyebrow">Your shortlist</div>
                <ol className="mt-5 space-y-3">
                  {ranked.map((r, i) => (
                    <li key={r.card.id} className="rank-row flex items-center gap-4 rounded-2xl border border-line bg-bg/40 p-3" style={v({ "--i": i })}>
                      <span className="font-mono text-xs text-muted">{i + 1}</span>
                      <CardArt card={r.card} className="h-10 w-16 rounded-md" />
                      <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{r.card.name}</span><span className="block text-xs text-muted">{r.card.bank}</span></span>
                      <span className="font-mono text-sm text-pos">{inr(r.val.net)}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 text-xs text-muted">Everyday spending at {inr(MONTHLY)} a month. <Link href="/recommend" className="text-brand underline-offset-2 hover:underline">Try your own numbers</Link></p>
              </div>
            </div>
          </div>
        </div>
      </ScrollScene>

      {/* ---------- Statement that lights up as you scroll ---------- */}
      <ScrollScene mode="pin" label="What CreditWise is for" className="reveal full-bleed">
        <div className="reveal-frame">
          <p className="mx-auto flex max-w-4xl flex-wrap justify-center px-6 text-center text-2xl font-semibold leading-snug md:text-4xl md:leading-tight xl:text-5xl">
            {words.map((w, i) => (
              <span key={i} className="reveal-word" style={v({ "--s": i / words.length, "--n": words.length })}>{w}&nbsp;</span>
            ))}
          </p>
        </div>
      </ScrollScene>

      {/* ---------- Sideways gallery ---------- */}
      <ScrollScene mode="horizontal" label="Cards worth comparing" className="hscroll full-bleed">
        <div className="hscroll-frame" data-frame>
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="eyebrow">Worth comparing first</div>
                <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Popular picks and <span className="text-pos">issuer-checked</span> cards</h2>
              </div>
              <Link href="/explore" className="text-sm font-medium text-fg-2 hover:text-fg">All {cards.length} cards →</Link>
            </div>
          </div>
          <div className="hscroll-track mt-8 flex gap-5 px-4 sm:px-6 lg:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]" data-track>
            {gallery.map((c) => (
              <Link key={c.id} href={`/card/${c.slug}`} className="gallery-tile group w-[260px] shrink-0 rounded-3xl border border-line bg-surface p-4 transition-colors hover:border-brand/50 sm:w-[300px]">
                <div className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-2deg]"><CardArt card={c} className="aspect-[1.586] w-full" /></div>
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div><div className="font-medium">{c.name}</div><div className="text-xs text-muted">{c.bank}</div></div>
                  {VERIFIED_IDS.includes(c.id) && <span className="shrink-0 rounded-full border border-pos/30 bg-pos-soft px-2 py-0.5 text-[11px] font-medium text-pos">Checked</span>}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm">
                  <span className="text-fg-2">{c.annualFee ? inr(c.annualFee) + "/yr" : "No annual fee"}</span>
                  <span className="font-mono text-xs text-pos">{(c.baseRate * 100).toFixed(1)}%+ back</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mx-auto mt-8 w-full max-w-6xl px-4 sm:px-6"><div className="hscroll-bar"><span /></div></div>
        </div>
      </ScrollScene>

      {/* ---------- Bento ---------- */}
      <section className="after-hscroll" aria-label="Why CreditWise">
        <div className="eyebrow">Why CreditWise</div>
        <h2 className="mt-2 max-w-3xl text-2xl font-semibold md:text-3xl">Built to show the working, not hide it.</h2>
        <ScrollScene mode="view" className="bento mt-10 grid gap-4 md:grid-cols-6">
          <div className="bento-tile relative overflow-hidden rounded-3xl border border-line bg-surface p-7 md:col-span-4" style={v({ "--i": 0 })}>
            <span className="beam" aria-hidden="true" />
            <div className="eyebrow">The formula</div>
            <div className="mt-6 font-mono text-lg leading-relaxed md:text-2xl">
              <span className="text-pos">rewards</span> <span className="text-muted">+</span> <span className="text-fg">perks</span> <span className="text-muted">−</span> <span className="text-neg">fee</span> <span className="text-muted">=</span> <span className="font-semibold text-brand">net value</span>
            </div>
            <p className="mt-6 max-w-md text-sm text-fg-2">Every card is scored the same way, and the methodology page shows each step.</p>
            <Link href="/methodology" className="mt-6 inline-block text-sm font-medium text-brand">Read the methodology →</Link>
          </div>
          <div className="bento-tile rounded-3xl border border-line bg-surface p-7 md:col-span-2" style={v({ "--i": 1 })}>
            <div className="eyebrow">Independent</div>
            <div className="mt-6 text-5xl font-semibold tracking-tight">0</div>
            <div className="mt-2 text-sm text-fg-2">affiliate links. Bank links go to the issuer&apos;s own page, and no card is ranked higher for payment.</div>
          </div>
          <div className="bento-tile rounded-3xl border border-line bg-surface p-7 md:col-span-3" style={v({ "--i": 2 })}>
            <div className="eyebrow">Explainable</div>
            <div className="mt-6 text-2xl font-semibold tracking-tight">Every pick has reasons</div>
            <div className="mt-2 text-sm text-fg-2">The advisor uses plain rules, not a black box, so you can see why a card made the list.</div>
          </div>
          <div className="bento-tile rounded-3xl border border-line bg-surface p-7 md:col-span-3" style={v({ "--i": 3 })}>
            <div className="eyebrow">Checked</div>
            <div className="mt-6 text-2xl font-semibold tracking-tight">{verifiedCards.length} cards checked against issuer pages</div>
            <div className="mt-2 text-sm text-fg-2">Core fees and benefits confirmed on the bank&apos;s own page, with the date shown on each card.</div>
          </div>
        </ScrollScene>
      </section>

      {/* ---------- Try it ---------- */}
      <section className="mt-28 grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]" aria-label="Try the live estimate">
        <div>
          <div className="eyebrow">Try it</div>
          <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Drag the slider and watch the ranking change</h2>
          <p className="mt-3 max-w-md text-fg-2">Pick a spending style and a monthly amount. The top three cards update as you move, using the same rules as the full recommender.</p>
          <div className="mt-6"><Button href="/recommend">Get a full shortlist →</Button></div>
        </div>
        <HeroMeter cards={cards} />
      </section>

      {/* ---------- Browse by goal ---------- */}
      <section className="mt-28" aria-label="Browse by goal">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow">Browse by goal</div>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">What are you looking for?</h2>
          </div>
          <Link href="/explore" className="text-sm font-medium text-fg-2 transition hover:text-fg">View all cards →</Link>
        </div>
        <ScrollScene mode="view" className="goals mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {counts.map(({ cat, n }, i) => (
            <SpotlightLink key={cat} href={`/explore?category=${encodeURIComponent(cat)}`} className="goal-tile group block rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand/50">
              <span className="goal-in block" style={v({ "--i": i })}>
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-soft text-brand transition-transform duration-300 group-hover:scale-110"><CategoryIcon name={cat} /></span>
                <span className="mt-5 block font-medium">{cat}</span>
                <span className="mt-1 block text-xs leading-5 text-muted">{CAT_BLURB[cat]}</span>
                <span className="mt-4 block font-mono text-xs text-fg-2">{String(n).padStart(2, "0")} cards <span className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
              </span>
            </SpotlightLink>
          ))}
        </ScrollScene>
      </section>

      {/* ---------- Closing call to action ---------- */}
      <ScrollScene mode="view" label="Get started" className="cta relative mt-28 overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-16 text-center md:py-24">
        <div className="cta-light" aria-hidden="true" />
        <Particles className="absolute inset-0" quantity={50} />
        <div className="relative">
          <h2 className="text-3xl font-semibold md:text-4xl">Your best card is <span className="text-brand">a few numbers away.</span></h2>
          <p className="mx-auto mt-4 max-w-md text-fg-2">Tell CreditWise roughly how you spend and get a ranked shortlist in minutes.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/recommend" className="shine-btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-6 py-3 text-[15px] font-semibold text-brand-fg transition hover:-translate-y-0.5">Find my best card <span aria-hidden="true">→</span></Link>
            <Button href="/methodology" size="lg" variant="secondary">How we calculate</Button>
          </div>
        </div>
      </ScrollScene>
    </Shell>
  );
}
