import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LUXURY_EASE } from '@/components/animations/MotionPrimitives';

/**
 * Full-screen editorial lightbox with keyboard navigation (ArrowLeft, ArrowRight, Esc)
 * and mobile horizontal swipe support.
 */
export function GalleryLightbox({ items, activeIndex, onClose, onChangeIndex }) {
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  const goPrev = () => {
    if (!items.length) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const goNext = () => {
    if (!items.length) return;
    onChangeIndex((activeIndex + 1) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  return (
    <AnimatePresence>
      {activeItem && (
        <motion.div
          key="vk-gallery-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.28 }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#082D22]/95 backdrop-blur-lg p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Image gallery viewer: ${activeItem.title}`}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-[#FAF6ED]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-numeric text-xs uppercase tracking-[0.22em] text-[#BF9959]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </p>
              <p className="font-display text-xl sm:text-2xl mt-0.5">{activeItem.title}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-11 w-11 items-center justify-center border border-[#BF9959]/45 text-[#FAF6ED] hover:bg-[#BF9959] hover:text-[#082D22] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="hidden sm:flex absolute left-0 md:left-4 z-10 h-12 w-12 items-center justify-center border border-[#BF9959]/40 bg-[#082D22]/75 text-[#FAF6ED] hover:bg-[#BF9959] hover:text-[#082D22] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.img
              key={activeItem.id}
              src={activeItem.src}
              alt={activeItem.alt}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="max-h-[72vh] max-w-full object-contain border border-[#BF9959]/25 shadow-2xl"
            />

            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="hidden sm:flex absolute right-0 md:right-4 z-10 h-12 w-12 items-center justify-center border border-[#BF9959]/40 bg-[#082D22]/75 text-[#FAF6ED] hover:bg-[#BF9959] hover:text-[#082D22] transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Caption & Mobile Controls */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#BF9959]/20 pt-4 text-[#FAF6ED]/85"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm text-center sm:text-left">{activeItem.caption}</p>
            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="flex h-11 w-11 items-center justify-center border border-[#BF9959]/45 text-[#FAF6ED]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="flex h-11 w-11 items-center justify-center border border-[#BF9959]/45 text-[#FAF6ED]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
