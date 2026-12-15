import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  GlassWater,
  Sparkles,
  X,
} from 'lucide-react';
import { MOCKTAIL_ITEMS } from '../data/mocktailData';
import PhotoContactBadge from './PhotoContactBadge';

export default function MocktailShowcase() {
  const featuredDrinks = useMemo(
    () => MOCKTAIL_ITEMS.filter((drink) => drink.featured),
    []
  );

  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (featuredDrinks.length <= 1 || isPaused || lightboxIndex !== null) {
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % featuredDrinks.length);
    }, 4600);

    return () => window.clearInterval(timer);
  }, [featuredDrinks.length, isPaused, lightboxIndex]);

  const activeSpotlight = featuredDrinks[spotlightIndex] || MOCKTAIL_ITEMS[0];

  const openLightboxById = useCallback((drinkId) => {
    const idx = MOCKTAIL_ITEMS.findIndex((item) => item.id === drinkId);
    setLightboxIndex(idx !== -1 ? idx : 0);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + MOCKTAIL_ITEMS.length) % MOCKTAIL_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % MOCKTAIL_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxDrink =
    lightboxIndex !== null && MOCKTAIL_ITEMS[lightboxIndex]
      ? MOCKTAIL_ITEMS[lightboxIndex]
      : null;

  return (
    <section
      id="mocktails"
      data-scroll-reveal
      className="editorial-section scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12 sm:pt-6 sm:pb-20 lg:pb-24"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
        <div>
          <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold mb-1.5">
            Mocktails &amp; Coolers
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#2C1E16]">
            Crafted Mocktails &amp; Summer Sips
          </h2>
          <p className="text-sm sm:text-base text-[#4A3525]/80 mt-2 max-w-2xl">
            Hand-muddled mojitos, sparkling citrus coolers, and whipped milkshakes
            poured chilled to order.
          </p>
        </div>
        <Link
          to="/menu"
          className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A3525] hover:text-[#C86D51] transition-colors shrink-0 self-start sm:self-auto"
        >
          View Drinks Menu
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
        </Link>
      </div>

      {/* Featured HD Mixology Spotlight */}
      {activeSpotlight && (
        <div
          className="bg-[#2C1E16] text-[#FAF6F0] rounded-2xl sm:rounded-3xl border border-[#B8860B]/25 p-3.5 sm:p-6 lg:p-8 shadow-[0_18px_42px_rgba(44,30,22,0.16)] mb-6 sm:mb-10"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-center">
            {/* HD Square Poster Stage */}
            <div className="lg:col-span-5 relative aspect-square max-w-md w-full mx-auto rounded-2xl overflow-hidden bg-[#1A110B] border border-[#B8860B]/25 shadow-xl group">
              {featuredDrinks.map((drink, idx) => {
                const isActive = idx === spotlightIndex;
                return (
                  <img
                    key={drink.id}
                    src={drink.imageUrl}
                    alt={drink.title}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`mocktail-spotlight-img absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'opacity-100 is-active' : 'opacity-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              <button
                type="button"
                onClick={() => openLightboxById(activeSpotlight.id)}
                aria-label={`Inspect ${activeSpotlight.title}`}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-105 cursor-pointer"
              >
                <Expand className="w-4 h-4" />
              </button>

              <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between pointer-events-none">
                <button
                  type="button"
                  onClick={() =>
                    setSpotlightIndex(
                      (prev) => (prev - 1 + featuredDrinks.length) % featuredDrinks.length
                    )
                  }
                  aria-label="Previous mocktail"
                  className="pointer-events-auto w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-md transition-transform duration-200 active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSpotlightIndex((prev) => (prev + 1) % featuredDrinks.length)
                  }
                  aria-label="Next mocktail"
                  className="pointer-events-auto w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-md transition-transform duration-200 active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tasting Notes & Interactive Selector */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-4 sm:space-y-6">
              <div key={activeSpotlight.id} className="interior-caption-enter space-y-2 sm:space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6F0]/10 border border-[#B8860B]/35 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2EAE0]">
                  <Sparkles className="w-3 h-3 text-[#C86D51]" />
                  {activeSpotlight.tag}
                </div>
                <h3 className="font-serif text-xl sm:text-3xl font-bold text-[#FAF6F0] leading-tight">
                  {activeSpotlight.title}
                </h3>
                <p className="text-xs sm:text-base text-[#FAF6F0]/80 leading-relaxed max-w-xl">
                  {activeSpotlight.notes}
                </p>
              </div>

              {/* Quick Switch Drink Pills */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {featuredDrinks.map((drink, idx) => {
                  const isActive = idx === spotlightIndex;
                  return (
                    <button
                      key={drink.id}
                      type="button"
                      onClick={() => setSpotlightIndex(idx)}
                      className={`text-left px-3 py-2.5 sm:px-3.5 sm:py-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#FAF6F0] text-[#2C1E16] border-[#FAF6F0] shadow-md'
                          : 'bg-[#FAF6F0]/8 text-[#FAF6F0]/85 border-[#FAF6F0]/15 hover:bg-[#FAF6F0]/14 hover:border-[#B8860B]/45'
                      }`}
                    >
                      <span
                        className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          isActive ? 'text-[#C86D51]' : 'text-[#FAF6F0]/60'
                        }`}
                      >
                        {drink.tag}
                      </span>
                      <span className="font-serif text-xs sm:text-sm font-semibold leading-snug line-clamp-1 mt-0.5 block">
                        {drink.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] font-semibold text-xs sm:text-sm transition-colors"
                >
                  <GlassWater className="w-4 h-4" />
                  Order Mocktails
                </Link>
                <button
                  type="button"
                  onClick={() => openLightboxById(activeSpotlight.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FAF6F0]/10 hover:bg-[#FAF6F0]/20 border border-[#FAF6F0]/25 text-[#FAF6F0] font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" />
                  View Full Poster
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All 7 Mocktails Grid (Balanced on mobile 1+2+2+2 and single sleek row on desktop) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
        {MOCKTAIL_ITEMS.map((drink, index) => (
          <button
            key={drink.id}
            type="button"
            onClick={() => openLightboxById(drink.id)}
            style={{ '--mocktail-delay': `${index * 55}ms` }}
            aria-label={`View ${drink.title}`}
            className={`mocktail-card-enter group bg-[#F2EAE0] rounded-2xl border border-[#B8860B]/18 overflow-hidden shadow-[0_4px_16px_rgba(44,30,22,0.05)] hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(44,30,22,0.13)] hover:border-[#B8860B]/55 transition-[transform,box-shadow,border-color] duration-300 text-left flex flex-col cursor-pointer ${
              index === 0 ? 'col-span-2 sm:col-span-1' : ''
            }`}
          >
            <div
              className={`relative w-full overflow-hidden bg-[#1A110B] ${
                index === 0 ? 'aspect-[16/10] sm:aspect-square' : 'aspect-square'
              }`}
            >
              <img
                src={drink.imageUrl}
                alt={drink.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
              <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 shadow-sm">
                <Expand className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="p-3 flex-1 flex flex-col justify-between gap-1 bg-[#F2EAE0]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#C86D51]">
                {drink.tag}
              </span>
              <h4 className="font-serif text-xs sm:text-sm font-semibold text-[#2C1E16] leading-snug line-clamp-2">
                {drink.title}
              </h4>
            </div>
          </button>
        ))}
      </div>

      {/* Portaled Mocktail Lightbox */}
      {activeLightboxDrink &&
        createPortal(
          <div
            className="gallery-lightbox-backdrop fixed inset-0 z-[70] bg-[#1A110B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxDrink.title}
          >
            <div
              className={`gallery-lightbox-panel relative w-full max-h-[90vh] flex flex-col ${
                activeLightboxDrink.isHd ? 'max-w-lg' : 'max-w-md'
              } bg-[#FAF6F0] rounded-3xl overflow-hidden border border-[#B8860B]/30 shadow-2xl`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close mocktail preview"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/95 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative bg-[#1A110B] flex-1 min-h-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous mocktail"
                  className="absolute left-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div
                  key={activeLightboxDrink.id}
                  className="gallery-slide-swap w-full flex items-center justify-center p-4 sm:p-5"
                >
                  <img
                    src={activeLightboxDrink.imageUrl}
                    alt={activeLightboxDrink.title}
                    className={
                      activeLightboxDrink.isHd
                        ? 'max-h-[58vh] w-full max-w-[420px] aspect-square object-cover rounded-2xl shadow-lg'
                        : 'w-full max-w-[290px] sm:max-w-[320px] aspect-square object-cover rounded-2xl shadow-lg'
                    }
                  />
                </div>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next mocktail"
                  className="absolute right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-[#FAF6F0] shrink-0 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C86D51]">
                      {activeLightboxDrink.tag}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#2C1E16]">
                      {activeLightboxDrink.title}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-[#4A3525]/70 shrink-0 pt-1">
                    {lightboxIndex + 1} / {MOCKTAIL_ITEMS.length}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A3525]/85 leading-relaxed">
                  {activeLightboxDrink.notes}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <Link
                    to="/menu"
                    onClick={closeLightbox}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] text-xs font-semibold transition-colors"
                  >
                    View Drinks in Menu
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <PhotoContactBadge />
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
