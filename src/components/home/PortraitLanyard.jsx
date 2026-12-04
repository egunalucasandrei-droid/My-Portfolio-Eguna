import { fullMotion, subscribeMotion } from '../../motionPreference';
import { useEffect, useRef, useState } from 'react';

import { professionalStatus, statusTypes } from '../../data/professional-status';



export default function PortraitLanyard() {
  const [back, setBack] = useState(false);
  const { primaryStatus, employment, availability, projects } = professionalStatus;
  const status = statusTypes[primaryStatus];
  const hours = [availability.fullTime && 'Full-time', availability.partTime && 'Part-time'].filter(Boolean);
  const lace = useRef(null);
  const pass = useRef(null);

  useEffect(() => {
    const node = lace.current;
    const button = pass.current;
    let grip = null;

    let frame = 0;
    let lastTime = 0;
    let length, homeX, homeY, x, y;
    let vx = 0, vy = 0;
    const measure = () => {
      length = parseFloat(getComputedStyle(node).paddingTop);
      homeX = 0;
      homeY = length;
    };
    const keepCardInView = (targetX, targetY) => {
      const anchor = node.parentElement.getBoundingClientRect();
      const cardWidth = button.offsetWidth;
      const cardHeight = button.offsetHeight;
      const radius = Math.max(1, Math.hypot(targetX, targetY));
      const angle = Math.atan2(-targetX, targetY);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const corners = [
        [-cardWidth / 2, radius], [cardWidth / 2, radius],
        [-cardWidth / 2, radius + cardHeight], [cardWidth / 2, radius + cardHeight],
      ].map(([localX, localY]) => ({
        x: anchor.left + cos * localX - sin * localY,
        y: anchor.top + sin * localX + cos * localY,
      }));
      const hero = node.closest('#top')?.getBoundingClientRect();
      const navBottom = document.querySelector('.pf-nav')?.getBoundingClientRect().bottom ?? 0;
      const left = Math.max(8, hero?.left ?? 0);
      const right = Math.min(window.innerWidth - 8, hero?.right ?? window.innerWidth);
      // Keep the whole card below the fixed navigation while pulling upward.
      const top = Math.max(8, navBottom + 8, hero?.top ?? 0);
      const bottom = Math.min(window.innerHeight - 8, hero?.bottom ?? window.innerHeight);
      const xs = corners.map(point => point.x);
      const ys = corners.map(point => point.y);
      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const minY = Math.min(...ys);
      const maxY = Math.max(...ys);
      const shiftX = minX < left ? left - minX : maxX > right ? right - maxX : 0;
      const shiftY = minY < top ? top - minY : maxY > bottom ? bottom - maxY : 0;
      return [targetX + shiftX, Math.max(1, targetY + shiftY)];
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      measure();
      x = homeX; y = homeY; vx = 0; vy = 0;
      node.style.removeProperty('transform');
      node.style.removeProperty('--extension');
    };
    reset();
    const unsubscribe = subscribeMotion(() => { if (!fullMotion() && !grip) reset(); });

    function renderPosition() {
      const radius = Math.max(1, Math.hypot(x, y));
      node.style.transform = 'rotate(' + Math.atan2(-x, y) + 'rad)';
      node.style.setProperty('--extension', (radius - length) + 'px');
    }

    function tick(time) {
      const dt = Math.min((time - lastTime) / 1000, .04);
      lastTime = time;
      const targetX = grip ? grip.targetX : homeX;
      const targetY = grip ? grip.targetY : homeY;
      // Small integration steps keep the same spring stable across refresh rates.
      const steps = Math.max(1, Math.ceil(dt * 180));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        vx += ((targetX - x) * (grip ? 850 : 48) - vx * (grip ? 48 : 3.5)) * h;
        vy += ((targetY - y) * (grip ? 850 : 75) - vy * (grip ? 48 : 6)) * h;
        x += vx * h;
        y += vy * h;
        if (!grip && y < length * .35 && vy < 0) {
          y = length * .35;
          vy *= -.35;
        }
      }
      renderPosition();
      if (Math.hypot(x - targetX, y - targetY) < .2 && Math.hypot(vx, vy) < 2) {
        if (!grip) reset(); else frame = 0;
      } else frame = requestAnimationFrame(tick);
    }
    const start = () => {
      if (frame) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const down = e => {
      if (!e.isPrimary || e.button !== 0) return;

      // The ribbon and card are one assembly. Capture on their common wrapper
      // so a pull that starts on either surface drives the same spring.
      e.preventDefault();
      if (!frame) measure();
      const flipTarget = button.contains(e.target);
      let cardGrabX = 0;
      let cardGrabY = 0;
      if (flipTarget) {
        // Remember the exact point pressed on the card in assembly-local
        // coordinates. The spring moves the tether joint, so treating the
        // pointer as the joint itself makes a card grabbed at its center slide
        // away as the card rotates around the lanyard attachment.
        const origin = node.parentElement.getBoundingClientRect();
        const angle = Math.atan2(-x, y);
        const dx = e.clientX - origin.x;
        const dy = e.clientY - origin.y;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        cardGrabX = cos * dx + sin * dy;
        cardGrabY = -sin * dx + cos * dy - Math.hypot(x, y);
      }
      grip = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        x,
        y,
        targetX: x,
        targetY: y,
        moved: false,
        flipTarget,
        cardGrabX,
        cardGrabY,
      };
      node.setPointerCapture(e.pointerId);
    };
    const move = e => {
      if (grip?.id !== e.pointerId) return;
      const dx = e.clientX - grip.startX, dy = e.clientY - grip.startY;
      if (grip.flipTarget) {
        // Solve the card's hinge angle and strap length from the grabbed card
        // point and the pointer position, keeping that point under the cursor.
        const origin = node.parentElement.getBoundingClientRect();
        const worldX = e.clientX - origin.x;
        const worldY = e.clientY - origin.y;
        const distance = Math.hypot(worldX, worldY);
        const vertical = Math.sqrt(Math.max(0, distance ** 2 - grip.cardGrabX ** 2));
        const angle = Math.atan2(worldY, worldX) - Math.atan2(vertical, grip.cardGrabX);
        const radius = Math.max(1, vertical - grip.cardGrabY);
        [grip.targetX, grip.targetY] = keepCardInView(-Math.sin(angle) * radius, Math.cos(angle) * radius);
      } else {
        [grip.targetX, grip.targetY] = keepCardInView(grip.x + dx, Math.max(1, grip.y + dy));
      }
      grip.moved ||= Math.hypot(dx, dy) > 3;
      if (fullMotion()) start();
      else {
        x = grip.targetX;
        y = grip.targetY;
        renderPosition();
      }
    };
    const end = e => {
      if (grip?.id !== e.pointerId) return;
      if (e.type === 'pointerup') {
        if (!grip.moved && grip.flipTarget) setBack(value => !value);
        else if (Math.abs(x) < length * .2 && y > length + 15) {
          // A vertical tug unweights the strap; give it a small lateral recoil.
          vx += Math.min(90, (y - length) * .3);
        }
      }
      // A quick flick can finish between animation frames. Carry that last
      // bit of the pull into the spring along with its existing velocity.
      if (grip.moved && e.type === 'pointerup') {
        vx += (grip.targetX - x) * 5;
        vy += (grip.targetY - y) * 5;
      }
      grip = null;
      if (fullMotion()) start(); else reset();
    };
    const click = e => {
      if (e.detail === 0) setBack(value => !value);
    };
    if (fullMotion()) {
      x = homeX * .55;
      // Keep the entrance recoil below the header, including with the compact desktop layout.
      const navBottom = document.querySelector('.pf-nav')?.getBoundingClientRect().bottom ?? 0;
      const anchorTop = node.parentElement.getBoundingClientRect().top;
      y = Math.max(length * .55, navBottom + 8 - anchorTop);
      vx = length * .08;
      start();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) { grip = null; reset(); }
    });
    observer.observe(node.closest('#top'));
    const resize = () => { if (grip || frame) measure(); else reset(); };
    node.addEventListener('pointerdown', down);
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
    node.addEventListener('lostpointercapture', end);
    button.addEventListener('click', click);
    window.addEventListener('resize', resize);
    return () => {
      unsubscribe();
      observer.disconnect();
      cancelAnimationFrame(frame);
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerup', end);
      node.removeEventListener('pointercancel', end);
      node.removeEventListener('lostpointercapture', end);
      button.removeEventListener('click', click);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <div className="portrait-lace-anchor">
    <div className="portrait-lace" ref={lace} data-flipped={back || undefined}>
      <span className="lace-ribbon" aria-hidden="true">
        {Array.from({ length: 17 }, (_, index) => (
          <span key={index} style={{ '--twist': (180 * index / 16) + 'deg' }} />
        ))}
      </span>
      <button ref={pass} type="button" className="portrait-pass" data-back={back || undefined}
        aria-label={back ? 'Show creative ID front' : status.label + '. View professional status details'}
        aria-describedby={back ? 'id-professional-details' : undefined} aria-expanded={back} title="Click to turn over or drag to pull" style={{ '--status-ink': status.color }}>
        <span className="pass-rotor">
        <span className="pass-front" aria-hidden={back}>
          <span className="pass-caption">Creative ID</span>
          <span className="pass-mark"><b>LE.</b><svg aria-hidden="true" viewBox="0 0 60 38" fill="none" stroke="currentColor">
            <ellipse cx="30" cy="19" rx="28" ry="15"/><ellipse cx="30" cy="19" rx="11" ry="15"/><ellipse cx="30" cy="19" rx="28" ry="6"/><path d="M2 19h56"/></svg></span>
          <strong>Lucas Andrei Eguna</strong>
          <span className="pass-roles">Full-Stack Developer<br/>Video Editor / Creative</span>
          <span className="pass-caption pass-current">Current status</span>
          <span className="pass-status">{status.label}</span>
          <span className="pass-foot"><i aria-hidden="true"/><span>Design.<br/>Develop.<br/>Create.</span></span>
        </span>
        <span id="id-professional-details" className="pass-back" aria-hidden={!back}>
          <span className="pass-caption">Professional status</span>
          <span className="pass-status">{status.label}</span>
          <span>{status.description}</span>
          <span><b>Employment</b>{employment.active ? [employment.role, employment.company, employment.startDate].filter(Boolean).join(' · ') || 'Employed' : 'No current employer listed'}</span>
          {projects.active != null && <span><b>Projects</b>{projects.active ? projects.items.map(item => [item.name, item.category, item.status].filter(Boolean).join(' · ')).join('; ') || 'In progress' : 'No active projects'}</span>}
          <span><b>Opportunities</b>{hours.join(' · ') || 'No full-time or part-time openings'}</span>
          <span><b>Freelance</b>{availability.freelance ? 'Open to collaborations' : 'Unavailable'}</span>
          <span className="pass-url">https://lucaseguna.vercel.app/</span>
        </span>
        </span>
      </button>
    </div>
  </div>;
}
