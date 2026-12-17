import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Flame,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { FUN_MASTI_ITEMS } from '../data/funMastiData';
import PhotoContactBadge from './PhotoContactBadge';

const AUTO_SLIDE_MS = 3800;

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
      className="editorial-section scroll-mt-24 relative cafe-ambient-wash border-t border-[#B8860B]/12 py-12 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Animated Ambient Background Color Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="cafe-orb-terracotta absolute -top-20 left-1/4 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl" />
        <div className="cafe-orb-gold absolute -bottom-24 right-1/4 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div>
            <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold mb-1.5">
              Good Times &amp; Hangouts
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#2C1E16] flex items-center gap-2.5">
              <span>Fun &amp; Masti</span>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#C86D51]/15 text-[#C86D51]">
                <Flame className="w-4 h-4" />
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A3525]/80 mt-2 max-w-2xl">
              After-college meet-ups, rooftop celebrations, foosball battles, and
              late-night laughter with your squad.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? 'Pause auto slide' : 'Resume auto slide'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6F0] border border-[#B8860B]/25 text-xs font-semibold text-[#2C1E16] hover:border-[#C86D51] transition-colors cursor-pointer"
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
              className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A3525] hover:text-[#C86D51] transition-colors"
            >
              Full Gallery
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Main Auto-Sliding Showcase Card */}
        <div
          className="espresso-spotlight-surface text-[#FAF6F0] rounded-2xl sm:rounded-3xl border border-[#B8860B]/30 overflow-hidden shadow-[0_22px_50px_rgba(44,30,22,0.18)] mb-6 sm:mb-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Horizontal Sliding Photo Track */}
            <div
              className="lg:col-span-7 relative overflow-hidden bg-[#1A110B] aspect-square sm:aspect-[16/11] lg:aspect-auto lg:min-h-[420px]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {FUN_MASTI_ITEMS.map((item, idx) => (
                  <div
                    key={item.id}
                    className="relative w-full h-full shrink-0 overflow-hidden flex items-center justify-center bg-[#1A110B]"
                  >
                    {/* Ambient blurred backdrop so 1:1 and 3:2 photos never clip text */}
                    <img
                      src={item.imageUrl}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-35 pointer-events-none"
                    />
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="relative z-10 max-h-full max-w-full w-full h-full object-contain p-2 sm:p-4"
                    />
                  </div>
                ))}
              </div>

              {/* Top Overlay Controls */}
              <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0]/90 backdrop-blur-sm text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2C1E16] shadow-sm">
                  <Sparkles className="w-3 h-3 text-[#C86D51]" />
                  {activeItem.mood}
                </span>
                <button
                  type="button"
                  onClick={() => openLightbox(activeIndex)}
                  aria-label={`Expand ${activeItem.title}`}
                  className="pointer-events-auto w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-105 cursor-pointer"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>

              {/* Left / Right Slide Arrows */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous Fun and Masti photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-lg transition-transform duration-200 active:scale-95 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next Fun and Masti photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-lg transition-transform duration-200 active:scale-95 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Animated Auto-Slide Progress Bar */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 inset-x-0 h-1 bg-[#FAF6F0]/15 z-20"
              >
                <div
                  key={`${activeIndex}-${isAutoPlaying && !isHovered}`}
                  className={`h-full bg-[#C86D51] ${
                    isAutoPlaying && !isHovered && lightboxIndex === null
                      ? 'fun-masti-progress'
                      : 'w-full opacity-50'
                  }`}
                />
              </div>
            </div>

            {/* Right Story & Slide Selector Panel */}
            <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6F0]/65">
                  <span>Moment {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
                  <span className="text-[#C86D51]">Auto Sliding Gallery</span>
                </div>

                <div key={activeItem.id} className="interior-caption-enter space-y-1.5 sm:space-y-2.5">
                  <h3 className="font-serif text-xl sm:text-3xl font-bold text-[#FAF6F0] leading-snug">
                    {activeItem.title}
                  </h3>
                  <p className="text-xs sm:text-base text-[#FAF6F0]/80 leading-relaxed">
                    {activeItem.caption}
                  </p>
                </div>

                {/* Slide Indicator Dots */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 sm:pt-2">
                  {FUN_MASTI_ITEMS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Go to ${item.title}`}
                      className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeIndex
                          ? 'w-5 sm:w-7 bg-[#C86D51]'
                          : 'w-1.5 sm:w-2 bg-[#FAF6F0]/30 hover:bg-[#FAF6F0]/65'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-3 sm:pt-4 border-t border-[#FAF6F0]/15">
                <Link
                  to="/reserve"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] font-semibold text-xs sm:text-sm transition-colors"
                >
                  Book Group Table
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => openLightbox(activeIndex)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FAF6F0]/10 hover:bg-[#FAF6F0]/20 border border-[#FAF6F0]/25 text-[#FAF6F0] font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" />
                  View Full Photo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Seamless Auto-Sliding Marquee Strip (All 15 Photos) */}
      <div
        className="fun-masti-marquee-wrapper relative w-full overflow-hidden py-2"
        aria-label="Auto-sliding Fun and Masti gallery strip"
      >
        <div
          className="fun-masti-marquee-track flex w-max gap-3.5 sm:gap-4 px-2"
          style={isAutoPlaying ? undefined : { animationPlayState: 'paused' }}
        >
          {[...FUN_MASTI_ITEMS, ...FUN_MASTI_ITEMS].map((item, dupIdx) => {
            const realIdx = dupIdx % total;
            const isSelected = realIdx === activeIndex;
            return (
              <button
                key={`${item.id}-${dupIdx}`}
                type="button"
                onClick={() => openLightbox(realIdx)}
                aria-label={`View ${item.title}`}
                className={`group relative w-32 sm:w-44 md:w-48 aspect-square rounded-2xl overflow-hidden shrink-0 border transition-all duration-300 text-left cursor-pointer bg-[#1A110B] ${
                  isSelected
                    ? 'border-[#C86D51] ring-2 ring-[#C86D51]/40 shadow-lg'
                    : 'border-[#B8860B]/20 hover:border-[#B8860B]/65 hover:-translate-y-1 shadow-sm'
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1A110B]/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute inset-x-0 bottom-0 p-2.5">
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F2EAE0]/75">
                    {item.mood}
                  </span>
                  <span className="font-serif text-xs font-semibold text-[#FAF6F0] line-clamp-1">
                    {item.title}
                  </span>
                </div>
              </button>
            );
          })}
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
              className="gallery-lightbox-panel relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#FAF6F0] rounded-3xl overflow-hidden border border-[#B8860B]/30 shadow-2xl"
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
