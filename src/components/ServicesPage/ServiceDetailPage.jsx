import AdsServiceTemplate from './components/AdsServiceTemplate/AdsServiceTemplate';
import { SERVICE_PAGES_BY_PATH } from './data';

export default function ServiceDetailPage({ path, onNavigate }) {
  const config = SERVICE_PAGES_BY_PATH[path];
  if (!config) return null;
  return <AdsServiceTemplate config={config} onNavigate={onNavigate} />;
}
