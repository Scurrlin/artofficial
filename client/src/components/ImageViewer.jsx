import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { copyPrompt, downloadImage, looksLikeJson, optimizedImageUrl, placeholderImageUrl, responsiveSrcSet } from '../utils';
import { IMAGE_MODELS } from '../constants';

const SIZES = '(max-width: 899px) 100vw, 90vh';
const EASE = 'cubic-bezier(0.22, 0.8, 0.24, 1)';
const FADE = [{ opacity: 0 }, { opacity: 1 }];
const UP_NEXT_COUNT = 3;

const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const cardImage = (id) => document.querySelector(`[data-post-image="${id}"]`);

const animate = (element, frames, options) =>
  element?.animate?.(frames, { easing: EASE, fill: 'both', ...options, ...(calm() && { duration: 1 }) });

const formatPrompt = (prompt) => {
  if (!looksLikeJson(prompt)) return prompt;
  try {
    return JSON.stringify(JSON.parse(prompt), null, 2);
  } catch {
    return prompt;
  }
};

const IconButton = ({ label, path, className, onClick, ref }) => (
  <button ref={ref} data-viewer-fade type="button" aria-label={label} onClick={onClick} className={`viewer-icon viewer-button ${className}`}>
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  </button>
);

/* The site header stays visible and usable above this, so it isn't a modal dialog. Home makes the feed inert. */
const ImageViewer = ({ posts, startId, onClose }) => {
  const [index, setIndex] = useState(() => Math.max(0, posts.findIndex((post) => post._id === startId)));
  const post = posts[index];
  const model = IMAGE_MODELS.find((m) => m.id === post.modelId);
  const upNext = Array.from(
    { length: Math.min(UP_NEXT_COUNT, posts.length - 1) },
    (_, i) => posts[(index + i + 1) % posts.length],
  );

  const rootRef = useRef(null);
  const veilRef = useRef(null);
  const viewRef = useRef(null);
  const infoRef = useRef(null);
  const imageRef = useRef(null);
  const upNextRef = useRef(null);
  const closeButtonRef = useRef(null);
  const busyRef = useRef(false);
  const directionRef = useRef(1);
  const failedRef = useRef(new Set());
  const touchRef = useRef(null);

  // The image grows out of its card, and back into it on the way out.
  const play = useCallback(async (id, back = false) => {
    const image = imageRef.current;
    const card = cardImage(id)?.getBoundingClientRect();
    const full = image.getBoundingClientRect();
    const options = { duration: back ? 320 : 460, direction: back ? 'reverse' : 'normal' };
    // Scrolled past the image on a phone, there's nothing on screen to shrink, so it just fades.
    const grow = card && full.width && full.bottom > rootRef.current.offsetTop
      ? [
          { transform: `translate(${card.left - full.left}px, ${card.top - full.top}px) scale(${card.width / full.width})` },
          { transform: 'none' },
        ]
      : FADE;
    const animations = [
      animate(image, grow, options),
      animate(veilRef.current, FADE, options),
      animate(viewRef.current, FADE, { ...options, pseudoElement: '::before' }),
      ...[...rootRef.current.querySelectorAll('[data-viewer-fade]')].map((element) => animate(element, FADE, options)),
    ].filter(Boolean);
    await Promise.allSettled(animations.map((animation) => animation.finished));
    // Going back, the last frame has to hold until the viewer unmounts.
    if (!back) animations.forEach((animation) => animation.cancel());
  }, []);

  const placeVeil = useCallback(() => {
    const header = document.querySelector('header')?.offsetHeight ?? 0;
    rootRef.current.style.setProperty('--viewer-top', `${header}px`);
    veilRef.current.style.top = `${window.scrollY + header}px`;
  }, []);

  const unlockScroll = () => {
    document.documentElement.classList.remove('viewer-open');
    document.documentElement.style.removeProperty('--scrollbar');
  };

  useLayoutEffect(() => {
    const root = document.documentElement;
    // The header and page add the hidden scrollbar's width to their padding (App.jsx), so nothing shifts.
    root.style.setProperty('--scrollbar', `${window.innerWidth - root.clientWidth}px`);
    root.classList.add('viewer-open');
    placeVeil();
    window.addEventListener('resize', placeVeil);
    window.addEventListener('scroll', placeVeil, { passive: true });
    closeButtonRef.current.focus({ preventScroll: true });

    busyRef.current = true;
    play(startId).then(() => { busyRef.current = false; });

    return () => {
      window.removeEventListener('resize', placeVeil);
      window.removeEventListener('scroll', placeVeil);
      unlockScroll();
    };
  }, [placeVeil, play, startId]);

  const close = useCallback(async () => {
    if (busyRef.current) return;
    busyRef.current = true;
    const card = cardImage(post._id);
    const rect = card?.getBoundingClientRect();
    if (rect && (rect.bottom < 90 || rect.top > window.innerHeight - 40)) {
      card.scrollIntoView({ block: 'center' });
      placeVeil();
    }
    await play(post._id, true);
    flushSync(onClose);
    card?.querySelector('[data-open-image]')?.focus({ preventScroll: true });
  }, [onClose, placeVeil, play, post._id]);

  const step = useCallback(async (offset) => {
    if (busyRef.current || posts.length < 2) return;
    busyRef.current = true;
    directionRef.current = Math.sign(offset);
    const fades = [imageRef, upNextRef].map((ref) => animate(ref.current, [...FADE].reverse(), { duration: 130 }));
    await Promise.allSettled(fades.map((fade) => fade?.finished));
    setIndex((current) => (current + offset + posts.length) % posts.length);
    busyRef.current = false;
  }, [posts.length]);

  // The next image fades in where the last one faded out.
  const shownIdRef = useRef(post._id);
  useLayoutEffect(() => {
    if (shownIdRef.current === post._id) return;
    shownIdRef.current = post._id;
    [viewRef, infoRef].forEach((ref) => { ref.current.scrollTop = 0; });
    [imageRef, upNextRef].forEach((ref) => animate(ref.current, FADE, { duration: 200 }));
  }, [post._id]);

  // Skip an image that won't load, and give up once none of them do.
  const handleImageError = () => {
    failedRef.current.add(post._id);
    if (failedRef.current.size >= posts.length) onClose();
    else setIndex((current) => (current + directionRef.current + posts.length) % posts.length);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') step(-1);
      if (event.key === 'ArrowRight') step(1);
    };
    // Back to Top, Create and the logo all leave the image. This runs before their own click handlers, so the
    // page can already scroll again when Back to Top asks it to.
    const handleHeaderClick = async (event) => {
      if (!event.target.closest?.('header')) return;
      busyRef.current = true;
      unlockScroll();
      const fades = [rootRef, veilRef].map((ref) => animate(ref.current, [...FADE].reverse(), { duration: 200 }));
      await Promise.allSettled(fades.map((fade) => fade?.finished));
      onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('click', handleHeaderClick, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('click', handleHeaderClick, true);
    };
  }, [close, onClose, step]);

  // Have the neighbours ready before they're asked for.
  useEffect(() => {
    if (posts.length < 2) return;
    [1, -1].forEach((offset) => {
      const { photo } = posts[(index + offset + posts.length) % posts.length];
      const image = new Image();
      image.sizes = SIZES;
      image.srcset = responsiveSrcSet(photo);
      image.src = optimizedImageUrl(photo);
    });
  }, [index, posts]);

  const handleTouchStart = ({ touches }) => {
    touchRef.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
  };

  const handleTouchEnd = ({ changedTouches }) => {
    const start = touchRef.current;
    touchRef.current = null;
    // Zoomed in, a drag moves around the image instead.
    if (!start || (window.visualViewport?.scale ?? 1) > 1.01) return;
    const x = changedTouches[0].clientX - start.x;
    const y = changedTouches[0].clientY - start.y;
    if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) step(x < 0 ? 1 : -1);
  };

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <>
      <div ref={veilRef} className="viewer-veil" />
      <div ref={rootRef} role="dialog" aria-label="Full-size image" className="viewer">
        <div ref={viewRef} className="viewer-layout guide-scroll" onClick={closeOnBackdrop}>
          <img
            key={post._id}
            ref={imageRef}
            className="viewer-image"
            src={optimizedImageUrl(post.photo)}
            srcSet={responsiveSrcSet(post.photo)}
            sizes={SIZES}
            alt={post.prompt}
            // The card's own copy shows until the larger one arrives.
            style={{ backgroundImage: `url("${cardImage(post._id)?.querySelector('img')?.currentSrc || placeholderImageUrl(post.photo)}")` }}
            onError={handleImageError}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          />
          <div ref={infoRef} data-viewer-fade className="viewer-info guide-scroll">
            <div className="viewer-credit">
              <p className="font-semibold text-[15px]">{post.name}</p>
              {model && <p className="text-[13px] text-[#b9bfd0] whitespace-nowrap">{model.label}</p>}
            </div>
            <p
              key={post._id}
              tabIndex={0}
              className={`viewer-prompt guide-scroll ${looksLikeJson(post.prompt) ? 'font-mono! text-xs' : 'text-[15px]'}`}
            >
              {formatPrompt(post.prompt)}
            </p>
            {upNext.length > 0 && (
              <div ref={upNextRef} className="viewer-up-next">
                <p className="mb-2 text-[13px] text-[#b9bfd0]">Up next</p>
                <div className="viewer-up-next-images">
                  {/* Keyed by position, so the button that was pressed keeps the keyboard focus. */}
                  {upNext.map((next, i) => (
                    <button key={i} type="button" aria-label={`Up next: ${next.prompt}`} onClick={() => step(i + 1)}>
                      <img
                        key={next._id}
                        src={optimizedImageUrl(next.photo, 640)}
                        srcSet={responsiveSrcSet(next.photo)}
                        sizes="(max-width: 899px) 100vw, 292px"
                        alt=""
                        loading="lazy"
                        onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="viewer-actions">
              <button type="button" className="viewer-button" onClick={() => copyPrompt(post.prompt)}>Copy prompt</button>
              <button type="button" className="viewer-button" onClick={() => downloadImage(post._id, post.photo)}>Download image</button>
            </div>
          </div>
          {posts.length > 1 && (
            <>
              <IconButton label="Previous image" path="M15 5l-7 7 7 7" className="viewer-previous" onClick={() => step(-1)} />
              <IconButton label="Next image" path="M9 5l7 7-7 7" className="viewer-next" onClick={() => step(1)} />
            </>
          )}
        </div>
        <IconButton ref={closeButtonRef} label="Close" path="M5 5l14 14M19 5L5 19" className="viewer-close" onClick={close} />
      </div>
    </>
  );
};

export default ImageViewer;
