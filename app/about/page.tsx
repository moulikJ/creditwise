import Link from "next/link";
import { InfoPage, InfoSection } from "@/components/info-page";
import { CARD_COUNT } from "@/lib/repo";

export const metadata = {
  title: "About",
  description: "Who built CreditWise and why.",
};

// Add the full LinkedIn profile URL here to show a LinkedIn link on this page.
const LINKEDIN_URL = "https://www.linkedin.com/in/moulik-jindal/";

export default function AboutPage() {
  return (
    <InfoPage
      eyebrow="About"
      title="Built by Moulik Jindal"
      intro="CreditWise is an independent project that helps people in India pick a credit card based on how they actually spend, with the maths shown."
    >
      <InfoSection title="About me">
        <p>I&rsquo;m Moulik Jindal, a BBA graduate from Netaji Subhas University of Technology (NSUT), Delhi, and a CFA Level I candidate. I work in project management and like building tools that turn messy financial choices into clear decisions.</p>
        {LINKEDIN_URL && (
          <p>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:underline">Connect with me on LinkedIn →</a>
          </p>
        )}
      </InfoSection>

      <InfoSection title="Why CreditWise">
        <p>Most card comparison sites list features. Few tell you what a card is worth to you after fees. CreditWise compares {CARD_COUNT} Indian credit cards, works out the yearly rewards for your spending, subtracts the fee when it applies, and explains why each card is recommended.</p>
        <p>It covers the full product: card discovery and filters, side-by-side comparison, a reward calculator, a recommendation engine, a keyword-based advisor chat, saved cards, an education hub and an analytics dashboard.</p>
      </InfoSection>

      <InfoSection title="How it's built">
        <p>Next.js and React with TypeScript, Tailwind CSS, Recharts for charts and Zod for input checks, hosted on Vercel. The scoring rules are on the <Link href="/methodology" className="text-brand hover:underline">Methodology</Link> page.</p>
      </InfoSection>

      <InfoSection title="Independence">
        <p>CreditWise has no affiliate or referral links. Bank links go straight to the issuer&rsquo;s own page, and rankings come only from the rules on the Methodology page.</p>
      </InfoSection>
    </InfoPage>
  );
}
