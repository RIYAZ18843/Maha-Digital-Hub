import AboutHeroSection from './components/AboutHeroSection/AboutHeroSection';
import StoryMissionVisionSection from './components/StoryMissionVisionSection/StoryMissionVisionSection';
import FounderSpotlightSection from './components/FounderSpotlightSection/FounderSpotlightSection';
import TeamCultureSection from './components/TeamCultureSection/TeamCultureSection';

export default function AboutPage({ onNavigate }) {
  return (
    <div className="relative overflow-x-hidden bg-gradient-to-b from-[#F5F7FF] via-[#F8FAFF] to-[#FFFFFF] text-[#0A1322]">
      <AboutHeroSection />
      <StoryMissionVisionSection onNavigate={onNavigate} />
      <FounderSpotlightSection />
      <TeamCultureSection />
    </div>
  );
}
