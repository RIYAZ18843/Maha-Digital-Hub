import AdsServiceTemplate from './components/AdsServiceTemplate/AdsServiceTemplate';
import { META_ADS_CONFIG } from './data';

export default function MetaAdsPage({ onNavigate }) {
  return <AdsServiceTemplate config={META_ADS_CONFIG} onNavigate={onNavigate} />;
}
