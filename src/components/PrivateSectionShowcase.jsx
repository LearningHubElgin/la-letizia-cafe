import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Expand,
  Film,
  Lock,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import PhotoContactBadge from './PhotoContactBadge';

const PRIVATE_PHOTO = {
  id: 'private-booth-photo',
  title: 'Botanical Arch Private Booth',
  caption:
    'Warm geometric pendant lighting, plush cushioned U-seating, and backlit botanical panels behind tinted glass.',
  src: '/images/private/private-section.jpg',
};

const PRIVATE_VIDEOS = [
  {
    id: 'private-video-lounge',
    title: 'Private Lounge & Screen',
    badge: 'Lounge Tour',
    caption:
      'Step inside the peacock-mural lounge with a dedicated smart TV, high-back seating, and our glowing moon-disc booth.',
    src: '/videos/private/private-section-1.mp4',
  },
  {
    id: 'private-video-booths',
    title: 'Semi-Private Cabana Booths',
    badge: 'Booths Tour',
    caption:
      'Walk through the enclosed cushioned booths framed by backlit wave walls, geometric lattice glow, and botanical arches.',
    src: '/videos/private/private-section-2.mp4',
  },
];

export default function PrivateSectionShowcase() {
  const [lightboxMedia, setLightboxMedia] = useState(null);
  const [unmutedVideos, setUnmutedVideos] = useState({});
  const videoRefs = useRef({});

  const closeLightbox = useCallback(() => setLightboxMedia(null), []);

  const toggleVideoMute = (id) => {
    const el = videoRefs.current[id];
    const nextUnmuted = !unmutedVideos[id];
    if (el) {
      el.muted = !nextUnmuted;
      if (nextUnmuted) {
        el.play().catch(() => {});
      }
    }
    setUnmutedVideos((prev) => ({ ...prev, [id]: nextUnmuted }));
  };

  useEffect(() => {
    if (!lightboxMedia) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxMedia, closeLightbox]);

  return (
    <section
      id="private-section"
      data-scroll-reveal
      className="editorial-section scroll-mt-24 relative overflow-hidden bg-[#FAF6F0] border-t border-[#B8860B]/12 py-12 sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="cafe-orb-gold absolute -top-20 -left-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl" />
        <div className="cafe-orb-terracotta absolute -bottom-24 -right-16 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
          <div>
            <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold mb-1.5">
              Exclusive Seating &amp; Celebrations
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#2C1E16] flex items-center gap-2.5">
              <span>Private Section</span>
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#C86D51]/15 text-[#C86D51]">
                <Lock className="w-4 h-4" />
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A3525]/80 mt-2 max-w-2xl">
              Enclosed cushioned booths and a dedicated screen lounge designed for
              birthdays, intimate dinners, and private group hangouts.
            </p>
          </div>

          <Link
            to="/reserve?zone=Cozy%20Indoor%20Booth"
            className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A3525] hover:text-[#C86D51] transition-colors shrink-0"
          >
            Reserve Private Booth
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
          </Link>
        </div>

        {/* Row 1: Uncropped 3:2 Photo Spotlight (Left 7 cols) + Editorial Summary Card (Right 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          <div className="lg:col-span-7 group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-[#2C1E16] border border-[#B8860B]/20 shadow-[0_14px_38px_rgba(44,30,22,0.12)] aspect-[3/2]">
            <img
              src={PRIVATE_PHOTO.src}
              alt={PRIVATE_PHOTO.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1E130D]/80 via-[#1E130D]/15 to-transparent pointer-events-none"
            />

            <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0]/90 backdrop-blur-sm text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2C1E16] shadow-sm">
                <Sparkles className="w-3 h-3 text-[#C86D51]" />
                Private Booth
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxMedia({ type: 'image', ...PRIVATE_PHOTO })
                }
                aria-label={`Inspect ${PRIVATE_PHOTO.title}`}
                className="w-9 h-9 rounded-full bg-[#FAF6F0]/90 hover:bg-[#FAF6F0] text-[#2C1E16] flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-105 cursor-pointer"
              >
                <Expand className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 z-10 space-y-1">
              <h3 className="font-serif text-lg sm:text-2xl font-bold text-[#FAF6F0] leading-tight">
                {PRIVATE_PHOTO.title}
              </h3>
              <p className="hidden sm:block text-xs sm:text-sm text-[#FAF6F0]/85 max-w-xl leading-relaxed">
                {PRIVATE_PHOTO.caption}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F2EAE0] rounded-2xl sm:rounded-3xl border border-[#B8860B]/15 p-5 sm:p-8 flex flex-col justify-between gap-5 shadow-[0_6px_24px_rgba(44,30,22,0.05)]">
            <div className="space-y-3 sm:space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C86D51]">
                <Users className="w-3.5 h-3.5" />
                <span>Ideal for Groups &amp; Celebrations</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2C1E16] leading-snug">
                Your Own Cozy Corner, Away From the Crowd
              </h3>
              <p className="text-sm text-[#4A3525]/85 leading-relaxed">
                Tucked behind tinted glass dividers, our private booths feature
                deep cushioned U-seating, warm pendant lights, and a dedicated
                smart TV screen for birthdays, match screenings, and unhurried
                late-night dining.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {['Enclosed U-Booths', 'Smart TV Screen', 'Birthday Ready'].map(
                  (highlight) => (
                    <span
                      key={highlight}
                      className="px-3 py-1 rounded-full bg-[#FAF6F0] border border-[#B8860B]/18 text-[11px] font-semibold text-[#2C1E16]"
                    >
                      {highlight}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#B8860B]/15">
              <Link
                to="/reserve?zone=Cozy%20Indoor%20Booth"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] font-semibold text-xs sm:text-sm transition-colors"
              >
                Book Private Booth
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  setLightboxMedia({ type: 'image', ...PRIVATE_PHOTO })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FAF6F0] hover:bg-[#FAF6F0]/80 border border-[#B8860B]/20 text-[#2C1E16] font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <Expand className="w-3.5 h-3.5" />
                View Full Photo
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Two Balanced Auto-Playing Video Tour Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {PRIVATE_VIDEOS.map((video) => {
            const isUnmuted = !!unmutedVideos[video.id];
            return (
              <div
                key={video.id}
                className="bg-[#F2EAE0] rounded-2xl sm:rounded-3xl border border-[#B8860B]/20 overflow-hidden shadow-[0_8px_26px_rgba(44,30,22,0.06)] flex flex-row items-stretch"
              >
                {/* Clean 9:16 Portrait Video Reel */}
                <div className="relative w-36 sm:w-48 shrink-0 aspect-[9/16] bg-[#1A110B] overflow-hidden">
                  <video
                    ref={(el) => {
                      videoRefs.current[video.id] = el;
                    }}
                    src={video.src}
                    poster={PRIVATE_PHOTO.src}
                    autoPlay
                    muted={!isUnmuted}
                    loop
                    playsInline
                    preload="auto"
                    onClick={() =>
                      setLightboxMedia({ type: 'video', ...video })
                    }
                    className="absolute inset-0 w-full h-full object-cover cursor-pointer"
                  />
                </div>

                {/* Editorial Details + Video Controls */}
                <div className="flex-1 min-w-0 p-4 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF6F0] border border-[#B8860B]/20 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C86D51]">
                      <Film className="w-3 h-3" />
                      {video.badge}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2C1E16] leading-snug">
                      {video.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A3525]/85 leading-relaxed">
                      {video.caption}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#B8860B]/15">
                    <button
                      type="button"
                      onClick={() => toggleVideoMute(video.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6F0] hover:bg-[#FAF6F0]/80 border border-[#B8860B]/25 text-xs font-semibold text-[#2C1E16] transition-colors cursor-pointer"
                    >
                      {isUnmuted ? (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-[#C86D51]" />
                          Sound On
                        </>
                      ) : (
                        <>
                          <VolumeX className="w-3.5 h-3.5 text-[#4A3525]" />
                          Unmute
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxMedia({ type: 'video', ...video })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2C1E16] hover:bg-[#4A3525] text-[#FAF6F0] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Expand className="w-3.5 h-3.5" />
                      Full Screen
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Portaled Lightbox for Private Section Photo or Video */}
      {lightboxMedia &&
        createPortal(
          <div
            className="gallery-lightbox-backdrop fixed inset-0 z-[70] bg-[#1A110B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxMedia.title}
          >
            <div
              className={`gallery-lightbox-panel relative w-full max-h-[92vh] flex flex-col ${
                lightboxMedia.type === 'video' ? 'max-w-md' : 'max-w-4xl'
              } bg-[#FAF6F0] rounded-3xl overflow-hidden border border-[#B8860B]/30 shadow-2xl`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close private section preview"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-[#FAF6F0]/95 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-md"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative bg-[#1A110B] flex-1 min-h-0 flex items-center justify-center p-3 sm:p-4">
                {lightboxMedia.type === 'video' ? (
                  <video
                    src={lightboxMedia.src}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="max-h-[70vh] w-auto max-w-full rounded-2xl"
                  />
                ) : (
                  <img
                    src={lightboxMedia.src}
                    alt={lightboxMedia.title}
                    className="max-h-[70vh] w-full object-contain rounded-2xl"
                  />
                )}
              </div>

              <div className="p-5 sm:p-6 bg-[#FAF6F0] shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C86D51]">
                    Private Section
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#2C1E16]">
                    {lightboxMedia.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A3525]/85">
                    {lightboxMedia.caption}
                  </p>
                </div>
                <PhotoContactBadge />
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
