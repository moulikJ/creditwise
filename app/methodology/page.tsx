import Link from "next/link";
import { InfoPage, InfoSection } from "@/components/info-page";
import { CARD_COUNT } from "@/lib/repo";

export const metadata = {
  title: "Methodology",
  description: "How CreditWise calculates rewards, fees, net value and recommendation scores.",
};

export default function MethodologyPage() {
  return (
    <InfoPage
      eyebrow="Methodology"
      title="How CreditWise does the maths"
      intro="Every number on CreditWise comes from a small set of plain rules. Here they are, so you can check the working instead of taking a score on trust."
      updated="22 December 2026"
    >
      <InfoSection title="1. The card data">
        <p>The dataset has {CARD_COUNT} Indian credit cards. For each card we store the joining and annual fee, the spend needed to waive the annual fee, a base reward rate, boosted rates for specific categories (with any monthly cap), lounge visits, forex markup and the eligibility basics: minimum income, credit score and age.</p>
        <p>Reward rates are stored as the value you get back per rupee spent, so 5% means ₹5 back on ₹100. Cards marked &ldquo;Issuer checked&rdquo; had their core fields confirmed against the bank&rsquo;s own page on the date shown. Other cards use careful approximations and are labelled as indicative. Bank terms change, so each card page links to the issuer to check the latest.</p>
      </InfoSection>

      <InfoSection title="2. Rewards you earn">
        <p>You enter rough monthly spend across categories such as online shopping, dining, groceries, fuel, travel, bills, entertainment, UPI and international spends. For each category:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>If the card has a boosted rate for that category, we use it. Otherwise we use the card&rsquo;s base rate.</li>
          <li>Monthly reward = monthly spend × rate.</li>
          <li>If that boosted rate has a monthly cap, the reward is limited to the cap.</li>
        </ul>
        <p>We add the categories together and multiply by 12 to get the gross annual reward.</p>
      </InfoSection>

      <InfoSection title="3. Fees">
        <p>A card with no annual fee costs nothing. If a card has a fee and a waiver threshold, we compare your yearly spend (monthly total × 12) with the threshold. Spend at or above it and the fee is treated as waived; spend below it and the full annual fee counts against the card. A card with a fee and no waiver always pays the fee. Joining fees and welcome bonuses are shown on each card page but are not part of the yearly net value.</p>
      </InfoSection>

      <InfoSection title="4. Net annual value">
        <p><strong className="text-fg">Net value = gross rewards + usable perks − annual fee (if it applies).</strong></p>
        <p>The only perk we put a number on is domestic lounge access. In the reward calculator and on recommendation detail views we assume you use up to 4 visits a year (or fewer, if the card gives fewer) and value each visit at ₹1,000. Other perks such as memberships and vouchers are listed but not counted.</p>
      </InfoSection>

      <InfoSection title="5. How recommendations are ranked">
        <p>First we remove cards you already own and cards where your income, credit score or age is below the card&rsquo;s stated minimum. Each remaining card then gets a fit score out of 100:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong className="text-fg">Up to 60 points for value:</strong> the card&rsquo;s net annual value compared with the best card on your shortlist.</li>
          <li><strong className="text-fg">Up to 25 points for fit:</strong> how many of your three biggest spend categories the card earns more than its base rate on.</li>
          <li><strong className="text-fg">Up to 15 points for preferences:</strong> +6 for no annual fee if you asked for that, +5 for at least 4 domestic lounge visits if you want lounges, +4 for a forex markup of 2% or less if you want low forex.</li>
        </ul>
        <p>Cards are sorted by score, with net value as the tie-breaker. The reasons shown under each recommendation come straight from these rules.</p>
      </InfoSection>

      <InfoSection title="6. The advisor chat">
        <p>The advisor does not use a large language model. It looks for keywords in your message (for example &ldquo;Swiggy&rdquo; maps to dining, &ldquo;petrol&rdquo; to fuel), picks up amounts and income you mention, and then runs the same recommendation rules above. If you don&rsquo;t mention amounts, it assumes ₹8,000 a month for each category it found.</p>
      </InfoSection>

      <InfoSection title="7. What this doesn't capture">
        <p>Real rewards depend on merchant codes, exclusions, point redemption choices and changes the bank makes. Treat CreditWise as a way to narrow down your options, then confirm the details on the issuer&rsquo;s site before applying. CreditWise has no affiliate links, and no card is ranked higher for payment. See <Link href="/terms" className="text-brand hover:underline">Terms</Link> for more.</p>
      </InfoSection>
    </InfoPage>
  );
}
