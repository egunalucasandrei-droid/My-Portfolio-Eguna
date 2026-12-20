import { gsap } from 'gsap';

// Entrance owns children/clip masks; the scrub engine owns their parent transforms.
export function createEntrance(root) {
  const q = gsap.utils.selector(root);
  const timeline = gsap.timeline({ id: 'home-entrance', defaults: { duration: .65, ease: 'power3.out' } });
  timeline.from(q('#top .hero-silver-trails, #top .hero-v3-dots'), { opacity: 0 }, 0)
    .fromTo(document.querySelector('.pf-nav-inner'), { y: -16, opacity: 0 }, { y: 0, opacity: 1 }, .05)
    .fromTo(q('.pf-eyebrow'), { y: 16, opacity: 0 }, { y: 0, opacity: 1 }, .1)
    // The tight line-height leaves descenders below the box, so the mask extends past its bottom edge.
    .fromTo(q('.pf-name .line'), { y: 35, clipPath: 'inset(125% 0% -25% 0%)' }, { y: 0, clipPath: 'inset(0% 0% -25% 0%)', stagger: .08 }, .18)
    .fromTo(q('.pf-role, .pf-lede'), { clipPath: 'inset(100% 0 0)' }, { clipPath: 'inset(0%)', stagger: .08 }, .35)
    .fromTo(q('.pf-portrait-frame img'), { scale: .85, y: 36, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: .85 }, .3)
    .fromTo(q('.pf-cta > *, .pf-stats > div'), { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: .04 }, .55)
    .fromTo(q('.pf-scroll-cue'), { clipPath: 'inset(100% 0 0)' }, { clipPath: 'inset(0%)', duration: .3 }, 1.15);
  // A restored mid-page session must not hide its hero while scroll state is restored.
  if (scrollY > 100) timeline.progress(1);
  return timeline;
}
