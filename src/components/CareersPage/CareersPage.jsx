import { useState } from 'react';
import CareersHeroIntroSection from './components/CareersHeroIntroSection/CareersHeroIntroSection';
import OpenRolesSection from './components/OpenRolesSection/OpenRolesSection';
import CareerApplyModal from './components/CareerApplyModal/CareerApplyModal';

export default function CareersPage() {
  const [applyingRole, setApplyingRole] = useState(null);

  return (
    <div className="relative overflow-x-hidden bg-gradient-to-b from-[#F5F7FF] via-[#F8FAFF] to-[#FFFFFF] text-[#0A1322]">
      <CareersHeroIntroSection />
      <OpenRolesSection onApply={(roleTitle) => setApplyingRole(roleTitle)} />
      <CareerApplyModal
        roleTitle={applyingRole}
        onClose={() => setApplyingRole(null)}
      />
    </div>
  );
}
