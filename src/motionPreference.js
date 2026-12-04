import { useSyncExternalStore } from 'react';

const key = 'portfolio-motion';
const system = window.matchMedia('(prefers-reduced-motion: reduce)');
const modes = ['full', 'reduced'];
const listeners = new Set();
let mode;
try {
  const saved = localStorage.getItem(key);
  if (modes.includes(saved)) mode = saved;
} catch { /* The control still works in this session. */ }

const resolve = () => mode ?? 'full';
let snapshot = { mode, effective: resolve(), systemReduced: system.matches };
document.documentElement.dataset.motion = snapshot.effective;

export function subscribeMotion(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function update() {
  const previous = snapshot;
  snapshot = { mode, effective: resolve(), systemReduced: system.matches };
  document.documentElement.dataset.motion = snapshot.effective;
  listeners.forEach(listener => listener(snapshot, previous));
}

system.addEventListener('change', update);

export function setMotionMode(value) {
  if (!modes.includes(value) || mode === value) return;
  mode = value;
  try { localStorage.setItem(key, mode); } catch { /* Session preference remains active. */ }
  update();
}

const getSnapshot = () => snapshot;
export const fullMotion = () => snapshot.effective === 'full';
export const useMotionPreference = () => useSyncExternalStore(subscribeMotion, getSnapshot);
