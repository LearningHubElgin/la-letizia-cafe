import React from 'react';
import { Phone } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';

/**
 * Clickable phone badge rendered inside every photo lightbox preview.
 */
export default function PhotoContactBadge({ variant = 'card' }) {
  const isFloating = variant === 'floating';

  return (
    <a
      href={CAFE_INFO.photoContactHref}
      onClick={(e) => e.stopPropagation()}
      aria-label={`Call ${CAFE_INFO.photoContactPhone}`}
      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-colors shrink-0 ${
        isFloating
          ? 'bg-[#FAF6F0]/95 hover:bg-[#C86D51] text-[#2C1E16] shadow-lg'
          : 'bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] hover:text-[#2C1E16] shadow-sm'
      }`}
    >
      <Phone className="w-3.5 h-3.5 shrink-0" />
      <span>{CAFE_INFO.photoContactPhone}</span>
    </a>
  );
}
