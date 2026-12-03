import { useId } from 'react';
import './portfolio-atmosphere.css';

const curves = [
  'M-150 260 C180 260 390 -90 750 130 S1250 480 1650 170',
  'M-150 1060 C300 730 860 1160 1150 830 S1400 600 1680 510',
];

export default function PortfolioAtmosphere({ className, glints = false }) {
  const gradient = useId();
  return (
    <div className={`portfolio-atmosphere ${className}`} aria-hidden="true">
      <span className="hero-v3-dots dots-left" />
      <span className="hero-v3-dots dots-right" />
      <svg className="hero-silver-trails" viewBox="0 0 1500 1000" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id={gradient}>
            <stop stopColor="currentColor" stopOpacity="0" />
            <stop offset=".35" stopColor="currentColor" stopOpacity=".85" />
            <stop offset=".65" stopColor="currentColor" stopOpacity=".15" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {curves.map((d, index) => (
          <g key={d}>
            <path className="hero-trail-curve" d={d} stroke={`url(#${gradient})`} />
            {glints && <path className={`hero-trail-glint${index ? ' lower-curve' : ''}`} d={d} />}
          </g>
        ))}
      </svg>
    </div>
  );
}
