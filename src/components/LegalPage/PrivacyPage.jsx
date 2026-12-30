import LegalDocumentLayout from './components/LegalDocumentLayout/LegalDocumentLayout';
import { PRIVACY_SECTIONS } from './data';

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
