import { fullMotion, subscribeMotion } from '../../motionPreference';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { thumbnailFor } from '../../media';

const speed = 42;

export default function GalleryFilmstrip({ images, onPreview }) {
  const viewport = useRef(null);
  const original = useRef(null);
  const track = useRef(null);
  const tween = useRef(null);
  const pauseControl = useRef(null);
  const pauseRequested = useRef(false);
  const onScreen = useRef(false);
  const [paused, setPaused] = useState(false);
  const [copies, setCopies] = useState(2);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    const frame = viewport.current;
    const strip = track.current;
    const firstSet = original.current;
    let period = 0;

    const sync = () => {
      const width = firstSet.getBoundingClientRect().width;
      const enabled = width > 0 && fullMotion();
      setCanAnimate(enabled);
      if (!enabled) {
        tween.current?.kill();
        tween.current = null;
        strip.style.removeProperty('transform');
        return;
      }
      setCopies(Math.max(2, Math.ceil(frame.clientWidth / width) + 1));
      if (tween.current && width === period) return;
      const previous = tween.current?.progress() ?? 0;
      tween.current?.kill();
      period = width;
      tween.current = gsap.fromTo(strip, { x: 0 }, {
        x: -period, duration: period / speed, ease: 'none', repeat: -1,
        paused: pauseRequested.current || !onScreen.current,
      }).progress(previous);
    };

    const resize = new ResizeObserver(sync);
    resize.observe(frame);
    resize.observe(firstSet);
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen.current = entry.isIntersecting;
      tween.current?.paused(pauseRequested.current || !onScreen.current);
    });
    visibility.observe(frame);
    const unsubscribe = subscribeMotion(sync);
    window.addEventListener('portfolio:replay-motion', sync);
    sync();
    return () => {
      resize.disconnect();
      visibility.disconnect();
      unsubscribe();
      window.removeEventListener('portfolio:replay-motion', sync);
      tween.current?.kill();
      tween.current = null;
      strip.style.removeProperty('transform');
    };
  }, []);

  const pause = value => {
    pauseRequested.current = value;
    tween.current?.paused(value || !onScreen.current);
    setPaused(value);
  };

  const keepFocusedPhotoInView = event => {
    const button = event.target;
    if (!tween.current || !button.matches(':focus-visible')) return;
    pause(true);
    const photo = button.getBoundingClientRect();
    const frame = viewport.current.getBoundingClientRect();
    if (photo.left < frame.left + 8 || photo.right > frame.right - 8) {
      const set = original.current.getBoundingClientRect();
      tween.current.progress(Math.max(0, (photo.left - set.left - 16) / set.width));
    }
  };

  return (
    <>
      <div className="gallery-film-controls tech-marquee-controls">
        {canAnimate && <button type="button" ref={pauseControl} onClick={() => pause(!pauseRequested.current)}>{paused ? 'Resume gallery' : 'Pause gallery'}</button>}
      </div>
      <div className="pf-film" ref={viewport} data-loop={canAnimate ? '' : undefined}>
        <div className="gallery-film-track" ref={track}>
          {Array.from({ length: canAnimate ? copies : 1 }, (_, copy) => (
            <ul className="gallery-film-set" key={copy} ref={copy === 0 ? original : undefined} aria-hidden={copy > 0 ? true : undefined} onFocus={copy === 0 ? keepFocusedPhotoInView : undefined}>
              {images.map((image, index) => {
                const number = String(index + 1).padStart(2, '0');
                const photo = <><img src={thumbnailFor(image.src)} alt={copy === 0 ? image.alt : ''} width="240" height="300" loading="lazy" decoding="async" /><span className="pf-mono" aria-hidden="true">{number}</span></>;
                return <li key={image.src}>{copy === 0 ? (
                  <button className="gallery-photo" type="button" aria-label={`View ${image.alt}, photo ${number}`} onClick={event => onPreview(image.src, image.alt, event.currentTarget)}>{photo}</button>
                ) : (
                  <div className="gallery-photo" onClick={() => onPreview(image.src, image.alt, pauseControl.current)}>{photo}</div>
                )}</li>;
              })}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
