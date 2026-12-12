import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Film,
  MapPin,
  Sparkles,
  Coffee,
  Croissant,
  Sun,
  Phone,
  Navigation,
  Armchair,
  Mic,
  Flame,
  Wifi,
  Trees,
  ParkingSquare,
  Users,
  Baby,
  Car,
} from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { SEATING_ZONES } from '../../data/seedData';
import { CAFE_INFO } from '../../data/cafeInfo';
import SignatureHighlights from '../../components/SignatureHighlights';
import MocktailShowcase from '../../components/MocktailShowcase';
import InteriorShowcase from '../../components/InteriorShowcase';
import FunMastiShowcase from '../../components/FunMastiShowcase';

const FACILITY_ICONS = {
  Armchair,
  Mic,
  Flame,
  Wifi,
  Trees,
  ParkingSquare,
  Users,
  Sun,
  Baby,
  Car,
};

const HERO_VIDEO_DURATION_MS = 30000;
const HERO_PHOTO_DURATION_MS = 10000;

const HERO_BANNER_SLIDES = [
  {
    id: 'intro-video',
    type: 'video',
    src: '/videos/la-letizia-intro.mp4',
    poster: '/images/hero-bg-ai.jpg',
    label: 'Intro Film',
    durationMs: HERO_VIDEO_DURATION_MS,
  },
  {
    id: 'ai-lounge',
    type: 'image',
    src: '/images/hero-bg-ai.jpg',
    label: 'Velvet Lounge',
    durationMs: HERO_PHOTO_DURATION_MS,
  },
  {
    id: 'ai-rooftop',
    type: 'image',
    src: '/images/hero-bg-ai-2.jpg',
    label: 'Rooftop Twilight',
    durationMs: HERO_PHOTO_DURATION_MS,
  },
  {
    id: 'ai-bar',
    type: 'image',
    src: '/images/hero-bg-ai-3.jpg',
    label: 'Espresso & Mocktail Bar',
    durationMs: HERO_PHOTO_DURATION_MS,
  },
];

