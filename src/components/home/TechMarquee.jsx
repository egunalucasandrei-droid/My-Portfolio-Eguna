import { useMotionPreference } from '../../motionPreference';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './tech-marquee.css';

const BASE_SPEED = 45;

export default function TechMarquee({ names }) {
  const { effective } = useMotionPreference();
  const animated = effective === 'full';
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const originalRef = useRef(null);
  const animationRef = useRef(null);
  const manualPause = useRef(false);
  const onScreen = useRef(false);
  const [paused, setPaused] = useState(false);
  const [copies, setCopies] = useState(2);

  useEffect(() => {
    if (!animated) return;
    const root = rootRef.current, track = trackRef.current, original = originalRef.current;
    const context = gsap.context(() => {}, root);
    let period = 0, disposed = false;
    const rebuild = () => {
      const width = original.getBoundingClientRect().width;
      if (width <= 0) return;
      const progress = animationRef.current?.progress() || 0;
      animationRef.current?.kill();
      period = width;
      setCopies(Math.max(2, Math.ceil(root.clientWidth / period) + 1));
      // Identical copies meet exactly at -period; repeat is visually identical to x=0.
      animationRef.current = gsap.fromTo(track, { x: 0 }, {
        x: -period, duration: period / BASE_SPEED, ease: 'none', repeat: -1,
        paused: manualPause.current || !onScreen.current,
      }).progress(progress);
    };
    context.add(() => {
      root.dataset.motion = 'enabled';
      rebuild();
      const resize = new ResizeObserver(() => {
        const width = original.getBoundingClientRect().width;
        if (Math.abs(width - period) > .1) rebuild();
      });
      resize.observe(original); resize.observe(root);
      const visibility = new IntersectionObserver(([entry]) => {
        onScreen.current = entry.isIntersecting;
        animationRef.current?.paused(manualPause.current || !onScreen.current);
      });
      visibility.observe(root);
      document.fonts?.ready.then(() => { if (!disposed && animationRef.current) {
        if (Math.abs(original.getBoundingClientRect().width - period) > .1) rebuild();
      } });
      return () => {
        visibility.disconnect(); resize.disconnect(); animationRef.current?.kill(); animationRef.current = null;
        delete root.dataset.motion; track.style.removeProperty('transform');
      };
    });
    if (import.meta.env.DEV) root.marqueeDiagnostics = () => ({
      period, phase: (animationRef.current?.progress() || 0) * period,
      velocity: animationRef.current && !animationRef.current.paused() ? BASE_SPEED : 0,
      wraps: Math.max(0, (animationRef.current?.iteration() || 1) - 1),
      baseSpeed: BASE_SPEED,
    });
    return () => { disposed = true; context.revert(); animationRef.current?.kill(); animationRef.current = null;
      delete root.marqueeDiagnostics; track.style.removeProperty('transform'); };
  }, [names, animated]);

  return <section ref={rootRef} className="pf-marquee tech-marquee" aria-label="Technology marquee">
    <div className="tech-marquee-controls">
      {animated && <button type="button" aria-pressed={paused} aria-label={paused ? 'Resume technology marquee' : 'Pause technology marquee'} onClick={() => {
        manualPause.current = !manualPause.current; setPaused(manualPause.current);
        animationRef.current?.paused(manualPause.current || !onScreen.current);
      }}>{paused ? 'Resume' : 'Pause'} <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span></button>}
    </div>
    <div className="tech-marquee-viewport" tabIndex={animated ? undefined : 0} role="group" aria-label="Technology list">
      <div ref={trackRef} className="tech-marquee-track">
        {Array.from({ length: animated ? copies : 1 }, (_, copy) => <ul ref={copy === 0 ? originalRef : undefined} key={copy} className="tech-marquee-set" aria-label={copy === 0 ? 'Technologies' : undefined} aria-hidden={copy === 0 ? undefined : true} inert={copy === 0 ? undefined : true}>
          {names.map(name => <li key={name}>{name}</li>)}
        </ul>)}
      </div>
    </div>
  </section>;
}
