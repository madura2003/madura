'use client';

import React from 'react';
import { buildWhatsAppUrl } from '@/data/site-data';
import { WhatsAppIcon } from './BrandIcons';

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp හරහා මධුර කෝකිල සර් සමඟ සම්බන්ධ වන්න"
        className="group relative flex items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-gold rounded-full"
      >
        {/* Subtle desktop hover tooltip */}
        <span className="hidden sm:inline-flex items-center rounded-full bg-forest-dark text-ivory border border-gold/30 text-xs font-semibold px-3.5 py-2 shadow-elevated opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
          WhatsApp සම්බන්ධ වන්න
        </span>

        <span className="relative flex items-center justify-center w-14 h-14 sm:w-[3.75rem] sm:h-[3.75rem] rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.65)] transition-transform duration-200 group-hover:scale-105">
          {/* Subtle pulse ring */}
          <span
            className="absolute inset-0 rounded-full bg-[#25D366] wa-pulse-ring pointer-events-none"
            aria-hidden="true"
          />
          <WhatsAppIcon className="relative w-7 h-7 sm:w-8 sm:h-8" />
        </span>
      </a>
    </div>
  );
}