export default function HomePage() {
  const { menuItems } = useCafe();
  const featuredItems = menuItems.filter((item) => item.featured).slice(0, 4);

  const [videoFailed, setVideoFailed] = useState(false);
  const [activeBannerIndex, setActiveBannerIndex] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 1
      : 0
  );
  const videoRef = useRef(null);

  const advanceToNextPhoto = useCallback(() => {
    setActiveBannerIndex((prev) => {
      const next = prev + 1;
      if (next >= HERO_BANNER_SLIDES.length) {
        return videoFailed ? 1 : 0;
      }
      return next;
    });
  }, [videoFailed]);

  // Control video playback & 30s video -> 10s AI photo auto-slide cycle
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isVideoActive = activeBannerIndex === 0 && !videoFailed;

    if (videoRef.current) {
      if (isVideoActive) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }

    if (prefersReduced) return undefined;

    const delay = isVideoActive ? HERO_VIDEO_DURATION_MS : HERO_PHOTO_DURATION_MS;
    const timer = window.setTimeout(advanceToNextPhoto, delay);
    return () => window.clearTimeout(timer);
  }, [activeBannerIndex, videoFailed, advanceToNextPhoto]);

  const currentSlide = HERO_BANNER_SLIDES[activeBannerIndex] || HERO_BANNER_SLIDES[1];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-entrance is-revealed relative overflow-hidden bg-[#2C1E16] text-[#FAF6F0]">
        {/* Layered Banner: 30s Intro Video -> 10s Auto-Sliding AI Photos */}
        {!videoFailed && (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              activeBannerIndex === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            src="/videos/la-letizia-intro.mp4"
            poster="/images/hero-bg-ai.jpg"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={() => setActiveBannerIndex(1)}
            onError={() => {
              setVideoFailed(true);
              setActiveBannerIndex((prev) => (prev === 0 ? 1 : prev));
            }}
            aria-hidden="true"
          />
        )}

        {HERO_BANNER_SLIDES.filter((slide) => slide.type === 'image').map((slide) => {
          const slideIndex = HERO_BANNER_SLIDES.findIndex((s) => s.id === slide.id);
          const isActive = activeBannerIndex === slideIndex;
          return (
            <img
              key={slide.id}
              src={slide.src}
              alt=""
              aria-hidden="true"
              fetchPriority={slideIndex === 1 ? 'high' : undefined}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? 'opacity-100 hero-bg-kenburns'
                  : 'opacity-0 pointer-events-none'
              }`}
            />
          );
        })}

        <div className="hero-video-scrim absolute inset-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="hero-copy lg:col-span-7 max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2EAE0]/85 border border-[#FAF6F0]/40 text-xs font-semibold uppercase tracking-[0.18em] text-[#2C1E16]">
                <Sparkles className="w-3.5 h-3.5 text-[#2C1E16]" />
                {CAFE_INFO.name} • Ballygunge, Kolkata
              </div>

              <h1 className="hero-title font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-bold leading-[1.08] tracking-tight">
                {CAFE_INFO.name}
              </h1>

              <p className="hero-subtitle text-lg sm:text-2xl font-semibold text-[#FAF6F0] leading-snug">
                Crafted Coffee, Fresh Viennoiserie &amp; Warm Moments
              </p>

              <p className="text-sm sm:text-lg text-[#FAF6F0]/85 leading-relaxed max-w-xl">
                Step into {CAFE_INFO.name}—where artisanal cold coffees and charcoal-grilled
                kebabs meet rooftop cabanas, open mic nights, and unhurried conversation.
              </p>

              {/* CTAs */}
              <div className="hero-actions flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/reserve"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] font-semibold text-sm shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                >
                  Reserve a Table
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF6F0]/10 hover:bg-[#FAF6F0]/20 border border-[#FAF6F0]/30 text-[#FAF6F0] font-semibold text-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
                >
                  Explore Menu
                </Link>
              </div>

              {/* Hours & Location Strip */}
              <div className="pt-6 sm:pt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs sm:text-sm text-[#FAF6F0]/85 border-t border-[#FAF6F0]/20">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FAF6F0] shrink-0" />
                  <span>{CAFE_INFO.hours} (Late-Night Rooftop)</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FAF6F0] shrink-0" />
                  <span>{CAFE_INFO.address}</span>
                </div>
              </div>
            </div>

            {/* Editorial Mirror Reflection Showcase Card */}
            <div className="hero-mirror-card lg:col-span-5 max-w-sm sm:max-w-md w-full mx-auto lg:ml-auto">
              <div className="relative rounded-3xl overflow-hidden border border-[#B8860B]/45 bg-[#1E130D] shadow-[0_24px_56px_rgba(0,0,0,0.45)] group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/hero-mirror-card-ai.jpg"
                    alt="Iced coffee and freshly baked croissant beside an arched brass mirror at La Letizia Cafe"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="hero-mirror-sheen absolute inset-0 pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E130D]/80 via-transparent to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2EAE0]/80">
                        Artisanal Pour &amp; Bake
                      </p>
                      <p className="font-serif text-sm sm:text-base font-semibold text-[#FAF6F0]">
                        Warm Mirrors, Slow Mornings
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#FAF6F0]/15 backdrop-blur-md border border-[#FAF6F0]/25 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] shrink-0">
                      11 AM – 2 AM
                    </span>
                  </div>
                </div>
              </div>

              {/* Subtle CSS Mirror Reflection below card */}
              <div
                aria-hidden="true"
                className="hero-mirror-reflection hidden sm:block relative h-16 mx-3 mt-1 rounded-t-2xl overflow-hidden pointer-events-none select-none"
              >
                <img
                  src="/images/hero-mirror-card-ai.jpg"
                  alt=""
                  className="w-full h-full object-cover object-bottom -scale-y-100 blur-[1.5px] opacity-60"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Banner Controls Bar (30s Intro Film & 10s AI Photo Switcher) */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1E130D]/65 backdrop-blur-md border border-[#FAF6F0]/20 text-[11px] font-medium text-[#FAF6F0]/90">
            {currentSlide.type === 'video' ? (
              <Film className="w-3.5 h-3.5 text-[#C86D51]" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-[#C86D51]" />
            )}
            <span>{currentSlide.label}</span>
            <span className="text-[#FAF6F0]/50">•</span>
            <span className="text-[#FAF6F0]/75">
              {currentSlide.type === 'video' ? '30s Film' : '10s Slide'}
            </span>
          </div>

          <div
            className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#1E130D]/65 backdrop-blur-md border border-[#FAF6F0]/20"
            role="tablist"
            aria-label="Hero banner slides"
          >
            {HERO_BANNER_SLIDES.map((slide, idx) => {
              if (slide.type === 'video' && videoFailed) return null;
              const isActive = activeBannerIndex === idx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${slide.label}`}
                  onClick={() => setActiveBannerIndex(idx)}
                  className={`relative overflow-hidden px-3 py-1 rounded-full text-[11px] font-semibold transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#C86D51] text-[#2C1E16] shadow-sm'
                      : 'text-[#FAF6F0]/80 hover:text-[#FAF6F0] hover:bg-[#FAF6F0]/10'
                  }`}
                >
                  {slide.type === 'video' ? 'Film' : `0${idx}`}
                </button>
              );
            })}
          </div>
        </div>
        <div className="hero-scroll-cue" aria-hidden="true" />
      </section>

      {/* Signature Highlights */}
      <SignatureHighlights featuredItems={featuredItems} />

      {/* Mocktails & Coolers Showcase */}
      <MocktailShowcase />

      {/* Café Experience & Ambiance */}
      <section
        data-scroll-reveal
        className="editorial-section relative overflow-hidden bg-[#F2EAE0] border-y border-[#B8860B]/10 py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-[0.06] pointer-events-none"
          style={{ backgroundImage: "url('/images/hero-bg-ai.jpg')" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold">
                The La Letizia Experience
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1E16] leading-tight">
                A Rooftop &amp; Indoor Haven in Ballygunge
              </h2>
              <p className="text-sm sm:text-base text-[#4A3525]/85 leading-relaxed">
                Located opposite Quest Mall Gate 5, {CAFE_INFO.name} brings together cozy
                indoor booths, breezy outdoor seating, and a starlit rooftop lounge—perfect
                for afternoon coffee, open mic evenings, and late-night bites.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#FAF6F0] p-4 rounded-xl border border-[#B8860B]/10">
                  <Coffee className="w-5 h-5 text-[#2C1E16] mb-2" />
                  <p className="font-serif font-semibold text-sm">Signature Brews</p>
                  <p className="text-xs text-[#4A3525]/75 mt-0.5">
                    Cold coffees, lattes &amp; teas
                  </p>
                </div>
                <div className="bg-[#FAF6F0] p-4 rounded-xl border border-[#B8860B]/10">
                  <Croissant className="w-5 h-5 text-[#2C1E16] mb-2" />
                  <p className="font-serif font-semibold text-sm">Multi-Cuisine Kitchen</p>
                  <p className="text-xs text-[#4A3525]/75 mt-0.5">
                    Kebabs, pizzas, pastas &amp; more
                  </p>
                </div>
              </div>
            </div>

            {/* Seating Zones Preview */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SEATING_ZONES.map((zone) => (
                <div
                  key={zone.id}
                  className="bg-[#FAF6F0] rounded-2xl p-5 border border-[#B8860B]/15 flex flex-col justify-between space-y-3 shadow-[0_4px_16px_rgba(44,30,22,0.03)] hover:border-[#C86D51]/50 hover:shadow-sm transition-all duration-300"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2C1E16]">
                        <Sun className="w-3.5 h-3.5" />
                        Up to {zone.capacity} guests
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#2C1E16]">
                      {zone.label}
                    </h3>
                    <p className="text-xs text-[#4A3525]/80 leading-relaxed">
                      {zone.description}
                    </p>
                  </div>
                  <Link
                    to={`/reserve?zone=${encodeURIComponent(zone.id)}`}
                    className="group/link text-xs font-semibold text-[#2C1E16] hover:text-[#C86D51] transition-colors inline-flex items-center gap-1 pt-1"
                  >
                    Reserve this space{' '}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cafe Interior & Spaces Showcase */}
      <InteriorShowcase />

      {/* Available Facilities & Amenities */}
      <section
        id="facilities"
        data-scroll-reveal
        className="editorial-section scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24"
      >
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold">
            Guest Comforts
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1E16]">
            Available Facilities &amp; Amenities
          </h2>
          <p className="text-sm text-[#4A3525]/80">
            Designed for workdays, family outings, group hangouts, and late-night drives.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 auto-rows-fr gap-4">
          {CAFE_INFO.facilities.map((facility, index) => {
            const Icon = FACILITY_ICONS[facility.icon] || Sparkles;
            return (
              <div
                key={facility.id}
                data-facility-reveal
                style={{ '--facility-delay': `${index * 55}ms` }}
                className="min-h-[8.5rem] bg-[#F2EAE0] rounded-2xl border border-[#B8860B]/15 p-4 flex flex-col items-center justify-center text-center gap-3 shadow-[0_4px_16px_rgba(44,30,22,0.03)]"
              >
                <div className="w-10 h-10 rounded-full bg-[#FAF6F0] border border-[#B8860B]/15 text-[#C86D51] flex items-center justify-center">
                  <Icon className="w-5 h-5" strokeWidth={1.7} />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#2C1E16] leading-snug">
                  {facility.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Fun & Masti Auto-Sliding Moments */}
      <FunMastiShowcase />

      {/* Location & Contact Map Section */}
      <section
        id="location"
        data-scroll-reveal
        className="editorial-section scroll-mt-24 bg-[#F2EAE0]/70 border-t border-[#B8860B]/10 py-20 sm:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-[#F2EAE0] rounded-3xl border border-[#B8860B]/15 p-8 sm:p-9 flex flex-col justify-between space-y-7 shadow-sm">
              <div className="space-y-4">
                <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold">
                  Find Us
                </p>
                <h2 className="font-serif text-3xl font-bold text-[#2C1E16]">
                  Location &amp; Contact
                </h2>
                <p className="text-sm text-[#4A3525]/80 leading-relaxed">
                  Visit {CAFE_INFO.name} right across from Quest Mall Gate 5 for indoor,
                  outdoor, or rooftop dining.
                </p>

                <div className="space-y-3 pt-2 text-sm text-[#2C1E16]">
                  <div className="flex items-start gap-3">
                    <span className="location-pin-pulse mt-1">
                      <MapPin className="w-4 h-4 text-[#2C1E16]" />
                    </span>
                    <span>{CAFE_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#2C1E16] shrink-0" />
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="font-semibold hover:text-[#2C1E16] transition-colors"
                    >
                      {CAFE_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#2C1E16] shrink-0" />
                    <span>{CAFE_INFO.hours}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={CAFE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2C1E16] hover:bg-[#4A3525] text-[#FAF6F0] text-sm font-semibold transition-colors"
                >
                  <span className="location-pin-pulse">
                    <Navigation className="w-4 h-4" />
                  </span>
                  Get directions
                </a>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#2C1E16]" />
                  Call Café
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F2EAE0] rounded-3xl border border-[#B8860B]/15 overflow-hidden shadow-sm min-h-[360px] flex flex-col">
              <div className="px-5 py-3.5 border-b border-[#B8860B]/10 flex items-center justify-between bg-[#FAF6F0]">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4A3525]">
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
                className="w-full flex-1 min-h-[280px] border-0"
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
