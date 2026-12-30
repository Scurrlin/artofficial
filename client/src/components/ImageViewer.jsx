import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { brandIconSize, copyPrompt, downloadImage, looksLikeJson, optimizedImageUrl, placeholderImageUrl, responsiveSrcSet } from '../utils';
import { IMAGE_MODELS } from '../constants';

const SIZES = '(max-width: 899px) 100vw, (orientation: portrait) 100vw, 90vh';
const UP_NEXT_SIZES = '(max-width: 899px) 50vw, (orientation: portrait) 50vw, 292px';
const GLIDE = 'cubic-bezier(0.4, 0, 0.1, 1)';
const FADE_IN = [{ opacity: 0 }, { opacity: 1 }];
const FADE_OUT = [{ opacity: 1 }, { opacity: 0 }];
// Enough to fill the panel on a large monitor. Phones and tablets show the first four (index.css).
const UP_NEXT_COUNT = 5;

const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const cardImage = (id) => document.querySelector(`[data-post-image="${id}"]`);

const animate = (element, frames, options) =>
  element?.animate?.(frames, { easing: 'ease', fill: 'both', ...options, ...(calm() && { duration: 1, delay: 0 }) });

const formatPrompt = (prompt) => {
  if (!looksLikeJson(prompt)) return prompt;
  try {
    return JSON.stringify(JSON.parse(prompt), null, 2);
  } catch {
    return prompt;
  }
};

const IconButton = ({ label, title, path, children, onClick, ref }) => (
  <button ref={ref} type="button" aria-label={label} title={title} onClick={onClick} className="viewer-icon">
    {children ?? (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={path} />
      </svg>
    )}
  </button>
);

