import ContactHeaderSection from './components/ContactHeaderSection/ContactHeaderSection';
import ContactSplitFormSection from './components/ContactSplitFormSection/ContactSplitFormSection';
import HeadOfficeMapSection from './components/HeadOfficeMapSection/HeadOfficeMapSection';

export default function ContactPage() {
  return (
    <div className="relative overflow-x-hidden bg-gradient-to-b from-[#F5F7FF] via-[#F8FAFF] to-[#FFFFFF] text-[#0A1322]">
      <ContactHeaderSection />
      <ContactSplitFormSection />
      <HeadOfficeMapSection />
    </div>
  );
}
