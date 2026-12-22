import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Coffee,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
  UtensilsCrossed,
  Check,
} from 'lucide-react';
import { CAFE_INFO } from '../../data/cafeInfo';
import { SEATING_ZONES } from '../../data/seedData';
import { REAL_MENU_ITEMS } from '../../data/menuData';
import { WhatsAppIcon } from '../../components/WhatsAppFloat';

export default function AboutPage() {
  return (
    <div className="bg-[#FAF6F0] text-[#2C1E16]">
      {/* Story Hero with Full HD Background Image */}
      <section className="relative overflow-hidden bg-[#1A100B] border-b border-[#B8860B]/20">
        <img
          src="/images/about-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#160D08]/88 via-[#1A100B]/76 to-[#160D08]/62"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#F2EAE0] font-semibold">
                About Us
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FAF6F0] leading-tight">
                A Warm Rooftop &amp; Glasshouse Haven in Ballygunge
              </h1>
              <p className="text-sm sm:text-base text-[#FAF6F0]/88 leading-relaxed">
                Situated at {CAFE_INFO.address}, {CAFE_INFO.name} is designed for
                unhurried conversations, freshly brewed coffee, multi-cuisine dining,
                and late-night rooftop gatherings—open daily from midday until 5:00 AM.
              </p>
              <p className="text-sm sm:text-base text-[#FAF6F0]/85 leading-relaxed">
                Whether you are stopping by for an afternoon coffee inside our sunlit
                conservatory, celebrating with friends in our Private Section, or
                enjoying open mic evenings on the rooftop, every corner is crafted
                to feel welcoming.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/reserve"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] text-xs sm:text-sm font-semibold transition-colors shadow-lg"
                >
                  Reserve a Table
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FAF6F0]/12 hover:bg-[#FAF6F0]/22 border border-[#FAF6F0]/35 text-[#FAF6F0] text-xs sm:text-sm font-semibold backdrop-blur-sm transition-colors"
                >
                  Explore Menu
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-[#FAF6F0]/25 shadow-2xl aspect-[3/2] bg-[#2C1E16]">
                <img
                  src="/images/hero-glasshouse.jpg"
                  alt="La Letizia Café & Restro sunlit glasshouse dining space"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights / Numbers */}
      <section className="bg-[#F2EAE0]/70 border-y border-[#B8860B]/15 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FAF6F0] rounded-2xl p-6 border border-[#B8860B]/15 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#F2EAE0] text-[#C86D51] flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-xl font-bold text-[#2C1E16]">
              Brews &amp; Handcrafted Coolers
            </h2>
            <p className="text-sm text-[#4A3525]/80 leading-relaxed">
              Signature cold coffees, hot brews, thick shakes, and vibrant mocktails
              mixed fresh at our beverage bar.
            </p>
          </div>

          <div className="bg-[#FAF6F0] rounded-2xl p-6 border border-[#B8860B]/15 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#F2EAE0] text-[#C86D51] flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-xl font-bold text-[#2C1E16]">
              {REAL_MENU_ITEMS.length} Multi-Cuisine Dishes
            </h2>
            <p className="text-sm text-[#4A3525]/80 leading-relaxed">
              From smoky tandoori kebabs, biryani, and Indo-Chinese classics to
              pizzas, pastas, sizzlers, and desserts.
            </p>
          </div>

          <div className="bg-[#FAF6F0] rounded-2xl p-6 border border-[#B8860B]/15 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#F2EAE0] text-[#C86D51] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-xl font-bold text-[#2C1E16]">
              Open Till 5:00 AM Daily
            </h2>
            <p className="text-sm text-[#4A3525]/80 leading-relaxed">
              Daylight conservatory lunches, open mic evenings, private booth
              celebrations, and relaxed late-night dining.
            </p>
          </div>
        </div>
      </section>

      {/* Spaces & Facilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold mb-1.5">
                Spaces &amp; Comfort
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1E16]">
                Four Distinct Seating Zones
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SEATING_ZONES.map((zone) => (
                <div
                  key={zone.id}
                  className="bg-[#F2EAE0]/75 rounded-2xl p-4 sm:p-5 border border-[#B8860B]/15 space-y-1.5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C86D51]">
                    Up to {zone.capacity} guests
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-[#2C1E16]">
                    {zone.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A3525]/80 leading-relaxed">
                    {zone.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#F2EAE0] rounded-3xl border border-[#B8860B]/20 p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold">
                Amenities
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#2C1E16]">
                What We Offer
              </h2>
              <p className="text-sm text-[#4A3525]/80">
                Everything set up for comfortable daytime work sessions, family
                dinners, and late-night hangouts.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {CAFE_INFO.facilities.map((facility) => (
                <div
                  key={facility.id}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#B8860B]/15 text-xs sm:text-sm font-medium text-[#2C1E16]"
                >
                  <Check className="w-3.5 h-3.5 text-[#C86D51] shrink-0" />
                  <span className="truncate">{facility.label}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#B8860B]/15 space-y-3 text-xs sm:text-sm text-[#2C1E16]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C86D51] shrink-0 mt-0.5" />
                <span>{CAFE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C86D51] shrink-0" />
                <span>{CAFE_INFO.hours}</span>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={CAFE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2C1E16] hover:bg-[#4A3525] text-[#FAF6F0] text-xs font-semibold transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                </a>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] text-xs font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {CAFE_INFO.phone}
                </a>
                <a
                  href={CAFE_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
