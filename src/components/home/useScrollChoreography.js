import { fullMotion, subscribeMotion } from '../../motionPreference';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createHeroScene } from './storyScenes';
import { createEntrance } from './entranceScene';

gsap.registerPlugin(ScrollTrigger);

/** One owner for homepage scroll transforms. All styles/pins revert on unmount. */
export default function useScrollChoreography(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();
    let disposed = false;
    const reloadKey = 'portfolio-story-reload-v5';
    let pendingRestore = null;
    try {
      if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
        const saved = JSON.parse(sessionStorage.getItem(reloadKey) || 'null');
        if (saved?.href === location.href && Date.now() - saved.time < 300000) pendingRestore = saved;
      }
    } catch { /* Native restoration remains available when storage is blocked. */ }
    const rememberScene = () => {
      const scene = ScrollTrigger.getAll().find(trigger => trigger.pin && scrollY >= trigger.start && scrollY <= trigger.end);
      try { sessionStorage.setItem(reloadKey, JSON.stringify({ href: location.href, time: Date.now(), id: scene?.vars.id, progress: scene?.progress, y: scrollY })); } catch { /* Optional enhancement only. */ }
    };
    window.addEventListener('pagehide', rememberScene);
    window.addEventListener('beforeunload', rememberScene);
    const initialize = () => media.add({
      all: 'all',
      desktop: '(min-width: 1024px) and (min-height: 700px)',
      heroDesktop: '(min-width: 1024px)',
    }, ({ conditions }) => {
      const { desktop } = conditions;
      const q = gsap.utils.selector(root);
      const distance = desktop ? 1 : .4;
      const scrub = (trigger, start = 'top 90%', end = 'top 38%') => ({ trigger, start, end, scrub: .35, invalidateOnRefresh: true });
      const settle = (nodes, trigger, vars = {}) => gsap.fromTo(nodes, { y: 24 * distance, opacity: .55, ...vars }, { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', stagger: .08, scrollTrigger: scrub(trigger), immediateRender: false });
      const heroScene = createHeroScene(root, conditions.heroDesktop);
      document.documentElement.dataset.scrollStory = 'active';
      createEntrance(root);
      // Load reveals live on child elements; scrub moves separate parent layers.
      if (!heroScene) {
      const hero = gsap.timeline({ scrollTrigger: scrub(q('#top')[0], 'top top', 'bottom top'), defaults: { ease: 'none' } });
      hero.to(q('.pf-name'), { y: -60 * distance }, 0)
        .to(q('.pf-hero-grid'), { opacity: .3, ease: 'sine.inOut' }, .15)
        .to(q('.pf-portrait-frame'), { scale: .92, y: -20 * distance }, 0)
        .to(q('.pf-lede'), { opacity: .35, y: -16 * distance }, 0)
        .to(q('.pf-scroll-cue'), { opacity: 0, y: -12 }, 0)
        .to(q('.pf-ambient'), { y: 42 * distance }, 0);
      if (conditions.heroDesktop) hero.to(q('.portrait-lace-anchor'), { y: -24 * distance, autoAlpha: 0, duration: .4, ease: 'sine.inOut' }, 0);
      hero.to(q('.badge-developer'), { y: -26 * distance }, 0)
        .to(q('.badge-editor'), { y: 18 * distance }, 0)
        .to(q('.badge-builder'), { y: -12 * distance }, 0)
        .to(q('.hero-glass-panel'), { y: 16 * distance }, 0);
      }
      const siteTrails = document.querySelector('.site-atmosphere .hero-silver-trails');
      if (siteTrails) gsap.to(siteTrails, {
        y: desktop ? -55 : -15, ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: .6 },
      });

      q('.pf-section-head').forEach(head => {
        if (heroScene && head.closest('#about')) return;
        const heading = head.querySelector('h2');
        const letters = heading.querySelectorAll('.motion-letter');
        if (letters.length) {
          // Scrub the masked-glyph treatment so headings follow scroll both ways.
          gsap.fromTo(letters, { yPercent: 110, rotation: 8, opacity: .25 }, {
            yPercent: 0, rotation: 0, opacity: 1, duration: 1,
            stagger: { amount: .22 }, ease: 'none', immediateRender: false,
            scrollTrigger: { ...scrub(head, 'top 92%', 'top 48%'), id: `type-${head.closest('section').id}` },
          });
        } else gsap.fromTo(heading, { y: 12 * distance }, { y: 0, ease: 'none', immediateRender: false, scrollTrigger: scrub(head) });
        settle(head.querySelector('.pf-kicker'), head);
      });
      if (!heroScene) settle(q('#about .pf-prose p'), q('#about .pf-prose')[0]);
      if (!heroScene) q('.pf-track').forEach(card => settle(card, card, { x: 0 }));
      q('.pf-stack-row').forEach(row => {
        const rowIndex = Array.from(row.parentElement.children).indexOf(row);
        gsap.fromTo(row, { x: (rowIndex % 2 ? 1 : -1) * 20 * distance, scale: .985 }, {
          x: 0, scale: 1, ease: 'none', immediateRender: false,
          scrollTrigger: scrub(row, 'top 94%', 'top 58%'),
        });
        settle(row.querySelector('h3'), row);
        gsap.fromTo(row.querySelectorAll('li'), { y: 12, opacity: .45, scale: .96 }, { y: 0, opacity: 1, scale: 1, stagger: desktop ? .04 : .015, ease: 'none', immediateRender: false, scrollTrigger: scrub(row, 'top 92%', 'top 55%') });
      });

      let focusedEntry = -1;
      const timeline = q('.pf-timeline')[0];
      const entries = q('[data-timeline-entry]');
      gsap.fromTo(timeline, { '--timeline-progress': 0 }, { '--timeline-progress': 1, ease: 'none', scrollTrigger: { ...scrub(timeline, 'top 78%', 'bottom 70%'), id: 'story-experience', onUpdate: self => {
        const index = Math.min(entries.length - 1, Math.floor(self.progress * entries.length));
        if (index === focusedEntry) return;
        entries[focusedEntry]?.classList.remove('is-story-focus');
        entries[index]?.classList.add('is-story-focus');
        focusedEntry = index;
      } } });
      gsap.timeline({ scrollTrigger: { id: 'story-stack-experience', trigger: q('#stack')[0], start: 'bottom 90%', endTrigger: q('#experience')[0], end: 'top 35%', scrub: .18 } })
        .to(q('#stack .pf-marquee'), { x: -24 * distance, ease: 'none' }, 0)
        .fromTo(q('#experience')[0], { '--entry-light': 0 }, { '--entry-light': 1, ease: 'none' }, 0);
      entries.forEach(entry => {
        gsap.fromTo(entry, { opacity: .78, x: -18 * distance, scale: .99 }, { opacity: 1, x: 0, scale: 1, ease: 'none', scrollTrigger: scrub(entry) });
        gsap.fromTo(entry.querySelectorAll('.pf-tl-head h3, .pf-tl-head .pf-mono, .pf-tl-company'),
          { y: 14 * distance, opacity: .55 },
          { y: 0, opacity: 1, stagger: .035, ease: 'none', immediateRender: false, scrollTrigger: scrub(entry, 'top 90%', 'top 48%') });
        ScrollTrigger.create({ trigger: entry, start: 'top 78%', end: 'bottom top', toggleClass: 'is-scroll-active' });
      });
      q('#experience .pf-panel').forEach((panel, index) => {
        gsap.fromTo(panel, { x: (index % 2 ? 1 : -1) * 22 * distance, scale: .985 }, {
          x: 0, scale: 1, ease: 'none', immediateRender: false,
          scrollTrigger: scrub(panel, 'top 94%', 'top 58%'),
        });
      });

      // Rise to full opacity on entry, hold while readable, then ease out near the top.
      const fadeThrough = (target, trigger, startOpacity, endOpacity) => {
        gsap.timeline({ data: 'viewport-fade', scrollTrigger: scrub(trigger, 'top 98%', 'bottom 12%'), defaults: { ease: 'sine.inOut' } })
          .fromTo(target, { opacity: startOpacity }, { opacity: 1, duration: .28, immediateRender: false })
          .to(target, { opacity: endOpacity, duration: .28 }, .72);
      };
      const fadeImage = (img, trigger) => fadeThrough(img, trigger, desktop ? .72 : .82, .88);
      const fadeContent = target => {
        gsap.set(target, { attr: { 'data-scroll-fade': '' } });
        fadeThrough(target, target, .84, .94);
      };
      q('.pf-section-head, .pf-professional-grid > section, .pf-stack-row, .pf-tl-head, .pf-panel, #gear .pf-container, #contact .pf-container').forEach(target => {
        if (heroScene && target.closest('#about')) return;
        fadeContent(target);
      });
      if (!heroScene) q('#about .pf-about').forEach(fadeContent);
      q('.showcase').forEach(fadeContent);
      const projectDeck = q('#work .deck-stage')[0];
      const projectSection = q('#work')[0];
      if (projectDeck && projectSection) {
        const canPin = desktop && projectDeck.offsetHeight + 180 < innerHeight;
        gsap.fromTo(projectDeck, { '--deck-spread': .72 }, {
          '--deck-spread': 1, ease: 'none',
          scrollTrigger: canPin ? {
            ...scrub(projectSection, 'top 76px', () => `+=${Math.round(innerHeight * .24)}`),
            id: 'featured-showcase', pin: true, anticipatePin: 1,
          } : scrub(projectDeck, 'top 95%', 'top 50%'),
        });
      }
      const videoDeck = q('#reel .deck-stage')[0];
      if (videoDeck) gsap.fromTo(videoDeck, { '--deck-spread': .72 }, {
        '--deck-spread': 1, ease: 'none', scrollTrigger: scrub(videoDeck, 'top 95%', 'top 50%'),
      });
      q('.pf-case-media, .pf-card-media, .pf-lead-media, .pf-reel-media, .gear-preview-item .gear-image, #experience .pf-certs button').forEach(media => {
        const img = media.querySelector('img');
        gsap.fromTo(media, { clipPath: `inset(${desktop ? 12 : 4}% ${desktop ? 6 : 0}% 0%)` }, { clipPath: 'inset(0% 0% 0%)', ease: 'none', immediateRender: false, scrollTrigger: scrub(media, 'top 95%', 'top 40%') });
        if (img) {
          fadeImage(img, media);
          gsap.fromTo(img, { scale: 1.12, y: 24 * distance }, { scale: 1, y: -8 * distance, ease: 'none', immediateRender: false, scrollTrigger: scrub(media, 'top 95%', 'bottom 15%') });
        }
      });
      q('.pf-film').forEach(fadeContent);
      const galleryPhotos = q('#gallery .gallery-film-set:first-child > li');
      const galleryViewport = q('#gallery .pf-film')[0];
      if (galleryPhotos.length && galleryViewport) {
        gsap.fromTo(galleryPhotos, { y: 26 * distance, opacity: .45, scale: .94, rotateZ: index => index % 2 ? 1.2 : -1.2 }, {
          y: 0, opacity: 1, scale: 1, rotateZ: 0, stagger: .045, ease: 'none', immediateRender: false,
          scrollTrigger: { ...scrub(galleryViewport, 'top 96%', 'top 38%'), id: 'gallery-photo-reveal' },
        });
      }
      q('.gear-preview-item').forEach(card => {
        settle(card.querySelector('h3'), card);
      });
      gsap.timeline({ scrollTrigger: { ...scrub(q('#gear')[0], 'top 90%', 'top 25%'), id: 'story-gear' } })
        .fromTo(q('#gear .gear-preview-item'), { y: 30 * distance, scale: .97 }, { y: 0, scale: 1, stagger: .08, ease: 'none', immediateRender: false });
      gsap.timeline({ scrollTrigger: { ...scrub(q('#contact')[0], 'top 90%', 'top 18%'), id: 'story-contact' }, defaults: { ease: 'none' } })
        .fromTo(q('.pf-contact-title'), { y: 40 * distance, scale: .94, clipPath: 'inset(0% 0% 70% 0%)', transformOrigin: 'left center' }, { y: 0, scale: 1, clipPath: 'inset(0% 0% -15% 0%)', duration: .6, immediateRender: false }, 0)
        .fromTo(q('.pf-contact-support'), { y: 20, opacity: .65 }, { y: 0, opacity: 1, duration: .5, immediateRender: false }, .15)
        .fromTo(q('.pf-contact-actions'), { y: 25 * distance }, { y: 0, duration: .45, immediateRender: false }, .3)
        .fromTo(q('#contact')[0], { '--finale-light': 0 }, { '--finale-light': 1, duration: 1 }, 0);
      gsap.fromTo(q('.pf-contact-title .motion-letter'), { yPercent: 110, rotation: 8, opacity: .25 }, {
        yPercent: 0, rotation: 0, opacity: 1, stagger: { amount: .3 }, ease: 'none',
        scrollTrigger: { ...scrub(q('#contact')[0], 'top 85%', 'top 40%'), id: 'type-contact' },
      });
      // Focused controls never remain in a partially masked/transparent entrance.
      const revealFocus = event => {
        if (!event.target.matches(':focus-visible')) return;
        gsap.getTweensOf(event.target.closest('.rv')).forEach(tween => {
          if (tween.parent?.data !== 'viewport-fade') tween.progress(1);
        });
      };
      root.addEventListener('focusin', revealFocus);
      const anchor = event => {
        const { id, behavior } = event.detail || {};
        const projectScene = id === 'work' ? ScrollTrigger.getById('featured-showcase') : null;
        const top = id === 'about' ? heroScene?.timeline.scrollTrigger.end : projectScene?.start;
        if (top != null) {
          event.preventDefault();
          window.scrollTo({ top, behavior });
        }
      };
      window.addEventListener('portfolio:story-anchor', anchor);
      return () => { heroScene?.cleanup(); entries.forEach(entry => entry.classList.remove('is-story-focus')); delete document.documentElement.dataset.scrollStory; window.removeEventListener('portfolio:story-anchor', anchor); root.removeEventListener('focusin', revealFocus); };
    }, root);

    // Font/image settlement and responsive layout changes invalidate travel distances.
    let refreshTimer;
    const refresh = () => { if (disposed) return; clearTimeout(refreshTimer); refreshTimer = setTimeout(() => {
      if (disposed) return;
      ScrollTrigger.sort(); ScrollTrigger.refresh();
      if (pendingRestore && (!document.fonts || document.fonts.status === 'loaded')) {
        const saved = pendingRestore;
        pendingRestore = null;
        const scene = saved.id ? ScrollTrigger.getById(saved.id) : null;
        const fallback = saved.id === 'story-videos' ? root.querySelector('#reel') : saved.id === 'featured-showcase' ? root.querySelector('#work') : null;
        const y = scene ? scene.start + (scene.end - scene.start) * saved.progress : fallback ? fallback.getBoundingClientRect().top + scrollY : saved.y;
        window.scrollTo({ top: y, behavior: 'instant' });
        ScrollTrigger.update();
        try { sessionStorage.removeItem(reloadKey); } catch { /* No persistence required. */ }
      }
    }, 100); };
    const diagnose = () => {
      if (!import.meta.env.DEV || !new URLSearchParams(location.search).has('motionDebug')) return;
      const hero = ScrollTrigger.getById('story-hero');
      console.info('[Scroll diagnostics]', {
        gsap: gsap.version, registered: Boolean(gsap.core.globals().ScrollTrigger), mounted: Boolean(root.querySelector('#top')),
        viewport: [innerWidth, innerHeight], reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
        fullMotion: fullMotion(),
        triggerCount: ScrollTrigger.getAll().length,
        triggers: ScrollTrigger.getAll().map(t => ({ id: t.vars.id || 'section', start: t.start, end: t.end, progress: t.progress, pinned: Boolean(t.pin), active: t.isActive })),
        hero: hero ? { progress: hero.progress, heading: getComputedStyle(root.querySelector('.pf-name')).transform, portrait: getComputedStyle(root.querySelector('.pf-portrait-frame')).transform } : 'Skipped: check motion preference, desktop width, available height and content fit',
      });
    };
    const replay = event => { media.revert(); if (event.detail === 'hero') window.scrollTo({ top: 0, behavior: 'instant' }); start(); refresh(); requestAnimationFrame(diagnose); };
    const start = () => {
      if (!fullMotion()) return;
      try {
        initialize();
      } catch (error) {
        media.revert();
        root.querySelector('.hero-about-scene')?.classList.remove('is-hero-story');
        delete document.documentElement.dataset.scrollStory;
        console.error('Portfolio motion could not initialize', error);
      }
    };
    const switchMotion = (next, previous) => {
      if (next.effective === previous.effective) return;
      pendingRestore = null;
      const y = window.scrollY;
      const story = ScrollTrigger.getById('story-hero');
      const line = Math.min(160, innerHeight * .25);
      const pinned = story && y >= story.start && y <= story.end;
      const section = pinned
        ? root.querySelector(story.progress >= .55 ? '#about' : '#top')
        : [...root.querySelectorAll('.pf-section')].find(element => {
          const rect = element.getBoundingClientRect();
          return rect.bottom > line && rect.top < innerHeight;
        });
      const offset = pinned ? (section?.id === 'about' ? line : 0) : section?.getBoundingClientRect().top;
      media.revert();
      start();
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      const nextStory = ScrollTrigger.getById('story-hero');
      let target = section ? scrollY + section.getBoundingClientRect().top - offset : y;
      if (nextStory && section?.id === 'about') target = nextStory.end;
      window.scrollTo({ top: target, behavior: 'instant' });
      ScrollTrigger.update();
      refresh();
    };
    const unsubscribe = subscribeMotion(switchMotion);
    start();
    if (import.meta.env.DEV) { window.addEventListener('portfolio:replay-motion', replay); window.addEventListener('portfolio:diagnose-motion', diagnose); requestAnimationFrame(diagnose); }
    document.fonts?.ready.then(refresh);
    // Pinning rounds a section by a fraction of a pixel. Refreshing on that rebuilds every trigger
    // mid-scroll, so compare against the last accepted size and ignore sub-pixel changes.
    const sizes = new WeakMap();
    const resize = new ResizeObserver(entries => {
      let changed = false;
      entries.forEach(({ target, contentRect: { width, height } }) => {
        const last = sizes.get(target);
        if (last && Math.abs(last.width - width) < 1 && Math.abs(last.height - height) < 1) return;
        sizes.set(target, { width, height });
        changed = true;
      });
      if (changed) refresh();
    });
    root.querySelectorAll('.pf-section, .hero-about-scene').forEach(el => resize.observe(el));
    refresh();
    return () => { disposed = true; unsubscribe(); clearTimeout(refreshTimer); window.removeEventListener('portfolio:replay-motion', replay); window.removeEventListener('portfolio:diagnose-motion', diagnose); window.removeEventListener('pagehide', rememberScene); window.removeEventListener('beforeunload', rememberScene); resize.disconnect(); media.revert(); };
  }, [rootRef]);
}
