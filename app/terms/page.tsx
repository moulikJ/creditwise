import Link from "next/link";
import { InfoPage, InfoSection } from "@/components/info-page";

export const metadata = {
  title: "Terms",
  description: "Terms of use and disclosures for CreditWise.",
};

export default function TermsPage() {
  return (
    <InfoPage eyebrow="Terms" title="Terms of use and disclosures" updated="22 December 2026">
      <InfoSection title="No affiliate links">
        <p>CreditWise has no affiliate or referral links and earns nothing when you apply for a card. Links to banks go to the issuer&rsquo;s own page, and no card is ranked higher for payment. Rankings follow the rules on the <Link href="/methodology" className="text-brand hover:underline">Methodology</Link> page.</p>
      </InfoSection>

      <InfoSection title="Educational use, not financial advice">
        <p>CreditWise is an educational decision-support tool. It is not financial, credit or investment advice, and it is not run by or connected to any bank or card issuer. Card names and bank names belong to their owners.</p>
      </InfoSection>

      <InfoSection title="Accuracy">
        <p>Card details are gathered with care, but fees, reward rates, caps and eligibility rules change, and many figures are approximations. Cards marked &ldquo;Issuer checked&rdquo; were confirmed on the date shown; others are indicative. Always confirm the current terms on the issuer&rsquo;s site before you apply. Calculated values are estimates based on the spending you enter.</p>
      </InfoSection>

      <InfoSection title="Using the site">
        <p>You&rsquo;re welcome to use CreditWise for personal research. Please don&rsquo;t misuse it, for example by trying to break into accounts, overload the service or scrape it at scale. Accounts are for demonstration and may be reset at any time.</p>
      </InfoSection>

      <InfoSection title="Limitation">
        <p>CreditWise is provided as is. To the extent the law allows, its creator isn&rsquo;t responsible for decisions or losses that come from relying on it.</p>
      </InfoSection>

      <InfoSection title="Privacy">
        <p>See the <Link href="/privacy" className="text-brand hover:underline">Privacy policy</Link> for what is stored and why.</p>
      </InfoSection>
    </InfoPage>
  );
}
