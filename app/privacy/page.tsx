import { InfoPage, InfoSection } from "@/components/info-page";

export const metadata = {
  title: "Privacy",
  description: "What CreditWise stores and how it is used.",
};

export default function PrivacyPage() {
  return (
    <InfoPage eyebrow="Privacy" title="Privacy policy" intro="CreditWise collects as little as it can. You can use the explorer, comparison, calculator, recommender and advisor without an account." updated="22 December 2026">
      <InfoSection title="What you can do without sharing anything">
        <p>Spending amounts you type into the calculator or recommender are used to work out results. CreditWise does not ask for bank statements, card numbers, PAN, Aadhaar or any document.</p>
      </InfoSection>

      <InfoSection title="If you create an account">
        <p>We store your name, email address and a hashed (scrambled) version of your password. We never store your password in readable form. With an account, we also keep the cards you save and your past recommendation results, so you can see them again.</p>
      </InfoSection>

      <InfoSection title="Usage data">
        <ul className="list-disc space-y-1 pl-5">
          <li>To show which cards and searches are popular, the site records anonymous events: card views, comparisons, search terms, calculations and recommendations. For advisor messages, only the first 80 characters are kept.</li>
          <li>We use Vercel Web Analytics to count page visits. It is designed to work without cookies and reports aggregate numbers.</li>
        </ul>
      </InfoSection>

      <InfoSection title="Cookies and local storage">
        <p>If you sign in, a session cookie keeps you signed in for up to 7 days. Your light or dark theme choice is saved in your browser. There are no advertising or tracking cookies.</p>
      </InfoSection>

      <InfoSection title="Where data is kept and for how long">
        <p>CreditWise is a demonstration project. Account and usage data sit in temporary server storage, which can be cleared at any time, so treat any account as temporary. Data is not sold, rented or shared with banks, advertisers or anyone else.</p>
      </InfoSection>

      <InfoSection title="Changes">
        <p>If this policy changes, the date at the top of this page will change too.</p>
      </InfoSection>
    </InfoPage>
  );
}
