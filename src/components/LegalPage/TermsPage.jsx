import LegalDocumentLayout from './components/LegalDocumentLayout/LegalDocumentLayout';
import { TERMS_SECTIONS } from './data';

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
