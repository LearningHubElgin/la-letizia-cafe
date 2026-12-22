import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CalendarCheck, Menu, X } from 'lucide-react';

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const isHomePage = pathname === '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/about', label: 'About Us' },
  ];

  const linkClass = ({ isActive }) =>
    `relative py-2 text-sm font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:transition-transform after:duration-300 ${
      isHomePage
        ? isActive
          ? 'text-[#2C1E16] font-semibold after:scale-x-100 after:bg-[#C86D51]'
          : 'text-[#2C1E16]/80 hover:text-[#2C1E16] after:scale-x-0 after:bg-[#B8860B] hover:after:scale-x-100'
        : isActive
          ? 'text-[#FAF6F0] font-semibold after:scale-x-100 after:bg-[#B8860B]'
          : 'text-[#FAF6F0]/80 hover:text-[#FAF6F0] after:scale-x-0 after:bg-[#B8860B] hover:after:scale-x-100'
    }`;

  const reserveCtaClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 shadow-[0_6px_18px_rgba(200,109,81,0.28)] hover:-translate-y-0.5 ${
      isActive
        ? 'bg-[#B8860B] text-[#FAF6F0] ring-2 ring-[#FAF6F0]/50'
        : 'bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] border border-[#B8860B]/40'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-md border-b transition-[border-color,box-shadow,background-color] duration-300 ${
        isHomePage
          ? `bg-[#FAF6F0]/85 ${
              isScrolled
                ? 'border-[#B8860B]/35 shadow-[0_4px_18px_rgba(44,30,22,0.07)]'
                : 'border-transparent'
            }`
          : 'bg-[#2C1E16] border-[#B8860B]/40 shadow-[0_4px_18px_rgba(44,30,22,0.18)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 sm:gap-2.5 group min-w-0"
          onClick={() => setMobileOpen(false)}
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#F2EAE0] border border-[#B8860B]/20 p-1 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform shrink-0">
            <img
              src="/images/logo.png"
              alt="La Letizia Cafe & Restro"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <span className={`font-serif text-lg sm:text-xl font-semibold tracking-tight ${isHomePage ? 'text-[#2C1E16]' : 'text-[#FAF6F0]'} block leading-none truncate`}>
              La Letizia Café
            </span>
            <span className={`text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] ${isHomePage ? 'text-[#4A3525]/75' : 'text-[#FAF6F0]/70'} font-medium block`}>
              CAFE AND RESTRO
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/reserve" className={reserveCtaClass}>
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>Reserve a Table</span>
          </NavLink>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isHomePage
                ? 'text-[#2C1E16] hover:bg-[#F2EAE0]'
                : 'text-[#FAF6F0] hover:bg-[#FAF6F0]/10'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-b px-4 py-5 space-y-2 shadow-sm ${
            isHomePage
              ? 'bg-[#FAF6F0] border-[#B8860B]/15'
              : 'bg-[#2C1E16] border-[#B8860B]/40'
          }`}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium ${
                  isHomePage
                    ? isActive
                      ? 'bg-[#F2EAE0] text-[#2C1E16] font-semibold'
                      : 'text-[#2C1E16] hover:bg-[#F2EAE0]/60'
                    : isActive
                      ? 'bg-[#FAF6F0]/10 text-[#FAF6F0] font-semibold ring-1 ring-[#B8860B]/60'
                      : 'text-[#FAF6F0]/85 hover:bg-[#FAF6F0]/10'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-2">
            <NavLink
              to="/reserve"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#B8860B] text-[#FAF6F0]'
                    : 'bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16]'
                }`
              }
            >
              <CalendarCheck className="w-4 h-4 shrink-0" />
              <span>Reserve a Table</span>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
