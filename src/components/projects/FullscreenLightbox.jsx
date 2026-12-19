import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RefreshCw,
  X,
} from 'lucide-react';
import { resolveProjectAsset } from '../../data/projects';

const SWIPE_THRESHOLD = 45;

/**
 * Fullscreen Screenshot Zoom Dialog (used strictly inside CaseStudyPage).
 * Native <dialog>.showModal() with zoom/fit toggle, prev/next, ArrowLeft/ArrowRight,
 * Escape close, touch swipe, portrait containment, and focus restoration.
 */
export function FullscreenLightbox({
  project,
  initialSlide = 0,
  onClose,
  returnFocusRef,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const stageRef = useRef(null);
  const swipeRef = useRef({ active: false, startX: 0, startY: 0 });

  const [slideIndex, setSlideIndex] = useState(initialSlide);
  const [isZoomed, setIsZoomed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [failedKey, setFailedKey] = useState('');

  const totalSlides = project.images.length;
  const activeSrc = resolveProjectAsset(project.images[slideIndex]);
  const activeCaption = project.captions[slideIndex] || `Screenshot ${slideIndex + 1}`;
  const currentKey = `${project.id}:${slideIndex}:${attempt}`;
  const isFailed = failedKey === currentKey;

  const resetScroll = useCallback(() => {
    if (stageRef.current) {
      stageRef.current.scrollTo({ top: 0, left: 0 });
    }
  }, []);

  const changeSlide = useCallback(
    (next) => {
      setSlideIndex((next + totalSlides) % totalSlides);
      setIsZoomed(false);
      resetScroll();
    },
    [totalSlides, resetScroll]
  );

  const goPrev = useCallback(() => changeSlide(slideIndex - 1), [changeSlide, slideIndex]);
  const goNext = useCallback(() => changeSlide(slideIndex + 1), [changeSlide, slideIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!dialog.open) {
      dialog.showModal();
    }

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 20);

    const opener = returnFocusRef?.current;

    return () => {
      window.clearTimeout(focusTimer);
      if (dialog.open) dialog.close();
      document.body.style.overflow = prevOverflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, [returnFocusRef]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      event.stopPropagation();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation();
      goNext();
    }
  };

  const handlePointerDown = (event) => {
    if (isZoomed || event.pointerType === 'mouse') return;
    swipeRef.current = { active: true, startX: event.clientX, startY: event.clientY };
  };

  const handlePointerUp = (event) => {
    if (!swipeRef.current.active || isZoomed) return;
    const dx = event.clientX - swipeRef.current.startX;
    const dy = event.clientY - swipeRef.current.startY;
    swipeRef.current.active = false;
    if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Fullscreen screenshots for ${project.fullTitle}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className="cn-lightbox"
    >
      <div className="cn-lightbox-shell" onKeyDown={handleKeyDown}>
        <div className="cn-lightbox-bar">
          <div className="cn-lightbox-meta">
            <span className="cn-lightbox-count">
              {slideIndex + 1} / {totalSlides}
            </span>
            <span className="cn-lightbox-caption">{activeCaption}</span>
          </div>

          <div className="cn-lightbox-actions">
            <button
              type="button"
              aria-pressed={isZoomed}
              onClick={() => setIsZoomed((prev) => !prev)}
              aria-label={isZoomed ? 'Fit screenshot to screen' : 'Zoom screenshot'}
              className="cn-lightbox-btn"
            >
              {isZoomed ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{isZoomed ? 'Fit' : 'Zoom'}</span>
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen viewer"
              className="cn-lightbox-btn cn-lightbox-close"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            swipeRef.current.active = false;
          }}
          className={`cn-lightbox-stage${isZoomed ? ' is-zoomed' : ''}`}
        >
          {isFailed ? (
            <div className="cn-reel-error" role="status">
              <p>Preview unavailable</p>
              <button
                type="button"
                onClick={() => {
                  setFailedKey('');
                  setAttempt((prev) => prev + 1);
                }}
                className="cn-lightbox-btn"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          ) : (
            <img
              key={currentKey}
              src={activeSrc}
              alt={`${project.fullTitle} — ${activeCaption}`}
              decoding="async"
              onError={() => setFailedKey(currentKey)}
              className={`cn-lightbox-img${slideIndex === 1 ? ' is-portrait' : ''}${isZoomed ? ' is-zoomed' : ''}`}
            />
          )}
        </div>

        <div className="cn-lightbox-footer">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screenshot"
            className="cn-lightbox-btn"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next screenshot"
            className="cn-lightbox-btn"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
