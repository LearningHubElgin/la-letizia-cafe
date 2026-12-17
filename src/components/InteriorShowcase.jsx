import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Sparkles,
  X,
} from 'lucide-react';
import { INTERIOR_PHOTOS, INTERIOR_SPACES } from '../data/interiorData';
import PhotoContactBadge from './PhotoContactBadge';

export default function InteriorShowcase() {
  const spotlightPhotos = useMemo(
    () => INTERIOR_PHOTOS.filter((photo) => photo.featured),
    []
  );

  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [isSpotlightPaused, setIsSpotlightPaused] = useState(false);
  const [selectedSpace, setSelectedSpace] = useState('All Spaces');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(null);

  const filteredPhotos = useMemo(() => {
    if (selectedSpace === 'All Spaces') return INTERIOR_PHOTOS;
    return INTERIOR_PHOTOS.filter((photo) => photo.space === selectedSpace);
  }, [selectedSpace]);

  const spaceCounts = useMemo(() => {
    const counts = { 'All Spaces': INTERIOR_PHOTOS.length };
    INTERIOR_PHOTOS.forEach((photo) => {
      counts[photo.space] = (counts[photo.space] || 0) + 1;
    });
    return counts;
  }, []);

  // Auto-advance the featured HD spotlight unless paused or reduced-motion is preferred
  useEffect(() => {
    if (spotlightPhotos.length <= 1 || isSpotlightPaused || lightboxIndex !== null) {
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % spotlightPhotos.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [spotlightPhotos.length, isSpotlightPaused, lightboxIndex]);

  const currentSpotlight = spotlightPhotos[spotlightIndex] || INTERIOR_PHOTOS[0];

  const openLightboxForPhoto = useCallback(
    (photoId) => {
      const idx = filteredPhotos.findIndex((item) => item.id === photoId);
      if (idx !== -1) {
        setLightboxIndex(idx);
        return;
      }
      setSelectedSpace('All Spaces');
      const allIdx = INTERIOR_PHOTOS.findIndex((item) => item.id === photoId);
      setLightboxIndex(allIdx !== -1 ? allIdx : 0);
    },
    [filteredPhotos]
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const showNextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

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

  const activeLightboxItem =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  return (
    <section
      id="interior"
      data-scroll-reveal
      className="editorial-section scroll-mt-24 relative overflow-hidden py-12 sm:py-20 lg:py-24"
    >
      {/* Animated Ambient Background Color Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="cafe-orb-teal absolute -top-24 right-0 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl" />
        <div className="cafe-orb-gold absolute bottom-0 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
        <div>
          <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold mb-1.5">
            Cafe Interior &amp; Spaces
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#2C1E16]">
            Step Inside La Letizia
          </h2>
          <p className="text-sm sm:text-base text-[#4A3525]/80 mt-2 max-w-2xl">
            From our emerald-lit glasshouse and sunlit conservatory to cozy
            velvet and botanical indoor dining.
          </p>
        </div>
        <Link
          to="/gallery"
          className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A3525] hover:text-[#C86D51] transition-colors shrink-0"
        >
          View Full Gallery
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
        </Link>
      </div>

      {/* Featured HD Interior Spotlight + Editorial Summary */}
      {currentSpotlight && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch mb-0 sm:mb-10">
          {/* HD Panorama Carousel */}
          <div
            className="lg:col-span-7 relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#2C1E16] border border-[#B8860B]/20 shadow-[0_14px_38px_rgba(44,30,22,0.12)] aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[380px] group"
            onMouseEnter={() => setIsSpotlightPaused(true)}
            onMouseLeave={() => setIsSpotlightPaused(false)}
            onFocus={() => setIsSpotlightPaused(true)}
            onBlur={() => setIsSpotlightPaused(false)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null || spotlightPhotos.length <= 1) return;
              const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
              const diff = touchStartX.current - endX;
              if (Math.abs(diff) > 40) {
                setSpotlightIndex((prev) =>
                  diff > 0
                    ? (prev + 1) % spotlightPhotos.length
                    : (prev - 1 + spotlightPhotos.length) % spotlightPhotos.length
                );
              }
              touchStartX.current = null;
            }}
          >
            {spotlightPhotos.map((photo, idx) => {
              const isActive = idx === spotlightIndex;
              return (
                <img
                  key={photo.id}
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`interior-spotlight-img absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'opacity-100 is-active' : 'opacity-0 pointer-events-none'
                  }`}
                />
              );
            })}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1E130D]/85 via-[#1E130D]/20 to-transparent pointer-events-none"
            />

            {/* Top Controls */}
            <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0]/90 backdrop-blur-sm text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2C1E16] shadow-sm">
                <Sparkles className="w-3 h-3 text-[#C86D51]" />
                {currentSpotlight.space}
              </span>
              <button
                type="button"
                onClick={() => openLightboxForPhoto(currentSpotlight.id)}
                aria-label={`Inspect ${currentSpotlight.title}`}
                className="w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-105 cursor-pointer"
              >
                <Expand className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Caption + Slide Controls (kept compact on mobile so photo remains clear) */}
            <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-6 z-10 flex flex-row items-end justify-between gap-3">
              <div key={currentSpotlight.id} className="interior-caption-enter min-w-0 max-w-md space-y-0.5 sm:space-y-1">
                <h3 className="font-serif text-base sm:text-2xl font-bold text-[#FAF6F0] leading-tight truncate sm:whitespace-normal">
                  {currentSpotlight.title}
                </h3>
                <p className="hidden sm:block text-xs sm:text-sm text-[#FAF6F0]/85 leading-relaxed">
                  {currentSpotlight.caption}
                </p>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSpotlightIndex(
                      (prev) => (prev - 1 + spotlightPhotos.length) % spotlightPhotos.length
                    )
                  }
                  aria-label="Previous interior spotlight"
                  className="w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-md transition-transform duration-200 active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#2C1E16]/65 backdrop-blur-sm">
                  {spotlightPhotos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setSpotlightIndex(idx)}
                      aria-label={`Show ${photo.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === spotlightIndex
                          ? 'w-5 bg-[#C86D51]'
                          : 'w-1.5 bg-[#FAF6F0]/55 hover:bg-[#FAF6F0]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSpotlightIndex((prev) => (prev + 1) % spotlightPhotos.length)
                  }
                  aria-label="Next interior spotlight"
                  className="w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-md transition-transform duration-200 active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Interior Highlights Card */}
          <div className="lg:col-span-5 bg-[#F2EAE0] rounded-2xl sm:rounded-3xl border border-[#B8860B]/15 p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6 shadow-[0_6px_24px_rgba(44,30,22,0.05)]">
            <div className="space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C86D51]">
                <span>{INTERIOR_PHOTOS.length} Curated Views</span>
                <span aria-hidden="true">•</span>
                <span>2 Distinct Zones</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2C1E16] leading-snug">
                Every Corner Crafted for Conversation
              </h3>
              <p className="text-sm text-[#4A3525]/85 leading-relaxed">
                Whether you prefer sunlit glasshouse tables for afternoon coffee, emerald
                night views after dusk, or cozy velvet &amp; botanical indoor booths, find a
                corner that fits your mood.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {[
                  { label: 'Glasshouse Conservatory', space: 'Glasshouse' },
                  { label: 'Indoor Lounge', space: 'Indoor Lounge' },
                ].map((zone) => (
                  <button
                    key={zone.label}
                    type="button"
                    onClick={() => {
                      setSelectedSpace(zone.space);
                      if (window.innerWidth < 640) {
                        setLightboxIndex(0);
                      }
                    }}
                    className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      selectedSpace === zone.space
                        ? 'bg-[#2C1E16] text-[#FAF6F0] border-[#2C1E16] shadow-sm'
                        : 'bg-[#FAF6F0] text-[#2C1E16] border-[#B8860B]/15 hover:border-[#C86D51]/60'
                    }`}
                  >
                    {zone.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#B8860B]/15">
              <Link
                to="/reserve"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] font-semibold text-xs sm:text-sm transition-colors"
              >
                Reserve Your Corner
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => openLightboxForPhoto(currentSpotlight.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FAF6F0] hover:bg-[#FAF6F0]/80 border border-[#B8860B]/20 text-[#2C1E16] font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <Expand className="w-3.5 h-3.5" />
                Inspect Photos
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filter Bar for Interior Photos (visible on tablet & desktop, hidden on mobile) */}
      <div className="hidden sm:flex sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div
          className="menu-category-tabs pb-1"
          role="tablist"
          aria-label="Filter interior spaces"
        >
          {INTERIOR_SPACES.map((space) => {
            const isActive = selectedSpace === space;
            return (
              <button
                key={space}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedSpace(space);
                  setLightboxIndex(null);
                }}
                className={`menu-category-pill px-4 py-2 rounded-full text-xs sm:text-sm font-semibold cursor-pointer ${
                  isActive
                    ? 'is-active text-[#2C1E16]'
                    : 'text-[#4A3525]/80 hover:text-[#2C1E16]'
                }`}
              >
                {space}{' '}
                <span className="text-[11px] opacity-70">
                  ({spaceCounts[space] || 0})
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-[#4A3525]/75 shrink-0">
          Click any photo to view full details
        </span>
      </div>

      {/* Crisp Interior Photo Grid (visible on tablet & desktop, hidden on mobile) */}
      <div
        key={selectedSpace}
        className="hidden sm:grid sm:grid-cols-3 gap-4 max-w-4xl"
      >
        {filteredPhotos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => openLightboxForPhoto(photo.id)}
            style={{ '--interior-delay': `${index * 45}ms` }}
            aria-label={`View ${photo.title}`}
            className="interior-card-enter aesthetic-photo-card group relative aspect-square rounded-2xl overflow-hidden bg-[#F2EAE0] border border-[#B8860B]/18 shadow-[0_4px_16px_rgba(44,30,22,0.05)] hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(44,30,22,0.14)] hover:border-[#B8860B]/55 transition-[transform,box-shadow,border-color] duration-300 text-left cursor-pointer"
          >
            <img
              src={photo.imageUrl}
              alt={photo.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1E130D]/85 via-[#1E130D]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
            />
            <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#FAF6F0]/85 text-[#2C1E16] flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 shadow-sm">
              <Expand className="w-3.5 h-3.5" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-3">
              <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FAF6F0]/80">
                {photo.space}
              </span>
              <p className="font-serif text-xs sm:text-sm font-semibold text-[#FAF6F0] leading-snug line-clamp-2 mt-0.5">
                {photo.title}
              </p>
            </div>
          </button>
        ))}
      </div>
      </div>
      {/* Interior Photo Lightbox (portaled to document.body to avoid parent transform clipping) */}
      {activeLightboxItem &&
        createPortal(
          <div
            className="gallery-lightbox-backdrop fixed inset-0 z-[70] bg-[#1A110B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
          >
            <div
              className={`gallery-lightbox-panel relative w-full max-h-[90vh] flex flex-col ${
                activeLightboxItem.isHd ? 'max-w-4xl' : 'max-w-md'
              } bg-[#FAF6F0] rounded-3xl overflow-hidden border border-[#B8860B]/30 shadow-2xl`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close interior lightbox"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/95 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative bg-[#2C1E16] flex-1 min-h-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={showPrevLightbox}
                  aria-label="Previous interior photo"
                  className="absolute left-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div
                  key={activeLightboxItem.id}
                  className="gallery-slide-swap w-full flex items-center justify-center p-4 sm:p-5"
                >
                  <img
                    src={activeLightboxItem.imageUrl}
                    alt={activeLightboxItem.title}
                    className={
                      activeLightboxItem.isHd
                        ? 'max-h-[64vh] w-full object-contain rounded-2xl'
                        : 'w-full max-w-[300px] sm:max-w-[340px] aspect-square object-cover rounded-2xl shadow-lg'
                    }
                  />
                </div>

                <button
                  type="button"
                  onClick={showNextLightbox}
                  aria-label="Next interior photo"
                  className="absolute right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-[#FAF6F0] shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C86D51]">
                    {activeLightboxItem.space}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#2C1E16]">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A3525]/85">
                    {activeLightboxItem.caption}
                  </p>
                </div>
                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0">
                  <PhotoContactBadge />
                  <span className="text-xs font-semibold text-[#4A3525]/70">
                    {lightboxIndex + 1} / {filteredPhotos.length}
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
