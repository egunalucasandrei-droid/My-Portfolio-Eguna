import { useEffect, useState } from 'react';

import { fullMotion, subscribeMotion } from '../../motionPreference';

/** Highlights the nav link of the section nearest the middle of the viewport. */
export function useScrollSpy(ids, isHome) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!isHome || !window.IntersectionObserver) return;
    const visible = new Map();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => visible.set(entry.target.id, entry.isIntersecting));
      const story = document.querySelector('.is-hero-story');
      if (story && Number(story.style.getPropertyValue('--scene-progress')) > .7) {
        const rect = story.getBoundingClientRect();
        if (rect.top <= 1 && rect.bottom > innerHeight * .35) { setActive('about'); return; }
      }
      const first = ids.find(id => visible.get(id));
      if (first) setActive(first);
    }, { rootMargin: '-35% 0px -55% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [ids, isHome]);
  return active;
}

/** Scroll progress (0-1) written to a CSS variable; scrolled flag for the nav surface. */
export function useScrollProgress(barRef) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${ratio})`;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (frame) cancelAnimationFrame(frame); };
  }, [barRef]);
  return scrolled;
}

/** Cursor spotlight ([data-spot]) and subtle tilt ([data-tilt]) via one delegated listener. Fine pointers only. */
export function usePointerEffects(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!root || !fine.matches) return;
    let frame = 0;
    let last = null;
    const apply = () => {
      frame = 0;
      if (!last) return;
      const { target, x, y } = last;
      const rect = target.getBoundingClientRect();
      const px = x - rect.left;
      const py = y - rect.top;
      target.style.setProperty('--mx', `${px}px`);
      target.style.setProperty('--my', `${py}px`);
      if (target.hasAttribute('data-tilt') && fullMotion()) {
        const rx = ((py / rect.height) - 0.5) * -5;
        const ry = ((px / rect.width) - 0.5) * 5;
        target.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
        target.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      }
    };
    const move = event => {
      const target = event.target.closest?.('[data-spot], [data-tilt]');
      if (!target) return;
      last = { target, x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const leave = event => {
      const target = event.target.closest?.('[data-tilt]');
      if (target && !target.contains(event.relatedTarget)) { target.style.setProperty('--rx', '0deg'); target.style.setProperty('--ry', '0deg'); }
    };
    const clearTilt = () => root.querySelectorAll('[data-tilt]').forEach(target => {
      target.style.removeProperty('--rx');
      target.style.removeProperty('--ry');
    });
    const unsubscribe = subscribeMotion(() => { if (!fullMotion()) clearTilt(); });
    root.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('pointerout', leave);
    return () => { unsubscribe(); clearTilt(); root.removeEventListener('pointermove', move); root.removeEventListener('pointerout', leave); if (frame) cancelAnimationFrame(frame); };
  }, [rootRef]);
}

/** Local time in Metro Manila, refreshed each minute. */
export function useManilaTime() {
  const format = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Manila' }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}
