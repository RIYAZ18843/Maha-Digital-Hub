import LegalDocumentLayout from './LegalPage';

const PRIVACY_SECTIONS = [
  {
    heading: '1. Information I collect',
    body: 'When you submit an enquiry via the contact form, book a call, or email ',
    emailLinkAfter:
      ', I collect only the details you share — such as your name, email address, business name, project type, budget range, timeline, and brief.',
  },
  {
    heading: '2. How your information is used',
    body: 'Your information is used strictly to reply to your enquiry, prepare a project proposal, deliver contracted website/MVP work, and issue invoices. I do not add enquiry contacts to marketing newsletters, and I never sell or rent your data to third parties.',
  },
  {
    heading: '3. Hosting, analytics & email providers',
    body: 'Maha Digital Hub runs on Vercel with privacy-focused performance telemetry and optional first-party or lightweight web analytics. Form notifications are routed through configured email providers solely so I can read and answer your enquiry.',
  },
  {
    heading: '4. Confidentiality & data requests',
    body: 'All project briefs, product plans, and credentials shared during discovery or active builds are treated confidentially. To access, update, or delete any contact details you previously sent, email ',
    emailLinkEnd: '.',
  },
];

export default function PrivacyPage({ onNavigate }) {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      sections={PRIVACY_SECTIONS}
      crossLinks={[
        { label: 'Terms of Service', path: '/terms' },
        { label: 'Refund Policy', path: '/refund' },
      ]}
      onNavigate={onNavigate}
    />
  );
}