/* The site header stays visible and usable above this, so it isn't a modal dialog. Home makes the feed inert. */
const ImageViewer = ({ posts, startId, onClose }) => {
  // The last layer is the open image. Any before it are still being faded over.
  const [layers, setLayers] = useState(() => [{ key: 0, index: Math.max(0, posts.findIndex((post) => post._id === startId)) }]);
  const { key: openKey, index } = layers.at(-1);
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
  const nameRef = useRef(null);
  const modelRef = useRef(null);
  const bodyRef = useRef(null);
  const closeButtonRef = useRef(null);
  const busyRef = useRef(false);
  const directionRef = useRef(1);
  const failedRef = useRef(new Set());
  const touchRef = useRef(null);
  const stopRef = useRef(null);

  // The image grows out of its card and the details follow once it has nearly landed. Closing clears the details
  // first, then the image settles back into its card. The card is hidden meanwhile, so there's only ever one copy.
  const play = useCallback(async (id, back = false) => {
    document.documentElement.classList.toggle('header-solid', !back);
    const image = imageRef.current;
    const card = cardImage(id);
    const from = card?.getBoundingClientRect();
    const full = image.getBoundingClientRect();
    // Scrolled past the image on a phone, there's nothing on screen to shrink, so it just fades.
    const grows = from && full.width && full.bottom > rootRef.current.offsetTop;
    const run = (element, frames, options) => animate(element, back ? [...frames].reverse() : frames, options);
    const move = { duration: back ? 440 : 520, easing: GLIDE };
    const details = back ? { duration: 120 } : { duration: 260, delay: 300 };
    const animations = [
      run(veilRef.current, FADE_IN, back ? { duration: 340, delay: 100 } : { duration: 340 }),
      run(infoRef.current, FADE_IN, details),
      run(viewRef.current, FADE_IN, { ...details, pseudoElement: '::before' }),
    ];
    if (grows) {
      const scale = from.width / full.width;
      const corner = `${parseFloat(getComputedStyle(card.parentElement).borderTopLeftRadius) / scale}px`;
      animations.push(
        run(image, [
          { transform: `translate(${from.left - full.left}px, ${from.top - full.top}px) scale(${scale})` },
          { transform: 'none' },
        ], move),
        run(image, [{ borderRadius: `${corner} ${corner} 0 0` }, { borderRadius: getComputedStyle(image).borderRadius }], move),
      );
      card.style.visibility = 'hidden';
    } else {
      animations.push(run(image, FADE_IN, { duration: 260 }));
    }
    const showCard = () => { if (card) card.style.visibility = ''; };
    const stop = () => {
      animations.forEach((animation) => animation?.cancel());
      showCard();
    };
    stopRef.current = stop;
    const finished = await Promise.all(animations.map((animation) => animation?.finished)).then(() => true, () => false);
    if (!finished) return;
    // Going back, the last frame has to hold until the viewer unmounts.
    if (back) showCard();
    else stop();
  }, []);

  const placeVeil = useCallback(() => {
    const header = document.querySelector('header')?.offsetHeight ?? 0;
    rootRef.current.style.setProperty('--viewer-top', `${header}px`);
    veilRef.current.style.top = `${window.scrollY + header}px`;
  }, []);

  const unlockScroll = () => {
    document.documentElement.classList.remove('viewer-open', 'header-solid');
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
      stopRef.current?.();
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
    setLayers((current) => current.slice(-1));
    await play(post._id, true);
    flushSync(onClose);
    card?.querySelector('[data-open-image]')?.focus({ preventScroll: true });
  }, [onClose, placeVeil, play, post._id]);

  const step = useCallback(async (offset) => {
    if (busyRef.current || posts.length < 2) return;
    busyRef.current = true;
    directionRef.current = Math.sign(offset);
    const fades = [nameRef, modelRef, bodyRef].map((ref) => animate(ref.current, FADE_OUT, { duration: 110 }));
    await Promise.allSettled(fades.map((fade) => fade?.finished));
    setLayers((current) => {
      const { key, index: from } = current.at(-1);
      return [...current, { key: key + 1, index: (from + offset + posts.length) % posts.length }];
    });
    busyRef.current = false;
  }, [posts.length]);

  // The next image fades in over the last one, along with its details. The buttons hold still.
  const shownKeyRef = useRef(openKey);
  useLayoutEffect(() => {
    if (shownKeyRef.current === openKey) return;
    shownKeyRef.current = openKey;
    infoRef.current.scrollTop = 0;
    viewRef.current.scrollTo?.({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
    const [fade] = [imageRef, nameRef, modelRef, bodyRef].map((ref) => animate(ref.current, FADE_IN, { duration: 320 }));
    Promise.resolve(fade?.finished).then(
      () => setLayers((current) => current.slice(current.findIndex((layer) => layer.key === openKey))),
      () => {},
    );
  }, [openKey]);

  // Skip an image that won't load, and give up once none of them do.
  const handleImageError = () => {
    failedRef.current.add(post._id);
    if (failedRef.current.size >= posts.length) onClose();
    else setLayers((current) => [
      ...current.slice(0, -1),
      { key: openKey + 1, index: (index + directionRef.current + posts.length) % posts.length },
    ]);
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
      const fades = [rootRef, veilRef].map((ref) => animate(ref.current, FADE_OUT, { duration: 200 }));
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
          {layers.map((layer) => {
            const { _id, photo, prompt } = posts[layer.index];
            const open = layer.key === openKey;
            return (
              <img
                key={layer.key}
                ref={open ? imageRef : null}
                className="viewer-image"
                src={optimizedImageUrl(photo)}
                srcSet={responsiveSrcSet(photo)}
                sizes={SIZES}
                alt={open ? prompt : ''}
                decoding="sync"
                // The card's own copy shows until the larger one arrives.
                style={{ backgroundImage: `url("${cardImage(_id)?.querySelector('img:not(button img)')?.currentSrc || placeholderImageUrl(photo)}")` }}
                onError={open ? handleImageError : undefined}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              />
            );
          })}
          <div ref={infoRef} className="viewer-info guide-scroll">
            <div className="viewer-top">
              <p ref={nameRef} className="viewer-name">{post.name}</p>
              <div className="viewer-controls">
                {posts.length > 1 && (
                  <>
                    <IconButton label="Previous image" path="M15 5l-7 7 7 7" onClick={() => step(-1)} />
                    <IconButton label="Next image" path="M9 5l7 7-7 7" onClick={() => step(1)} />
                  </>
                )}
                <IconButton ref={closeButtonRef} label="Close" path="M5 5l14 14M19 5L5 19" onClick={close} />
              </div>
            </div>
            <div className="viewer-actions">
              {model && (
                <p ref={modelRef} className="viewer-model">
                  <img src={model.iconLogo} alt="" style={{ width: `${brandIconSize(model)}px` }} />
                  <span>{model.label}</span>
                </p>
              )}
              <div className="viewer-controls">
                {/* The same two icons as the cards, sized to match the drawn width of the X above them. */}
                <IconButton label="Copy prompt" title="Copy prompt" onClick={() => copyPrompt(post.prompt)}>
                  <img src="/copy.svg" alt="" className="h-4.5 w-4.5" />
                </IconButton>
                <IconButton label="Download image" title="Download image" onClick={() => downloadImage(post._id, post.photo)}>
                  <svg viewBox="0 0 32 32" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                    <path d="M26 24v4H6v-4H4v4a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2v-4zM15 3v17.17l-4.59-4.58L9 17l7 7 7-7-1.41-1.41L17 20.17V3z" />
                  </svg>
                </IconButton>
              </div>
            </div>
            <div ref={bodyRef} className="viewer-body">
              <p className={`viewer-prompt ${looksLikeJson(post.prompt) ? 'font-mono! text-xs' : 'text-[15px]'}`}>
                {formatPrompt(post.prompt)}
              </p>
              {upNext.length > 0 && (
                <div className="viewer-up-next">
                  {/* Keyed by position, so the button that was pressed keeps the keyboard focus. */}
                  {upNext.map((next, i) => (
                    <button key={i} type="button" aria-label={`Up next: ${next.prompt}`} onClick={() => step(i + 1)}>
                      <img
                        key={next._id}
                        src={optimizedImageUrl(next.photo, 640)}
                        srcSet={responsiveSrcSet(next.photo)}
                        sizes={UP_NEXT_SIZES}
                        alt=""
                        loading="lazy"
                        onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ImageViewer;
