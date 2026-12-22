import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Coffee,
  Croissant,
  Sun,
  Phone,
  Navigation,
} from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { SEATING_ZONES } from '../../data/seedData';
import { CAFE_INFO } from '../../data/cafeInfo';
import SignatureHighlights from '../../components/SignatureHighlights';
import InteriorShowcase from '../../components/InteriorShowcase';
import PrivateSectionShowcase from '../../components/PrivateSectionShowcase';
import FunMastiShowcase from '../../components/FunMastiShowcase';
import { WhatsAppIcon } from '../../components/WhatsAppFloat';

const HERO_VIDEO_DURATION_MS = 30000;
const HERO_PHOTO_DURATION_MS = 10000;

const HERO_BANNER_SLIDES = [
  {
    id: 'intro-video',
    type: 'video',
    src: '/videos/la-letizia-intro.mp4',
    poster: '/images/hero-glasshouse.jpg',
    label: 'Intro Film',
    durationMs: HERO_VIDEO_DURATION_MS,
  },
  {
    id: 'glasshouse-dining',
    type: 'image',
    src: '/images/hero-glasshouse.jpg',
    label: 'Sunlit Glasshouse',
    durationMs: HERO_PHOTO_DURATION_MS,
  },
  {
    id: 'glasshouse-night',
    type: 'image',
    src: '/images/hero-glasshouse-night.jpg',
    label: 'Emerald Glasshouse Night',
    durationMs: HERO_PHOTO_DURATION_MS,
  },
];

