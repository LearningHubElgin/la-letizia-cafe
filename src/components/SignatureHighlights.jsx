import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { DELICIOUS_HIGHLIGHTS } from '../data/deliciousData';
import MenuImage from './MenuImage';
import VegBadge from './VegBadge';
import PhotoContactBadge from './PhotoContactBadge';

export default function SignatureHighlights({ featuredItems = [] }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = useCallback((index) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + DELICIOUS_HIGHLIGHTS.length) % DELICIOUS_HIGHLIGHTS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % DELICIOUS_HIGHLIGHTS.length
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

  const activeDish =
    lightboxIndex !== null && DELICIOUS_HIGHLIGHTS[lightboxIndex]
      ? DELICIOUS_HIGHLIGHTS[lightboxIndex]
      : null;

  return (
    <section
      id="highlights"
      data-scroll-reveal
      className="editorial-section scroll-mt-24 relative overflow-hidden py-12 sm:py-20 lg:py-24"
    >
      {/* Animated Warm Ambient Color Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="cafe-orb-gold absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl" />
        <div className="cafe-orb-terracotta absolute bottom-0 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
        <div>
          <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold mb-1.5">
            House Favorites
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#2C1E16]">
            Signature Highlights
          </h2>
          <p className="text-sm text-[#4A3525]/80 mt-2 max-w-xl">
            Bestselling plates, tandoori specials, wood-fired pizzas, and handcrafted
            drinks straight from our kitchen.
          </p>
        </div>
        <Link
          to="/menu"
          className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A3525] hover:text-[#C86D51] transition-colors shrink-0 self-start sm:self-auto"
        >
          Explore Full Menu
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
        </Link>
      </div>

      {/* Featured Menu Item Cards (compact horizontal cards on mobile, 16:9 cards on sm+) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {featuredItems.map((item, index) => {
          const available = item.isAvailable ?? item.available ?? true;
          return (
            <div
              key={item.id}
              style={{ '--signature-delay': `${index * 65}ms` }}
              className="signature-card-enter aesthetic-photo-card group bg-[#F2EAE0] rounded-2xl border border-[#B8860B]/18 overflow-hidden shadow-[0_6px_20px_rgba(44,30,22,0.05)] hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(44,30,22,0.14)] hover:border-[#C86D51]/55 transition-[transform,box-shadow,border-color] duration-300 flex flex-row sm:flex-col"
            >
              <div className="relative w-28 sm:w-full shrink-0 aspect-square sm:aspect-[16/9] overflow-hidden bg-[#F2EAE0]">
                <MenuImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                {!available && (
                  <span className="absolute top-2 right-2 sm:top-3 sm:right-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-[#FAF6F0]/85 text-[#2C1E16]">
                    Sold Out
                  </span>
                )}
              </div>
              <div className="p-3.5 sm:p-5 flex-1 min-w-0 flex flex-col justify-center sm:justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-1.5 sm:gap-2 min-w-0">
                      <VegBadge isVeg={item.isVeg} className="mt-1 shrink-0" />
                      <h3 className="font-serif text-sm sm:text-lg font-semibold text-[#2C1E16] leading-snug">
                        {item.name}
                      </h3>
                    </div>
                    <span className="font-semibold text-xs sm:text-sm text-[#2C1E16] shrink-0">
                      {formatCurrency(item.price)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A3525]/85 mt-1 sm:mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delicious Kitchen Photos Grid (8 Photos from gallery img/delicious) */}
      {DELICIOUS_HIGHLIGHTS.length > 0 && (
        <div className="mt-9 sm:mt-14 pt-8 sm:pt-10 border-t border-[#B8860B]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 mb-5 sm:mb-8">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C86D51]">
                <UtensilsCrossed className="w-3.5 h-3.5" />
                <span>Fresh From The Kitchen</span>
              </div>
              <h3 className="font-serif text-xl sm:text-3xl font-bold text-[#2C1E16]">
                Chef&apos;s Delicious Selection
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#4A3525]/75">
              Tap any dish photo to inspect details
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {DELICIOUS_HIGHLIGHTS.map((dish, index) => (
              <button
                key={dish.id}
                type="button"
                onClick={() => openLightbox(index)}
                style={{ '--signature-delay': `${index * 55}ms` }}
                aria-label={`View ${dish.title}`}
                className="signature-card-enter aesthetic-photo-card group relative aspect-square rounded-2xl border border-[#B8860B]/20 overflow-hidden bg-[#1A110B] shadow-[0_6px_18px_rgba(44,30,22,0.07)] hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(44,30,22,0.16)] hover:border-[#C86D51]/60 transition-[transform,box-shadow,border-color] duration-300 text-left cursor-pointer"
              >
                <img
                  src={dish.imageUrl}
                  alt={dish.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#160D08]/92 via-[#160D08]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                />
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-10">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FAF6F0]/90 backdrop-blur-sm text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2C1E16] shadow-sm">
                    {dish.tag}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center opacity-90 sm:opacity-0 sm:scale-90 sm:group-hover:opacity-100 sm:group-hover:scale-100 transition-all duration-200 shadow-sm shrink-0">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 z-10">
                  <h4 className="font-serif text-xs sm:text-base font-semibold text-[#FAF6F0] leading-snug line-clamp-2">
                    {dish.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
      </div>

      {/* Lightbox Modal (portaled to body to prevent transform clipping) */}
      {activeDish &&
        createPortal(
          <div
            className="gallery-lightbox-backdrop fixed inset-0 z-[70] bg-[#1A110B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeDish.title}
          >
            <div
              className="gallery-lightbox-panel relative w-full max-w-md max-h-[90vh] flex flex-col bg-[#FAF6F0] rounded-3xl overflow-hidden border border-[#B8860B]/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close dish preview"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/95 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative bg-[#2C1E16] flex-1 min-h-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous dish"
                  className="absolute left-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div
                  key={activeDish.id}
                  className="gallery-slide-swap w-full flex items-center justify-center p-4 sm:p-5"
                >
                  <img
                    src={activeDish.imageUrl}
                    alt={activeDish.title}
                    className={
                      activeDish.isHd
                        ? 'max-h-[58vh] w-full max-w-[380px] aspect-square object-cover rounded-2xl shadow-lg'
                        : 'w-full max-w-[300px] sm:max-w-[330px] aspect-square object-cover rounded-2xl shadow-lg'
                    }
                  />
                </div>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next dish"
                  className="absolute right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-[#FAF6F0] shrink-0 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C86D51]">
                      {activeDish.tag}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#2C1E16]">
                      {activeDish.title}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-[#4A3525]/70 shrink-0 pt-1">
                    {lightboxIndex + 1} / {DELICIOUS_HIGHLIGHTS.length}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A3525]/85 leading-relaxed">
                  {activeDish.caption}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <Link
                    to="/menu"
                    onClick={closeLightbox}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] text-xs font-semibold transition-colors"
                  >
                    Order / View in Menu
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
