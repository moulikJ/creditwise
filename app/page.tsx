import Link from "next/link";
import type { CSSProperties } from "react";
import { Shell } from "@/components/shell";
import { CardArt, Button, inr } from "@/components/ui";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SpotlightLink } from "@/components/spotlight";
import { CategoryIcon } from "@/components/icons";
import { HeroMeter } from "@/components/hero-meter";
import { cardRepo } from "@/lib/repo";
import { CARD_CATEGORIES } from "@/lib/types";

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

export default function HomePage() {
  const cards = cardRepo.all();
  const banks = cardRepo.banks();
  const featured = cards.filter((c) => ["amazon-pay-icici", "hdfc-millennia", "scapia-federal", "axis-atlas"].includes(c.id));
  const verifiedCards = cards.filter((c) => VERIFIED_IDS.includes(c.id));
  const counts = CARD_CATEGORIES.map((cat) => ({ cat, n: cards.filter((c) => c.category === cat).length }));
  const freeCount = cards.filter((c) => c.annualFee === 0).length;

  return (
    <Shell>
      {/* Hero */}
      <section className="hero-section relative grid items-center gap-12 pb-10 pt-6 lg:grid-cols-[1.1fr_.9fr] lg:gap-16 md:pt-16">
        <ScrollReveal className="relative min-w-0">
          <Link href="/methodology" className="glass inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-fg-2 transition hover:text-fg">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" /> Rewards after fees, with the maths shown <span aria-hidden="true">→</span>
          </Link>
          <h1 className="mt-6 text-[2.6rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-7xl xl:text-[5.75rem]">
            <span className="hero-line"><span>Find the card</span></span>
            <span className="hero-line"><span>that <span className="serif-accent text-gradient pr-1">pays you</span></span></span>
            <span className="hero-line"><span>the most.</span></span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-fg-2 md:text-lg md:leading-8">
            Compare {cards.length} Indian credit cards, see what each one is really worth after fees, and get a shortlist built around how you actually spend.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/recommend" size="lg">Find my best card →</Button>
            <Button href="/explore" size="lg" variant="secondary">Browse all {cards.length} cards</Button>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
            <div><dt className="eyebrow">Cards</dt><dd className="mt-1 text-2xl font-semibold tabular">{cards.length}</dd></div>
            <div><dt className="eyebrow">Banks</dt><dd className="mt-1 text-2xl font-semibold tabular">{banks.length}</dd></div>
            <div><dt className="eyebrow">No fee</dt><dd className="mt-1 text-2xl font-semibold tabular">{freeCount}</dd></div>
          </dl>
        </ScrollReveal>

        <div className="relative min-w-0">
          <div className="pointer-events-none absolute -inset-10 rounded-full bg-brand opacity-20 blur-[100px]" />
          <HeroMeter cards={cards} />
        </div>
      </section>

      {/* Banks covered */}
      <section className="mt-6" aria-label="Banks covered">
        <div className="eyebrow text-center">Cards from {banks.length} issuers</div>
        <div className="marquee mt-5 overflow-hidden">
          <div className="marquee-track text-sm font-medium text-fg-2">
            {[...banks, ...banks].map((b, i) => <span key={i} className="whitespace-nowrap" aria-hidden={i >= banks.length}>{b}</span>)}
          </div>
        </div>
      </section>

      {/* Categories */}
      <ScrollReveal>
        <section className="mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="eyebrow">Browse by goal</div>
              <h2 className="mt-2 text-3xl font-semibold md:text-4xl">What are you <span className="serif-accent">looking for?</span></h2>
            </div>
            <Link href="/explore" className="text-sm font-medium text-fg-2 transition hover:text-fg">View all cards →</Link>
          </div>
          <div className="scroll-pop-grid mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {counts.map(({ cat, n }) => (
              <SpotlightLink key={cat} href={`/explore?category=${encodeURIComponent(cat)}`} className="group rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-brand/50">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-soft text-brand transition-transform duration-300 group-hover:scale-110"><CategoryIcon name={cat} /></div>
                <div className="mt-5 font-medium">{cat}</div>
                <div className="mt-1 text-xs leading-5 text-muted">{CAT_BLURB[cat]}</div>
                <div className="mt-4 font-mono text-xs text-fg-2">{String(n).padStart(2, "0")} cards <span className="inline-block transition-transform group-hover:translate-x-1">→</span></div>
              </SpotlightLink>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* How it works: cards stack as you scroll */}
      <section className="mt-32">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <div className="eyebrow">Three steps, not three hours</div>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.035em] md:text-6xl">From confused to <span className="serif-accent text-gradient">confident.</span></h2>
            <p className="mt-4 max-w-sm text-fg-2">You don&apos;t need to understand every credit-card term before choosing one.</p>
            <div className="mt-8"><Button href="/recommend">Try the recommender →</Button></div>
          </div>
          <div className="space-y-6">
            {[
              { step: "01", title: "Tell us how you spend", body: "Add rough monthly numbers by category. No bank statements, no documents, no sign-up needed.", tag: "About a minute" },
              { step: "02", title: "We do the maths", body: "Every card's rewards, monthly caps, fee waivers and your preferences, worked out with rules you can read.", tag: `${cards.length} cards compared` },
              { step: "03", title: "See what fits", body: "A ranked shortlist with the yearly value after fees and the reasons each card made the cut.", tag: "Reasons included" },
            ].map((x, i) => (
              <div key={x.step} className="stack-card overflow-hidden rounded-3xl border border-line bg-surface p-7 shadow-[0_-20px_60px_-30px_rgb(0_0_0/0.7)] md:p-9" style={{ "--n": i } as CSSProperties}>
                <div className="flex items-start justify-between gap-6">
                  <div className="numeral">{x.step}</div>
                  <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-fg-2">{x.tag}</span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight md:text-3xl">{x.title}</h3>
                <p className="mt-3 max-w-md text-fg-2">{x.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why it's different: bento */}
      <ScrollReveal>
        <section className="mt-32">
          <div className="eyebrow">Why CreditWise</div>
          <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-[-0.035em] md:text-6xl">Built to show the working, <span className="serif-accent">not hide it.</span></h2>
          <div className="scroll-pop-grid mt-10 grid gap-4 md:grid-cols-6">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-7 md:col-span-4">
              <div className="eyebrow">The formula</div>
              <div className="mt-6 font-mono text-xl leading-relaxed md:text-3xl">
                <span className="text-pos">rewards</span> <span className="text-muted">+</span> <span className="text-brand">perks</span> <span className="text-muted">−</span> <span className="text-neg">fee</span> <span className="text-muted">=</span> <span className="text-gradient font-semibold">net value</span>
              </div>
              <p className="mt-6 max-w-md text-sm text-fg-2">Caps and fee waivers are applied before anything is ranked, so a big headline rate never hides a big fee.</p>
              <Link href="/methodology" className="mt-6 inline-block text-sm font-medium text-brand">Read the methodology →</Link>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-7 md:col-span-2">
              <div className="eyebrow">Coverage</div>
              <div className="mt-6 text-7xl font-semibold tracking-[-0.05em] tabular">{cards.length}</div>
              <div className="mt-2 text-sm text-fg-2">cards from {banks.length} issuers, {freeCount} with no annual fee</div>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-7 md:col-span-2">
              <div className="eyebrow">Independent</div>
              <div className="mt-6 text-3xl font-semibold tracking-tight">0 affiliate links</div>
              <div className="mt-2 text-sm text-fg-2">Bank links go to the issuer&apos;s own page. No card is ranked higher for payment.</div>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-7 md:col-span-2">
              <div className="eyebrow">Explainable</div>
              <div className="mt-6 text-3xl font-semibold tracking-tight">Every pick has reasons</div>
              <div className="mt-2 text-sm text-fg-2">The advisor uses plain keyword rules, not a black box, so you can see why.</div>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-7 md:col-span-2">
              <div className="eyebrow">Checked</div>
              <div className="mt-6 text-3xl font-semibold tracking-tight">{verifiedCards.length} issuer-checked</div>
              <div className="mt-2 text-sm text-fg-2">Core fees and benefits confirmed against the bank&apos;s own page, with the date shown.</div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Statement */}
      <section className="my-32 overflow-hidden text-center md:my-44" aria-label="CreditWise promise">
        <p className="statement text-5xl font-semibold leading-[1.02] md:text-8xl">
          Every swipe should<br /><span className="serif-accent text-gradient">earn its keep.</span>
        </p>
        <p className="mx-auto mt-6 max-w-md text-sm text-fg-2 md:text-base">Rewards after fees, worked out for how you actually spend.</p>
      </section>

      {/* Popular */}
      <ScrollReveal>
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="eyebrow">Popular starting points</div>
              <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Worth comparing <span className="serif-accent">first</span></h2>
            </div>
            <Link href="/explore" className="text-sm font-medium text-fg-2 transition hover:text-fg">See all →</Link>
          </div>
          <div className="scroll-pop-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((c) => (
              <Link key={c.id} href={`/card/${c.slug}`} className="group rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-brand/50">
                <div className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-1.5deg]"><CardArt card={c} className="aspect-[1.586] w-full" /></div>
                <div className="mt-4 font-medium">{c.name}</div>
                <div className="text-xs text-muted">{c.bank}</div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm">
                  <span className="text-fg-2">{c.annualFee ? inr(c.annualFee) + "/yr" : "Free"}</span>
                  <span className="font-mono text-xs font-medium text-pos">{(c.baseRate * 100).toFixed(1)}%+ back</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Issuer checked */}
      <ScrollReveal>
        <section className="relative mt-28 overflow-hidden rounded-3xl border border-line bg-surface p-6 md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent opacity-10 blur-[80px]" />
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-pos/30 bg-pos-soft px-3 py-1 text-xs font-medium text-pos"><span className="h-1.5 w-1.5 rounded-full bg-pos" /> Issuer-source checked</div>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">{verifiedCards.length} cards checked against <span className="serif-accent">issuer pages</span></h2>
              <p className="mt-2 max-w-2xl text-sm text-fg-2">Benefits and fees below were checked against issuer sources on September 15, 2026. Terms can change, so each card keeps its issuer source for checking the latest details.</p>
            </div>
            <Link href="/explore" className="text-sm font-medium text-fg-2 transition hover:text-fg">Explore all {cards.length} cards →</Link>
          </div>
          <div className="scroll-pop-grid relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {verifiedCards.map((c) => (
              <Link key={c.id} href={`/card/${c.slug}`} className="group rounded-2xl border border-line bg-bg/40 p-3 transition-colors hover:border-brand/50">
                <div className="transition-transform duration-500 group-hover:-translate-y-1"><CardArt card={c} className="aspect-[1.586] w-full" /></div>
                <div className="mt-3 text-sm font-semibold">{c.name}</div>
                <div className="text-xs text-muted">{c.bank}</div>
                <div className="mt-3 flex items-center justify-between text-xs"><span className="text-fg-2">{c.annualFee ? inr(c.annualFee) + "/yr" : "Lifetime free"}</span><span className="text-pos">✓ Checked</span></div>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Tools */}
      <ScrollReveal>
        <section className="mt-28">
          <div className="eyebrow">Not sure where to start?</div>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Pick the tool for <span className="serif-accent">what you know</span></h2>
          <div className="scroll-pop-grid mt-8 grid gap-4 md:grid-cols-3">
            {[
              { t: "I want a recommendation", d: "Enter your monthly spending and get ranked cards with reasons.", href: "/recommend", c: "Start here" },
              { t: "I have 2–3 cards in mind", d: "Put them side by side and compare fees, rewards and perks.", href: "/compare", c: "Compare cards" },
              { t: "I want to understand credit cards", d: "Plain-English guides on scores, fees, rewards and common mistakes.", href: "/learn", c: "Learn the basics" },
            ].map((x) => (
              <SpotlightLink key={x.href} href={x.href} className="group flex min-h-48 flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand/50">
                <div className="text-lg font-medium">{x.t}</div>
                <div className="mt-2 text-sm leading-6 text-fg-2">{x.d}</div>
                <div className="mt-auto pt-6 text-sm font-medium text-brand">{x.c} <span className="inline-block transition-transform group-hover:translate-x-1">→</span></div>
              </SpotlightLink>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Closing call to action */}
      <ScrollReveal>
        <section className="ring-glow relative mt-28 overflow-hidden rounded-3xl bg-surface px-6 py-14 text-center md:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,color-mix(in_oklab,var(--color-brand)_25%,transparent),transparent_70%)]" />
          <div className="relative">
            <h2 className="text-4xl font-semibold md:text-6xl">Your best card is <span className="serif-accent text-gradient">a few numbers away.</span></h2>
            <p className="mx-auto mt-4 max-w-md text-fg-2">Tell CreditWise roughly how you spend and get a ranked shortlist in minutes.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button href="/recommend" size="lg">Find my best card →</Button>
              <Button href="/methodology" size="lg" variant="secondary">How we calculate</Button>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </Shell>
  );
}
