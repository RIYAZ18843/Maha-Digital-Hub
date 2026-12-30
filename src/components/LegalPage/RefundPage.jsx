import LegalDocumentLayout from './components/LegalDocumentLayout/LegalDocumentLayout';
import { REFUND_SECTIONS } from './data';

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
