import { useMotionPreference } from '../motionPreference';
import { useEffect, useState } from 'react';

export default function MotionDebug() {
  const { mode, effective, systemReduced } = useMotionPreference();
  const [outlines, setOutlines] = useState(false);
  const [cards, setCards] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('motion-debug-outlines', outlines);
    document.documentElement.classList.toggle('motion-debug-cards', cards);
    return () => document.documentElement.classList.remove('motion-debug-outlines', 'motion-debug-cards');
  }, [outlines, cards]);
  if (!new URLSearchParams(location.search).has('motionDebug')) return null;
  const replay = scope => window.dispatchEvent(new CustomEvent('portfolio:replay-motion', { detail: scope }));
  return <aside aria-label="Motion debug controls" className="motion-debug-panel">
    <details open>
      <summary>Motion preview · development only</summary>
      <p>System: {systemReduced ? 'reduced' : 'normal'}. Preference: {mode ?? 'system'}. Effective motion: {effective}.</p>
      <button onClick={() => replay('hero')}>Replay hero</button>
      <button onClick={() => replay('sections')}>Replay sections</button>
      <button onClick={() => window.dispatchEvent(new CustomEvent('portfolio:diagnose-motion'))}>Log ScrollTrigger diagnostics</button>
      <button aria-pressed={outlines} onClick={() => setOutlines(value => !value)}>Outline animated elements</button>
      <button aria-pressed={cards} onClick={() => setCards(value => !value)}>Preview card hover</button>
    </details>
  </aside>;
}
