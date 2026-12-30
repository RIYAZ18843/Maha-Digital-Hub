import ServicesHeroSection from './components/ServicesHeroSection/ServicesHeroSection';
import ServiceTracksSection from './components/ServiceTracksSection/ServiceTracksSection';
import ServicesCatalogueSection from './components/ServicesCatalogueSection/ServicesCatalogueSection';
import IncludedScopeSection from './components/IncludedScopeSection/IncludedScopeSection';

export default function ServicesPage({ onNavigate }) {
  return (
    <div className="bg-[#FAFAF8]">
      <ServicesHeroSection onNavigate={onNavigate} />
      <ServiceTracksSection onNavigate={onNavigate} />
      <ServicesCatalogueSection onNavigate={onNavigate} />
      <IncludedScopeSection onNavigate={onNavigate} />
    </div>
  );
}
