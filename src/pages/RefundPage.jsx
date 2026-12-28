import LegalDocumentLayout from './LegalPage';

const REFUND_SECTIONS = [
  {
    heading: '1. Before work starts (100% refundable)',
    body: 'If you cancel your project before discovery kickoff, wireframing, or design work has begun, any deposit paid is refunded in full within 5–7 business days.',
  },
  {
    heading: '2. During the build (Pro-rata milestone refund)',
    body: 'Once prototype, design, or coding work has started, you only pay for completed milestones and work already delivered. If you choose to pause or cancel mid-project, any unused balance from an upfront deposit for unstarted work is refunded proportionally, and completed code/assets up to that milestone are handed over.',
  },
  {
    heading: '3. After staging approval (Non-refundable)',
    body: 'Final milestone payments released after you review and approve the staging build and receive full codebase/domain handover are non-refundable, as the deliverables have been accepted.',
  },
  {
    heading: '4. 14-day bug warranty & Care plans',
    body: 'Every launch includes a 14-day bug warranty: if any defect within the agreed scope appears within 14 days of launch, I fix it at zero additional cost. Optional Care plans ($99/mo or ₹8,000/mo) can be canceled anytime with 30 days written notice before the next billing cycle.',
  },
];

export default function RefundPage({ onNavigate }) {
  return (
    <LegalDocumentLayout
      title="Refund Policy"
      sections={REFUND_SECTIONS}
      crossLinks={[
        { label: 'Terms of Service', path: '/terms' },
        { label: 'Privacy Policy', path: '/privacy' },
      ]}
      showEmailInCrossLinks
      onNavigate={onNavigate}
    />
  );
}
