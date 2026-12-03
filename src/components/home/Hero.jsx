import { thumbnailFor } from '../../media';
import { useManilaTime } from './hooks';
import './hero-v3.css';
import PortfolioAtmosphere from './PortfolioAtmosphere';
import PortraitLanyard from './PortraitLanyard';

const stats = [
  { value: '5+ years', label: 'Video editing' },
  { value: '2 years', label: 'Web development' },
  { value: '2D', label: 'Animation' },
];

const ArrowDown = () => <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14m-6-6 6 6 6-6" /></svg>;
function CreativeIcon({ kind }) {
  const paths = {
    developer: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
    editor: 'm9 5 11 7-11 7V5Z',
    builder: 'm12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z',
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[kind]} /></svg>;
}

export default function Hero({ profile, onSection, resumeHref, email }) {
  const time = useManilaTime();
  const src = thumbnailFor(profile);

  return (
    <section id="top" className="pf-hero hero-v3" aria-labelledby="hero-title">
      <PortfolioAtmosphere className="pf-ambient hero-atmosphere" glints />
      <PortraitLanyard />
      <div className="pf-container pf-hero-grid">
        <div className="pf-hero-copy">
          <p className="pf-eyebrow hero-in" style={{ '--d': '0ms' }}>
            <span className="pf-dot" aria-hidden="true" />
            Metro Manila, Philippines <span className="pf-sep" aria-hidden="true">/</span> <span className="pf-mono" aria-label={`Local time ${time}`}>{time} PHT</span>
          </p>
          <h1 id="hero-title" tabIndex={-1} className="pf-name">
            <span className="line hero-in" style={{ '--d': '60ms' }}>Lucas</span>
            <span className="line hero-in hero-name-middle" style={{ '--d': '130ms' }}><em>Andrei</em><span aria-hidden="true" className="hero-name-slash"> /</span></span>
            <span className="line hero-in" style={{ '--d': '200ms' }}>Eguna<span className="pf-accent-dot">.</span></span>
          </h1>
          <p className="pf-role hero-in" style={{ '--d': '280ms' }}>
            Full-Stack Developer <span className="pf-sep">|</span> Video Editor
          </p>
          <p className="pf-lede hero-in" style={{ '--d': '360ms' }}>
            Blending technology and creativity to build, design, and produce high-quality digital experiences.
          </p>

          <div className="pf-cta">
            <button type="button" className="pf-btn pf-btn-primary hero-in" style={{ '--d': '420ms' }} onClick={() => onSection('work')}>
              <span>See projects</span><ArrowDown />
            </button>
            <button type="button" className="pf-btn pf-btn-ghost hero-in" style={{ '--d': '500ms' }} onClick={() => onSection('reel')}>
              <span>Watch video work</span><ArrowDown />
            </button>
            <a className="pf-btn pf-btn-quiet hero-in" style={{ '--d': '580ms' }} href={resumeHref} target="_blank" rel="noopener noreferrer"><span>Resume</span></a>
            <a className="pf-btn pf-btn-quiet hero-in" style={{ '--d': '660ms' }} href={`mailto:${email}`}><span>Contact</span></a>
          </div>

          <dl className="pf-stats hero-in" style={{ '--d': '540ms' }}>
            {stats.map(stat => (
              <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
            ))}
          </dl>
          <a href="#about" className="pf-scroll-cue" onClick={event => { event.preventDefault(); onSection('about'); }}>Scroll to explore <ArrowDown /></a>
        </div>

        <figure className="pf-portrait hero-in" style={{ '--d': '380ms' }} data-tilt>
          <span className="hero-glass-panel panel-back" aria-hidden="true" /><span className="hero-glass-panel panel-front" aria-hidden="true" />
          <div className="pf-portrait-frame">
            <img src={src} srcSet={`${src} 384w, ${profile} 1365w`} sizes="(min-width: 1100px) 490px, (min-width: 700px) 390px, 340px" alt="Lucas Andrei Eguna" width="1365" height="1365" fetchPriority="high" decoding="async" onError={event => { event.currentTarget.onerror = null; event.currentTarget.removeAttribute('srcset'); event.currentTarget.src = profile; }} />
          </div>
          <div className="hero-creative-badges" aria-label="Creative disciplines">
            {[['developer', 'Developer'], ['editor', 'Video Editor'], ['builder', 'Creative Builder']].map(([kind, label], index) => <span key={kind} className={`hero-badge badge-${kind} hero-in`} style={{ '--d': `${780 + index * 80}ms` }}><span className="badge-icon"><CreativeIcon kind={kind} /></span>{label}</span>)}
          </div>
          <figcaption className="pf-mono"><span className="rec" aria-hidden="true" /> DEV / EDIT — 2 disciplines, 1 portfolio</figcaption>
        </figure>
      </div>
    </section>
  );
}
