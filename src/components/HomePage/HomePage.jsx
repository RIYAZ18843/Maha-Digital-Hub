import HeroSection from './components/HeroSection/HeroSection';
import EngineeredSection from './components/EngineeredSection/EngineeredSection';
import QuickAuditAboutSection from './components/QuickAuditAboutSection/QuickAuditAboutSection';
import ServicesAccordionSection from './components/ServicesAccordionSection/ServicesAccordionSection';
import CeoReelsSection from './components/CeoReelsSection/CeoReelsSection';
import WhyChooseUsSection from './components/WhyChooseUsSection/WhyChooseUsSection';
import ProcessIndustriesSection from './components/ProcessIndustriesSection/ProcessIndustriesSection';
import ClientsTestimonialsSection from './components/ClientsTestimonialsSection/ClientsTestimonialsSection';
import FaqAuditCtaSection from './components/FaqAuditCtaSection/FaqAuditCtaSection';

export default function HomePage({ onNavigate }) {
  return (
    <div className="bg-white text-[#0A1322]">
      <HeroSection onNavigate={onNavigate} />
      <EngineeredSection />
      <QuickAuditAboutSection onNavigate={onNavigate} />
      <ServicesAccordionSection onNavigate={onNavigate} />
      <CeoReelsSection />
      <WhyChooseUsSection />
      <ProcessIndustriesSection />
      <ClientsTestimonialsSection onNavigate={onNavigate} />
      <FaqAuditCtaSection onNavigate={onNavigate} />
    </div>
  );
}