export default function HomePage() {
  const { menuItems } = useCafe();
  const featuredItems = menuItems.filter((item) => item.featured).slice(0, 4);

  const [videoFailed, setVideoFailed] = useState(false);
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);
  const videoRef = useRef(null);
  const heroTouchStartX = useRef(null);

  const visibleSlides = useMemo(
    () =>
      videoFailed
        ? HERO_BANNER_SLIDES.filter((slide) => slide.type !== 'video')
        : HERO_BANNER_SLIDES,
    [videoFailed]
  );

  const safeBannerIndex =
    activeBannerIndex < visibleSlides.length ? activeBannerIndex : 0;
  const currentSlide = visibleSlides[safeBannerIndex] || visibleSlides[0];

  const advanceBanner = useCallback(
    (step = 1) => {
      setActiveBannerIndex((prev) => {
        const len = visibleSlides.length;
        return (prev + step + len) % len;
      });
    },
    [visibleSlides.length]
  );

  // Automatic Hero slideshow: 30s intro film -> 10s per AI background photo
  useEffect(() => {
    const isVideoActive = currentSlide?.type === 'video';

    if (videoRef.current) {
      if (isVideoActive) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => { });
      } else {
        videoRef.current.pause();
      }
    }

    if (visibleSlides.length <= 1) return undefined;

    const delay = currentSlide?.durationMs ?? HERO_PHOTO_DURATION_MS;
    const timer = window.setTimeout(() => advanceBanner(1), delay);
    return () => window.clearTimeout(timer);
  }, [safeBannerIndex, currentSlide, visibleSlides.length, advanceBanner]);

  const handleHeroTouchStart = (e) => {
    heroTouchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleHeroTouchEnd = (e) => {
    if (heroTouchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? heroTouchStartX.current;
    const diff = heroTouchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      advanceBanner(diff > 0 ? 1 : -1);
    }
    heroTouchStartX.current = null;
  };

  return (
    <div>
      {/* Hero Section */}
      <section
        className="hero-entrance is-revealed relative overflow-hidden bg-[#2C1E16] text-[#FAF6F0] min-h-[62svh] sm:min-h-0 flex flex-col justify-end sm:block"
        onTouchStart={handleHeroTouchStart}
        onTouchEnd={handleHeroTouchEnd}
      >
        {/* Horizontal Auto-Sliding Track: 30s Intro Video -> 10s AI Photos */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden"
        >
          <div
            className="flex h-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translate3d(-${safeBannerIndex * 100}%, 0, 0)` }}
          >
            {visibleSlides.map((slide, idx) => {
              const isActive = safeBannerIndex === idx;
              if (slide.type === 'video') {
                return (
                  <div key={slide.id} className="relative w-full h-full shrink-0 overflow-hidden">
                    <video
                      ref={videoRef}
                      className="h-full w-full object-cover"
                      src={slide.src}
                      poster={slide.poster}
                      autoPlay
                      muted
                      playsInline
                      preload="auto"
                      onEnded={() => advanceBanner(1)}
                      onError={() => {
                        setVideoFailed(true);
                        setActiveBannerIndex(0);
                      }}
                    />
                  </div>
                );
              }

              return (
                <div key={slide.id} className="relative w-full h-full shrink-0 overflow-hidden">
                  <img
                    src={slide.src}
                    alt=""
                    fetchPriority={idx <= 1 ? 'high' : undefined}
                    decoding="async"
                    className={`h-full w-full object-cover object-center ${isActive ? 'hero-bg-kenburns' : ''
                      }`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div
          className={`absolute inset-0 pointer-events-none ${
            currentSlide.type === 'video' ? 'hero-video-scrim--clear' : 'hero-video-scrim'
          }`}
        />
        {/* Extra mobile-only bottom-heavy scrim for crisp text legibility over sunlit interior shots */}
        <div
          aria-hidden="true"
          className="sm:hidden absolute inset-0 pointer-events-none bg-gradient-to-t from-[#160E09]/90 via-[#160E09]/40 to-transparent"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-16 lg:px-20 pt-28 pb-16 sm:py-28 lg:py-36">
          <div className="hero-copy max-w-2xl space-y-3.5 sm:space-y-6">
            <h1 className="hero-title font-serif text-[1.85rem] sm:text-6xl lg:text-[4.25rem] font-bold leading-[1.1] tracking-tight">
              {CAFE_INFO.name}
            </h1>

            <p className="hero-subtitle text-sm sm:text-2xl font-medium sm:font-semibold text-[#FAF6F0]/95 leading-snug max-w-md sm:max-w-none">
              Crafted Coffee, Fresh Viennoiserie &amp; Warm Moments
            </p>

            {/* CTAs */}
            <div className="hero-actions flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
              <Link
                to="/reserve"
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] font-semibold text-xs sm:text-sm shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                Reserve a Table
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-[#1E130D]/60 sm:bg-[#FAF6F0]/10 hover:bg-[#1E130D]/80 sm:hover:bg-[#FAF6F0]/20 border border-[#FAF6F0]/40 sm:border-[#FAF6F0]/30 text-[#FAF6F0] font-semibold text-xs sm:text-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
              >
                Explore Menu
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Bottom Slide Dots */}
        {visibleSlides.length > 1 && (
          <div className="sm:hidden absolute bottom-5 left-4 z-20 flex items-center gap-1.5">
            {visibleSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveBannerIndex(idx)}
                aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === safeBannerIndex ? 'w-5 bg-[#C86D51]' : 'w-1.5 bg-[#FAF6F0]/50'
                }`}
              />
            ))}
          </div>
        )}

        {/* Clean Side Arrow Controls (< and >, bottom-right on mobile so text stays full width) */}
        <button
          type="button"
          onClick={() => advanceBanner(-1)}
          aria-label="Previous slide"
          className="absolute bottom-3.5 right-14 sm:bottom-auto sm:right-auto sm:left-6 sm:top-1/2 sm:-translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#1E130D]/70 hover:bg-[#1E130D]/90 backdrop-blur-md border border-[#FAF6F0]/30 text-[#FAF6F0] flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <button
          type="button"
          onClick={() => advanceBanner(1)}
          aria-label="Next slide"
          className="absolute bottom-3.5 right-4 sm:bottom-auto sm:right-6 sm:top-1/2 sm:-translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-[#1E130D]/70 hover:bg-[#1E130D]/90 backdrop-blur-md border border-[#FAF6F0]/30 text-[#FAF6F0] flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Live Slide Progress Bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 z-20 h-[3px] bg-[#FAF6F0]/15"
        >
          <div
            key={`${currentSlide.id}-${safeBannerIndex}`}
            style={{ animationDuration: `${currentSlide.durationMs}ms` }}
            className="h-full bg-[#C86D51] hero-slide-progress"
          />
        </div>
        <div className="hero-scroll-cue hidden sm:block" aria-hidden="true" />
      </section>

      {/* Signature Highlights */}
      <SignatureHighlights featuredItems={featuredItems} />

      {/* Café Experience & Ambiance */}
      <section
        data-scroll-reveal
        className="editorial-section relative overflow-hidden cafe-ambient-wash border-y border-[#B8860B]/12 py-10 sm:py-20 lg:py-24"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="cafe-orb-gold absolute -top-24 left-12 w-72 h-72 rounded-full blur-3xl" />
          <div className="cafe-orb-terracotta absolute -bottom-24 right-12 w-72 h-72 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
            <div className="lg:col-span-5 space-y-3.5 sm:space-y-5">
              <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold">
                The La Letizia Experience
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#2C1E16] leading-tight">
                A Rooftop &amp; Indoor Haven in Ballygunge
              </h2>
              <p className="text-xs sm:text-base text-[#4A3525]/85 leading-relaxed">
                Located opposite Quest Mall Gate 5, {CAFE_INFO.name} brings together cozy
                indoor booths, breezy outdoor seating, and a starlit rooftop lounge—perfect
                for afternoon coffee, open mic evenings, and late-night bites.
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-1 sm:pt-2">
                <div className="bg-[#FAF6F0] p-3 sm:p-4 rounded-xl border border-[#B8860B]/15 shadow-[0_2px_10px_rgba(44,30,22,0.03)]">
                  <div className="w-8 h-8 rounded-lg bg-[#F2EAE0] text-[#C86D51] flex items-center justify-center mb-2">
                    <Coffee className="w-4 h-4" />
                  </div>
                  <p className="font-serif font-semibold text-xs sm:text-sm text-[#2C1E16]">
                    Signature Brews
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#4A3525]/75 mt-0.5 leading-snug">
                    Cold coffees, lattes &amp; teas
                  </p>
                </div>
                <div className="bg-[#FAF6F0] p-3 sm:p-4 rounded-xl border border-[#B8860B]/15 shadow-[0_2px_10px_rgba(44,30,22,0.03)]">
                  <div className="w-8 h-8 rounded-lg bg-[#F2EAE0] text-[#C86D51] flex items-center justify-center mb-2">
                    <Croissant className="w-4 h-4" />
                  </div>
                  <p className="font-serif font-semibold text-xs sm:text-sm text-[#2C1E16]">
                    Multi-Cuisine Kitchen
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#4A3525]/75 mt-0.5 leading-snug">
                    Kebabs, pizzas, pastas &amp; more
                  </p>
                </div>
              </div>
            </div>

            {/* Seating Zones Preview (2x2 compact grid on mobile & tablet/desktop) */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-2.5 sm:gap-4">
              {SEATING_ZONES.map((zone) => (
                <div
                  key={zone.id}
                  className="bg-[#FAF6F0] rounded-xl sm:rounded-2xl p-3.5 sm:p-5 border border-[#B8860B]/15 flex flex-col justify-between gap-2.5 sm:gap-3 shadow-[0_4px_16px_rgba(44,30,22,0.03)] hover:border-[#C86D51]/50 hover:shadow-sm transition-all duration-300"
                >
                  <div className="space-y-1 sm:space-y-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#C86D51]">
                      <Sun className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      Up to {zone.capacity} guests
                    </span>
                    <h3 className="font-serif text-sm sm:text-lg font-semibold text-[#2C1E16] leading-snug">
                      {zone.label}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#4A3525]/80 leading-relaxed line-clamp-3">
                      {zone.description}
                    </p>
                  </div>
                  <Link
                    to={`/reserve?zone=${encodeURIComponent(zone.id)}`}
                    className="group/link text-[11px] sm:text-xs font-semibold text-[#2C1E16] hover:text-[#C86D51] transition-colors inline-flex items-center gap-1 pt-0.5"
                  >
                    Reserve space{' '}
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cafe Interior & Spaces Showcase */}
      <InteriorShowcase />

      {/* Private Section Showcase */}
      <PrivateSectionShowcase />

      {/* Fun & Masti Auto-Sliding Moments */}
      <FunMastiShowcase />

      {/* Location & Contact Map Section */}
      <section
        id="location"
        data-scroll-reveal
        className="editorial-section scroll-mt-24 bg-[#FAF6F0] border-t border-[#B8860B]/10 py-12 sm:py-20 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            <div className="lg:col-span-5 bg-[#F2EAE0] rounded-2xl sm:rounded-3xl border border-[#B8860B]/15 p-5 sm:p-8 lg:p-9 flex flex-col justify-between space-y-5 sm:space-y-7 shadow-sm">
              <div className="space-y-3.5 sm:space-y-4">
                <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold">
                  Find Us
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1E16]">
                  Location &amp; Contact
                </h2>
                <p className="text-sm text-[#4A3525]/80 leading-relaxed">
                  Visit {CAFE_INFO.name} right across from Quest Mall Gate 5 for indoor,
                  outdoor, or rooftop dining.
                </p>

                <div className="space-y-2.5 sm:space-y-3 pt-1 text-xs sm:text-sm text-[#2C1E16]">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <span className="location-pin-pulse mt-0.5 sm:mt-1">
                      <MapPin className="w-4 h-4 text-[#2C1E16]" />
                    </span>
                    <span>{CAFE_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Phone className="w-4 h-4 text-[#2C1E16] shrink-0" />
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="font-semibold hover:text-[#C86D51] transition-colors"
                    >
                      {CAFE_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Clock className="w-4 h-4 text-[#2C1E16] shrink-0" />
                    <span>{CAFE_INFO.hours}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                <a
                  href={CAFE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#2C1E16] hover:bg-[#4A3525] text-[#FAF6F0] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span className="location-pin-pulse">
                    <Navigation className="w-4 h-4" />
                  </span>
                  Get directions
                </a>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#2C1E16]" />
                  Call Café
                </a>
                <a
                  href={CAFE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F2EAE0] rounded-2xl sm:rounded-3xl border border-[#B8860B]/15 overflow-hidden shadow-sm min-h-[260px] sm:min-h-[360px] flex flex-col">
              <div className="px-4 sm:px-5 py-3 sm:py-3.5 border-b border-[#B8860B]/10 flex flex-wrap items-center justify-between gap-2 bg-[#FAF6F0]">
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#4A3525]">
                  Restaurant Location Map
                </span>
                <a
                  href={CAFE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#2C1E16] hover:underline inline-flex items-center gap-1"
                >
                  Open in Google Maps <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <iframe
                title="La Letizia Cafe & Restro Location Map"
                src={CAFE_INFO.mapEmbedUrl}
                className="w-full flex-1 min-h-[230px] sm:min-h-[280px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
