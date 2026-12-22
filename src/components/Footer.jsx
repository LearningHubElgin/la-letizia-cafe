import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook, Send, Navigation } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { CAFE_INFO } from '../data/cafeInfo';
import { WhatsAppIcon } from './WhatsAppFloat';

export default function Footer() {
  const { addToast } = useCafe();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    addToast(
      `Thanks for your interest in La Letizia Cafe & Restro updates. Call ${CAFE_INFO.phone} for current menu and event details.`
    );
    setEmail('');
  };

  const renderSocialLinks = (buttonSizeClass) => (
    <>
      <a
        href={CAFE_INFO.instagramUrl || '#instagram'}
        target={CAFE_INFO.instagramUrl ? '_blank' : undefined}
        rel={CAFE_INFO.instagramUrl ? 'noopener noreferrer' : undefined}
        onClick={(e) => {
          if (!CAFE_INFO.instagramUrl) {
            e.preventDefault();
            addToast('Follow @laletiziacafe on Instagram', 'info');
          }
        }}
        className={`${buttonSizeClass} rounded-full bg-[#F2EAE0]/80 hover:bg-[#C86D51] flex items-center justify-center transition-colors`}
        aria-label="Instagram"
      >
        <Instagram className="w-4 h-4" />
      </a>
      <a
        href={CAFE_INFO.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonSizeClass} rounded-full bg-[#F2EAE0]/80 hover:bg-[#C86D51] flex items-center justify-center transition-colors`}
        aria-label="Facebook"
      >
        <Facebook className="w-4 h-4" />
      </a>
      <a
        href={CAFE_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonSizeClass} rounded-full bg-[#F2EAE0]/80 hover:bg-[#25D366] hover:text-white flex items-center justify-center transition-colors`}
        aria-label="WhatsApp"
      >
        <WhatsAppIcon className="w-4 h-4" />
      </a>
    </>
  );

  return (
    <footer className="bg-[#FAF6F0] text-[#2C1E16] pt-7 sm:pt-14 lg:pt-16 pb-5 sm:pb-10 border-t border-[#B8860B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 lg:gap-x-10 gap-y-4 sm:gap-y-10 pb-5 sm:pb-12 border-b border-[#2C1E16]/10">
          {/* Brand */}
          <div className="space-y-2 sm:space-y-3 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between gap-2 lg:block lg:space-y-3">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#F2EAE0] p-1 flex items-center justify-center shrink-0">
                  <img
                    src="/images/logo.png"
                    alt="La Letizia Cafe & Restro"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-serif text-base sm:text-xl font-semibold whitespace-nowrap truncate">
                  {CAFE_INFO.name}
                </span>
              </div>
              <div className="flex items-center gap-1.5 lg:hidden shrink-0">
                {renderSocialLinks('w-8 h-8')}
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#2C1E16]/75 leading-snug sm:leading-relaxed">
              Artisanal coffeehouse, multi-cuisine kitchen &amp; rooftop lounge in Ballygunge, Kolkata.
            </p>
            <div className="hidden lg:flex items-center gap-3 pt-1">
              {renderSocialLinks('w-9 h-9')}
            </div>
          </div>

          {/* Visit & Hours */}
          <div className="space-y-2 sm:space-y-2.5 pt-3 border-t border-[#2C1E16]/8 sm:border-0 sm:pt-0">
            <h4 className="footer-heading font-serif text-sm sm:text-lg font-medium text-[#2C1E16]">Visit Us</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#2C1E16]/75">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2C1E16] shrink-0 mt-0.5" />
                <span>{CAFE_INFO.shortAddress}</span>
              </li>
              <li className="flex flex-wrap items-center gap-x-4 gap-y-1.5 sm:block sm:space-y-2">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2C1E16] shrink-0" />
                  <a
                    href={CAFE_INFO.phoneHref}
                    className="hover:text-[#C86D51] transition-colors"
                  >
                    {CAFE_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2C1E16] shrink-0" />
                  <span>{CAFE_INFO.hours}</span>
                </div>
              </li>
              <li className="flex flex-wrap items-center justify-between gap-2 sm:block sm:space-y-2">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2C1E16] shrink-0" />
                  <a
                    href={`mailto:${CAFE_INFO.email}`}
                    className="truncate hover:text-[#C86D51] transition-colors"
                  >
                    {CAFE_INFO.email}
                  </a>
                </div>
                <div className="sm:pt-0.5">
                  <a
                    href={CAFE_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:p-0 rounded-full sm:rounded-none bg-[#C86D51]/15 sm:bg-transparent text-[11px] sm:text-xs font-semibold text-[#C86D51] hover:text-[#2C1E16] hover:underline transition-colors shrink-0"
                  >
                    <Navigation className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    Get directions
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 sm:space-y-2.5 pt-3 border-t border-[#2C1E16]/8 sm:border-0 sm:pt-0">
            <h4 className="footer-heading font-serif text-sm sm:text-lg font-medium text-[#2C1E16]">Explore</h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-1.5 sm:gap-y-2 text-xs sm:text-sm text-[#2C1E16]/75">
              <li>
                <Link to="/menu" className="hover:text-[#2C1E16] transition-colors">
                  Tea, Coffee &amp; Mocktails
                </Link>
              </li>
              <li>
                <Link to="/reserve" className="hover:text-[#2C1E16] transition-colors">
                  Reserve a Table
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#2C1E16] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/#highlights" className="hover:text-[#2C1E16] transition-colors">
                  Signature Highlights
                </Link>
              </li>
              <li>
                <Link to="/#interior" className="hover:text-[#2C1E16] transition-colors">
                  Café Interior
                </Link>
              </li>
              <li>
                <Link to="/#private-section" className="hover:text-[#2C1E16] transition-colors">
                  Private Section
                </Link>
              </li>
              <li>
                <Link to="/#fun-masti" className="hover:text-[#2C1E16] transition-colors">
                  Fun &amp; Masti
                </Link>
              </li>
              <li>
                <Link to="/#location" className="hover:text-[#2C1E16] transition-colors">
                  Café Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-2 sm:space-y-2.5 pt-3 border-t border-[#2C1E16]/8 sm:border-0 sm:pt-0 sm:col-span-2 lg:col-span-1">
            <h4 className="footer-heading font-serif text-sm sm:text-lg font-medium text-[#2C1E16]">
              Café Updates
            </h4>
            <p className="text-xs sm:text-sm text-[#2C1E16]/75 leading-snug sm:leading-relaxed">
              Stay tuned for open mic nights, seasonal specials &amp; rooftop events.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for café updates"
                className="flex-1 min-w-0 px-3 py-1.5 sm:py-2 rounded-lg bg-[#F2EAE0]/70 border border-[#2C1E16]/15 text-xs sm:text-sm text-[#2C1E16] placeholder:text-[#4A3525]/70 focus:outline-none focus:border-[#C86D51]"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 sm:py-2 rounded-lg bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] text-sm font-medium transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Subscribe"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-4 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-4 text-center sm:text-left text-[11px] sm:text-xs text-[#2C1E16]/70">
          <p>© {new Date().getFullYear()} Prajapati Tracom Pvt. Ltd. • La Letizia Café. All rights reserved.</p>
          <p>Artisanal Coffeehouse &amp; Restro Lounge</p>
        </div>
      </div>
    </footer>
  );
}
