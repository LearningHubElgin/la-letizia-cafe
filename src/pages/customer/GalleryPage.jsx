import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_SECTIONS, GALLERY_ITEMS } from '../../data/galleryData';
import PhotoContactBadge from '../../components/PhotoContactBadge';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [failedImages, setFailedImages] = useState({});
  const [visibleCards, setVisibleCards] = useState({});
  const cardRefs = useRef([]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Staggered 60fps IntersectionObserver reveal
  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, filteredItems.length);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-gallery-id');
            if (id) {
              setVisibleCards((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filteredItems]);

  const handleImageError = useCallback((id) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const getImageSrc = (item) =>
    failedImages[item.id] && item.fallbackImage ? item.fallbackImage : item.imageUrl;

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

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

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FAF6F0]">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12 sm:pb-16 space-y-10">
        {/* Category Filter Bar */}
        <div className="inline-flex flex-wrap items-center gap-2 p-2 rounded-2xl bg-[#F2EAE0] border border-[#B8860B]/20 shadow-sm">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                aria-pressed={isActive}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-all duration-300 active:scale-95 ${
                  isActive
                    ? 'bg-[#2C1E16] text-[#FAF6F0] border border-[#B8860B]/50 shadow-[0_4px_14px_rgba(44,30,22,0.22)]'
                    : 'text-[#4A3525] hover:bg-[#FAF6F0]/80 hover:text-[#2C1E16] border border-transparent'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Photo Sections */}
        <div className="space-y-14">
          {GALLERY_SECTIONS.filter(
            (sec) => selectedCategory === 'All' || sec.category === selectedCategory
          ).map((sec) => {
            const sectionItems = filteredItems.filter(
              (item) => item.category === sec.category
            );
            if (sectionItems.length === 0) return null;

            return (
              <section key={sec.category} className="space-y-6">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#B8860B]/15">
                  <div className="space-y-1.5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1E16]">
                      {sec.category}
                    </h2>
                    <p className="text-sm text-[#4A3525]/80">{sec.subtitle}</p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#4A3525]/70 font-semibold shrink-0">
                    {sectionItems.length}{' '}
                    {sectionItems.length === 1 ? 'Photo' : 'Photos'}
                  </span>
                </div>

                {/* Section Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">
                  {sectionItems.map((item, localIdx) => {
                    const globalIdx = filteredItems.findIndex((f) => f.id === item.id);
                    const isVisible = !!visibleCards[item.id];
                    return (
                      <div
                        key={item.id}
                        ref={(el) => {
                          if (globalIdx !== -1) cardRefs.current[globalIdx] = el;
                        }}
                        data-gallery-id={item.id}
                        style={{ transitionDelay: `${(localIdx % 3) * 60}ms` }}
                        onClick={() => openLightbox(globalIdx)}
                        role="button"
                        tabIndex={0}
                        aria-label={item.title}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openLightbox(globalIdx);
                          }
                        }}
                        className={`gallery-card-reveal ${
                          isVisible ? 'is-visible' : ''
                        } rounded-2xl bg-[#F2EAE0] border border-[#B8860B]/18 overflow-hidden cursor-pointer group flex flex-col shadow-[0_4px_14px_rgba(44,30,22,0.05)] hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(44,30,22,0.12)] transition-[transform,box-shadow] duration-300`}
                      >
                        <div className="aspect-[4/3] w-full bg-[#1A110B] overflow-hidden flex items-center justify-center">
                          <img
                            src={getImageSrc(item)}
                            alt={item.title}
                            decoding="async"
                            loading="lazy"
                            onError={() => handleImageError(item.id)}
                            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3.5 sm:p-4 space-y-1 flex-1 flex flex-col justify-between">
                          <div className="space-y-0.5">
                            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C86D51]">
                              {item.category}
                            </span>
                            <h3 className="font-serif text-sm sm:text-base font-semibold text-[#2C1E16] leading-snug">
                              {item.title}
                            </h3>
                          </div>
                          <p className="text-xs text-[#4A3525]/80 line-clamp-2 leading-relaxed">
                            {item.caption}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Portaled Lightbox Modal with Full Image Sizing & Context */}
      {activeItem &&
        createPortal(
          <div
            className="gallery-lightbox-backdrop fixed inset-0 z-[70] bg-[#1A110B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <div
              className="gallery-lightbox-panel relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#FAF6F0] rounded-3xl overflow-hidden border border-[#B8860B]/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/95 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative bg-[#1A110B] flex-1 min-h-[280px] sm:min-h-[360px] flex items-center justify-center p-4 sm:p-6">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div
                  key={activeItem.id}
                  className="gallery-slide-swap w-full flex items-center justify-center"
                >
                  <img
                    src={getImageSrc(activeItem)}
                    alt={activeItem.title}
                    decoding="async"
                    onError={() => handleImageError(activeItem.id)}
                    className="w-full max-w-[380px] sm:max-w-[460px] max-h-[58vh] object-contain rounded-2xl shadow-lg"
                  />
                </div>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-[#FAF6F0] shrink-0 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C86D51]">
                      {activeItem.category}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#2C1E16]">
                      {activeItem.title}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-[#4A3525]/70 shrink-0 pt-1">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A3525]/85 leading-relaxed">
                  {activeItem.caption}
                </p>
                <div className="pt-1 flex flex-wrap items-center justify-between gap-2.5">
                  <Link
                    to={activeItem.category === 'Food Image' ? '/menu' : '/reserve'}
                    onClick={closeLightbox}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] text-xs font-semibold transition-colors"
                  >
                    {activeItem.category === 'Food Image'
                      ? 'View Full Menu'
                      : 'Reserve a Table'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <PhotoContactBadge />
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
