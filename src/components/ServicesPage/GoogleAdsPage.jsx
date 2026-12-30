import AdsServiceTemplate from './components/AdsServiceTemplate/AdsServiceTemplate';
import { GOOGLE_ADS_CONFIG } from './data';

export default function GoogleAdsPage({ onNavigate }) {
  return <AdsServiceTemplate config={GOOGLE_ADS_CONFIG} onNavigate={onNavigate} />;
}
