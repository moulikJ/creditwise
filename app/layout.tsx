import type { Metadata } from "next";
import "./globals.css";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeScript } from "@/components/theme-script";
import { CARD_COUNT } from "@/lib/repo";

const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "CreditWise — Find the right credit card",
    template: "%s · CreditWise",
  },
  description:
    "Discover, compare and evaluate Indian credit cards based on how you actually spend. Reward calculator, side-by-side comparison, and a personalised recommendation engine.",
  keywords: ["credit cards india","credit card comparison","reward calculator","best credit card","cashback cards","travel credit cards"],
  openGraph: {
    title: "CreditWise — Find the right credit card",
    description: `Compare ${CARD_COUNT} Indian credit cards, calculate real rewards, and get personalised recommendations.`,
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark h-full antialiased ${plex.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head><ThemeScript /></head>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
