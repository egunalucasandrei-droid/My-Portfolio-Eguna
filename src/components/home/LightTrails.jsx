import { useEffect } from 'react';
import PortfolioAtmosphere from './PortfolioAtmosphere';

export default function LightTrails() {
  useEffect(() => {
    const update = () => { document.documentElement.dataset.pageHidden = String(document.hidden); };
    update();
    document.addEventListener('visibilitychange', update);
    return () => { document.removeEventListener('visibilitychange', update); delete document.documentElement.dataset.pageHidden; };
  }, []);
  return <PortfolioAtmosphere className="site-atmosphere" />;
}
