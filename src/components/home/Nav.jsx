import { setMotionMode, useMotionPreference } from '../../motionPreference';
import { useRef, useState } from 'react';
import { useScrollProgress, useScrollSpy } from './hooks';

const sections = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'reel', label: 'Videos' },
  { id: 'gear', label: 'Gear' },
  { id: 'contact', label: 'Contact' },
];
const ids = sections.map(section => section.id);

export default function Nav({ theme, onToggleTheme, onSection, onHome, isHome, resumeHref }) {
  const { effective } = useMotionPreference();
  const [open, setOpen] = useState(false);
  const bar = useRef(null);
  const scrolled = useScrollProgress(bar);
  const active = useScrollSpy(ids, isHome);

  const go = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setOpen(false);
    if (id === 'top') onHome();
    else onSection(id);
  };

  return (
    <header className={`pf-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="pf-progress" aria-hidden="true"><span ref={bar} /></div>
      <div className="pf-nav-inner">
        <a href="#top" className="pf-brand" aria-label="Lucas Eguna — back to top" onClick={event => go(event, 'top')}>
          <span className="pf-brand-mark" aria-hidden="true">LE</span>
          <span className="pf-brand-name">Lucas Eguna</span>
        </a>

        <nav aria-label="Primary" className={`pf-links ${open ? 'is-open' : ''}`} id="primary-nav" onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); document.querySelector('.pf-menu-btn')?.focus(); } }}>
          {sections.map(section => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={isHome && active === section.id ? 'true' : undefined}
              className="pf-link"
              onClick={event => go(event, section.id)}
            >{section.label}</a>
          ))}
          <a href={resumeHref} target="_blank" rel="noopener noreferrer" className="pf-link pf-link-resume">Resume</a>
        </nav>

        <div className="pf-nav-actions">
          <button type="button" className="pf-motion-toggle" aria-label="Full motion"
            aria-pressed={effective === 'full'}
            onClick={() => setMotionMode(effective === 'full' ? 'reduced' : 'full')}>
            Full Motion: {effective === 'full' ? 'ON' : 'OFF'}
          </button>
          <button type="button" className="pf-icon-btn" onClick={onToggleTheme} aria-label="Toggle theme" aria-pressed={theme === 'light'} title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            {theme === 'dark' ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
            )}
          </button>
          <button type="button" className="pf-icon-btn pf-menu-btn" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(value => !value)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </div>
      </div>
    </header>
  );
}
