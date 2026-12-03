import { gsap } from 'gsap';

// Signature scenes use a shared duration/progress vocabulary, with no React scroll state.
export function pinnedScene({ id, stage, range, priority = 0 }) {
  return gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
    id, trigger: stage, start: 'top top', end: () => `+=${range()}`,
    pin: true, scrub: .18, anticipatePin: 1, refreshPriority: priority,
    invalidateOnRefresh: true,
    onUpdate: self => stage.style.setProperty('--scene-progress', self.progress),
  } });
}

export function createHeroScene(root, desktop) {
  const stage = root.querySelector('.hero-about-scene');
  if (!desktop || innerHeight < 620 || !stage) return null;
  stage.classList.add('is-hero-story');
  const hero = stage.querySelector('#top');
  const about = stage.querySelector('#about');
  const heroGrid = hero.querySelector('.pf-container');
  const aboutGrid = about.querySelector('.pf-container');
  const available = () => Math.max(1, innerHeight - 124);
  const fits = () => Math.min(available() / heroGrid.scrollHeight, available() / aboutGrid.scrollHeight) >= .72;
  if (!fits()) {
    stage.classList.remove('is-hero-story');
    return null;
  }
  // Fit the existing composition to the actual viewport, without redesigning it.
  const fit = () => {
    gsap.set(heroGrid, { scale: Math.min(1, available() / heroGrid.scrollHeight), transformOrigin: 'center center' });
    gsap.set(aboutGrid, { scale: Math.min(1, available() / aboutGrid.scrollHeight), transformOrigin: 'center top' });
  };
  fit();
  const onRefresh = () => fit();
  // Refresh also catches late fonts, which can change the composition's height.
  gsap.core.globals().ScrollTrigger.addEventListener('refreshInit', onRefresh);
  const timeline = pinnedScene({ id: 'story-hero', stage, range: () => Math.min(innerHeight * 1.15, 1200), priority: 10 });
  timeline.to(hero.querySelector('.pf-name'), { scale: .77, xPercent: -4, y: -36, transformOrigin: 'left top', duration: .7 }, 0)
    .to(hero.querySelector('.pf-portrait-frame'), { scale: .86, xPercent: -12, y: -26, duration: .75 }, 0)
    .to(hero.querySelector('.pf-ambient'), { y: -75, scale: 1.08, duration: 1 }, 0)
    .to(hero.querySelectorAll('.hero-badge'), { y: -35, stagger: .04, duration: .6 }, 0)
    .to(hero.querySelector('.pf-lede'), { y: -25, opacity: .4, duration: .5 }, .1)
    .to(hero.querySelector('.pf-stats'), { y: -18, opacity: .45, duration: .5 }, .15)
    .to(hero.querySelector('.pf-scroll-cue'), { opacity: 0, duration: .15 }, 0)
    .to(heroGrid, { opacity: .12, duration: .52, ease: 'sine.inOut' }, .28)
    .to(hero.querySelector('.portrait-lace-anchor'), { y: -64, autoAlpha: 0, duration: .45, ease: 'sine.out' }, 0)
    .fromTo(about, { yPercent: 100 }, { yPercent: 0, duration: .55 }, .45)
    .fromTo(aboutGrid, { opacity: .28 }, { opacity: 1, duration: .4, ease: 'sine.out' }, .55)
    .fromTo(about.querySelector('h2'), { y: 40, scale: .92, transformOrigin: 'left center' }, { y: 0, scale: 1, duration: .4 }, .55)
    .fromTo(about.querySelectorAll('.pf-prose p'), { y: 28, opacity: .55 }, { y: 0, opacity: 1, stagger: .035, duration: .3 }, .6);
  timeline.fromTo(about.querySelectorAll('.pf-track'), { y: 20, opacity: .7 }, { y: 0, opacity: 1, stagger: .04, duration: .3 }, .65);
  timeline.fromTo(about.querySelectorAll('.motion-letter'), { yPercent: 110, rotation: 8, opacity: .25 },
    { yPercent: 0, rotation: 0, opacity: 1, stagger: { amount: .12 }, duration: .25 }, .55);
  const focus = event => {
    if (event.target.matches(':focus-visible') && hero.contains(event.target)) {
      window.scrollTo({ top: timeline.scrollTrigger.start, behavior: 'instant' });
    }
  };
  stage.addEventListener('focusin', focus);
  return { timeline, cleanup: () => { gsap.core.globals().ScrollTrigger.removeEventListener('refreshInit', onRefresh); stage.removeEventListener('focusin', focus); stage.classList.remove('is-hero-story'); stage.style.removeProperty('--scene-progress'); } };
}
