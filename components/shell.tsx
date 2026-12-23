import Link from "next/link";
import { Header } from "./header";
import { getCurrentUser } from "@/lib/auth";
import { SmoothScroll } from "./smooth-scroll";

export async function Shell({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <div className="backdrop" aria-hidden="true"><div className="grain" /></div>
      <SmoothScroll />
      <Header user={user ? { name: user.name, role: user.role } : null} />
      <main className="page-enter relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">{children}</main>
      <footer className="relative z-10 mt-24 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="text-lg font-semibold tracking-tight">CreditWise</Link>
            <p className="mt-2 max-w-sm text-sm leading-6 text-fg-2">An independent tool for comparing Indian credit cards, with the maths shown.</p>
            <p className="mt-4 text-xs text-muted">Built by <Link href="/about" className="text-fg-2 hover:text-fg">Moulik Jindal</Link></p>
          </div>
          <div>
            <div className="eyebrow">Product</div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-fg-2">
              <Link href="/explore" className="hover:text-fg">Explore cards</Link>
              <Link href="/compare" className="hover:text-fg">Compare</Link>
              <Link href="/recommend" className="hover:text-fg">Recommend</Link>
              <Link href="/calculator" className="hover:text-fg">Reward calculator</Link>
              <Link href="/learn" className="hover:text-fg">Learn</Link>
            </div>
          </div>
          <div>
            <div className="eyebrow">Company</div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-fg-2">
              <Link href="/methodology" className="hover:text-fg">Methodology</Link>
              <Link href="/about" className="hover:text-fg">About</Link>
              <Link href="/privacy" className="hover:text-fg">Privacy</Link>
              <Link href="/terms" className="hover:text-fg">Terms</Link>
            </div>
          </div>
        </div>
        <div className="overflow-hidden px-4 sm:px-6">
          <div aria-hidden="true" className="mx-auto max-w-6xl select-none text-[18vw] font-semibold leading-[0.8] tracking-[-0.06em] text-fg/[0.04] md:text-[11rem]">CreditWise</div>
        </div>
        <div className="border-t border-line px-4 py-4 text-center text-[11px] leading-5 text-muted sm:px-6">Educational tool, not financial advice. No affiliate links; rankings follow the published methodology. Card terms and reward rates can change; check the issuer&apos;s current terms before applying.</div>
      </footer>
    </div>
  );
}
