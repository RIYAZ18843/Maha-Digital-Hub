import LegalDocumentLayout from './LegalPage';

const TERMS_SECTIONS = [
  {
    heading: '1. Scope & written agreement',
    body: 'All website and MVP projects are governed by a written fixed-price proposal and page/feature list agreed before work begins. Requests outside the agreed scope are quoted transparently before additional work starts.',
  },
  {
    heading: '2. Payment milestones',
    body: 'Projects under 2 weeks are billed 50% upfront before kickoff and 50% upon staging approval prior to live launch handover. Projects spanning 2–4 weeks are billed 33% upfront, 33% at midpoint staging preview, and 34% on final launch delivery. Accepted methods include Wise, Stripe, PayPal, UPI, and bank transfer.',
  },
  {
    heading: '3. Code ownership',
    body: 'Once final milestone payment settles, you receive 100% ownership of custom codebase, UI components, configuration, and content created specifically for your project. Maha Digital Hub retains no lock-in fees or recurring license ownership over your repository.',
  },
  {
    heading: '4. Warranty & liability',
    body: 'Every completed launch includes a 14-day bug warranty covering defects against the agreed project scope. Liability is limited to the fees paid under the corresponding project agreement.',
  },
];

export default function TermsPage({ onNavigate }) {
  return (
    <LegalDocumentLayout
      title="Terms of Service"
      sections={TERMS_SECTIONS}
      crossLinks={[
        { label: 'Privacy Policy', path: '/privacy' },
        { label: 'Refund Policy', path: '/refund' },
      ]}
      onNavigate={onNavigate}
    />
  );
}
