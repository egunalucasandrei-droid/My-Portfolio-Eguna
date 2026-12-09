import { fullMotion } from '../../motionPreference';
import { Children, useId, useRef, useState, useSyncExternalStore } from 'react';
import './showcase.css';

const desktop = window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
function subscribeDesktop(update) {
  desktop.addEventListener('change', update);
  return () => desktop.removeEventListener('change', update);
}

export default function Showcase({ label, titles, children }) {
  const id = useId();
  const viewport = useRef(null);
  const [active, setActive] = useState(0);
  const wide = useSyncExternalStore(subscribeDesktop, () => desktop.matches);
  const last = titles.length - 1;

  const go = index => {
    const track = viewport.current;
    const slide = track.children[Math.max(0, Math.min(index, last))];
    const motion = fullMotion();
    track.scrollTo({ left: slide.offsetLeft, behavior: motion ? 'smooth' : 'instant' });
  };

  if (wide) return (
    <div className="showcase compact-showcase" role="region" aria-label={label}>
      <div className="deck-stage">
        {Children.map(children, (child, index) => {
          const offset = (index - active + titles.length) % titles.length;
          const sides = { 0: 'center', 1: 'right', 2: 'outer-right', [titles.length - 2]: 'outer-left', [titles.length - 1]: 'left' };
          const side = sides[offset];
          return <div className="deck-slot" data-side={side} hidden={!side}>{child}</div>;
        })}
      </div>
      <div className="showcase-pagination" role="group" aria-label={`Choose from ${label}`}>
        {titles.map((title, index) => <button type="button" key={title} aria-label={`Show ${title}`} aria-current={active === index ? 'true' : undefined} onClick={() => setActive(index)}><span aria-hidden="true" /></button>)}
      </div>
    </div>
  );

  return (
    <div className="showcase" role="region" aria-label={label} aria-roledescription="carousel">
      <div className="showcase-toolbar">
        <div className="showcase-position" aria-live="polite" aria-atomic="true">
          <span className="pf-mono">{String(active + 1).padStart(2, '0')} / {String(titles.length).padStart(2, '0')}</span>
          <span>{titles[active]}</span>
        </div>
        <div className="showcase-arrows">
          <button type="button" aria-label={`Previous in ${label}`} aria-controls={id} aria-disabled={active === 0} onClick={() => { if (active > 0) go(active - 1); }}>←</button>
          <button type="button" aria-label={`Next in ${label}`} aria-controls={id} aria-disabled={active === last} onClick={() => { if (active < last) go(active + 1); }}>→</button>
        </div>
      </div>
      <div className="showcase-viewport" ref={viewport} id={id} tabIndex={0} role="group" aria-label={`Swipe or use arrow keys to browse ${label}`}
        onScroll={event => {
          const track = event.currentTarget;
          if (track.clientWidth) setActive(Math.max(0, Math.min(last, Math.round(track.scrollLeft / track.clientWidth))));
        }}
        onKeyDown={event => {
          if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
          event.preventDefault();
          go(active + (event.key === 'ArrowRight' ? 1 : -1));
        }}
      >
        {Children.map(children, (child, index) => (
          <div className="showcase-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${titles.length}: ${titles[index]}`} data-current={index === active ? '' : undefined}>
            {child}
          </div>
        ))}
      </div>
      <div className="showcase-pagination" role="group" aria-label={`Choose from ${label}`}>
        {titles.map((title, index) => <button type="button" key={title} aria-label={`Show ${title}`} aria-controls={id} aria-current={index === active ? 'true' : undefined} onClick={() => go(index)}><span aria-hidden="true" /></button>)}
      </div>
    </div>
  );
}
