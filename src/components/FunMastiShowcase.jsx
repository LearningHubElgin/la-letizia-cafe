import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { FUN_MASTI_ITEMS } from '../data/funMastiData';
import PhotoContactBadge from './PhotoContactBadge';

const AUTO_SLIDE_MS = 4200;

export default function FunMastiShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(null);

  const total = FUN_MASTI_ITEMS.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || lightboxIndex !== null || total <= 1) {
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const timer = window.setInterval(goNext, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, lightboxIndex, total, goNext]);

  const openLightbox = useCallback((idx) => {
    setActiveIndex(idx);
    setLightboxIndex(idx);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrevLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      const nextIdx = (prev - 1 + total) % total;
      setActiveIndex(nextIdx);
      return nextIdx;
    });
  }, [total]);

  const showNextLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      const nextIdx = (prev + 1) % total;
      setActiveIndex(nextIdx);
      return nextIdx;
    });
  }, [total]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrevLightbox();
      if (e.key === 'ArrowRight') showNextLightbox();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrevLightbox, showNextLightbox]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  if (total === 0) return null;

  const activeItem = FUN_MASTI_ITEMS[activeIndex];
  const lightboxItem =
    lightboxIndex !== null && FUN_MASTI_ITEMS[lightboxIndex]
      ? FUN_MASTI_ITEMS[lightboxIndex]
      : null;

  return (
    <section
      id="fun-masti"
      data-scroll-reveal
      className="scroll-mt-24 relative overflow-hidden bg-[#1A110B] text-[#FAF6F0] border-t border-[#B8860B]/20 min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] flex flex-col justify-between py-12 sm:py-16 lg:py-20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Full-Bleed Background Memories Layer */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {FUN_MASTI_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={item.id}
              src={item.imageUrl}
              alt=""
              loading={idx < 2 ? 'eager' : 'lazy'}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          );
        })}
        {/* Clean Readable Gradient Veil */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#140C07]/90 via-[#140C07]/48 to-[#140C07]/68" />
      </div>

      {/* Top Section Header */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
        <div>
          <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#F2EAE0]/90 font-semibold mb-1.5">
            Good Times &amp; Hangouts
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#FAF6F0]">
            Fun &amp; Masti
          </h2>
          <p className="text-sm sm:text-base text-[#FAF6F0]/80 mt-1.5 max-w-xl">
            After-college meet-ups, rooftop celebrations, foosball battles, and
            late-night laughter with your squad.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? 'Pause auto slide' : 'Resume auto slide'}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6F0]/92 hover:bg-[#FAF6F0] text-xs font-semibold text-[#2C1E16] transition-colors cursor-pointer shadow-sm"
          >
            {isAutoPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-[#C86D51]" />
                Pause Slide
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[#C86D51]" />
                Auto Slide
              </>
            )}
          </button>
          <Link
            to="/gallery"
            className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#FAF6F0] hover:text-[#C86D51] transition-colors"
          >
            Full Gallery
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Bottom Moment Caption & Controls */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div key={activeItem.id} className="interior-caption-enter max-w-xl space-y-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0]/92 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2C1E16]">
              <Sparkles className="w-3 h-3 text-[#C86D51]" />
              {activeItem.mood}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6F0]/75">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[#FAF6F0] leading-tight drop-shadow-sm">
            {activeItem.title}
          </h3>
          <p className="text-sm sm:text-base text-[#FAF6F0]/85 leading-relaxed">
            {activeItem.caption}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          {/* Slide Arrows & Dots */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous Fun and Masti photo"
              className="w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-md transition-transform duration-200 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-[#1A110B]/70 backdrop-blur-sm border border-[#FAF6F0]/15">
              {FUN_MASTI_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to ${item.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-5 bg-[#C86D51]'
                      : 'w-1.5 bg-[#FAF6F0]/45 hover:bg-[#FAF6F0]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next Fun and Masti photo"
              className="w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-md transition-transform duration-200 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/reserve"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] font-semibold text-xs sm:text-sm transition-colors shadow-md"
            >
              Book Group Table
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => openLightbox(activeIndex)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FAF6F0]/15 hover:bg-[#FAF6F0]/25 border border-[#FAF6F0]/30 text-[#FAF6F0] font-semibold text-xs sm:text-sm backdrop-blur-sm transition-colors cursor-pointer"
            >
              <Expand className="w-3.5 h-3.5" />
              View Photo
            </button>
          </div>
        </div>
      </div>

      {/* Portaled Lightbox */}
      {lightboxItem &&
        createPortal(
          <div
            className="gallery-lightbox-backdrop fixed inset-0 z-[70] bg-[#1A110B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <div
              className="gallery-lightbox-panel relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#FAF6F0] rounded-3xl overflow-hidden border border-[#B8860B]/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/95 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative bg-[#1A110B] flex-1 min-h-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={showPrevLightbox}
                  aria-label="Previous photo"
                  className="absolute left-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div
                  key={lightboxItem.id}
                  className="gallery-slide-swap w-full flex items-center justify-center p-3 sm:p-4"
                >
                  <img
                    src={lightboxItem.imageUrl}
                    alt={lightboxItem.title}
                    className="max-h-[64vh] w-full object-contain rounded-2xl"
                  />
                </div>

                <button
                  type="button"
                  onClick={showNextLightbox}
                  aria-label="Next photo"
                  className="absolute right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-[#FAF6F0] shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C86D51]">
                    {lightboxItem.mood}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#2C1E16]">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A3525]/85">
                    {lightboxItem.caption}
                  </p>
                </div>
                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0">
                  <PhotoContactBadge />
                  <span className="text-xs font-semibold text-[#4A3525]/70">
                    {lightboxIndex + 1} / {total}
                  </span>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
