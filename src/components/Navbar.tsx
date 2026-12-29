'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  NAV_LINKS,
  TEACHER_INFO,
} from '@/data/site-data';
import { CompassMark, WhatsAppIcon } from './BrandIcons';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveHref(`#${id}`);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md border-b border-forest/10 shadow-[0_8px_24px_-18px_rgba(18,61,50,0.28)]'
          : 'bg-ivory/90 backdrop-blur-sm border-b border-forest/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[4.75rem] gap-4">
          {/* Brand Lockup */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group shrink-0 focus:outline-none focus:ring-2 focus:ring-emerald rounded-lg pr-2"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-forest text-ivory flex items-center justify-center shadow-sm group-hover:bg-forest-light transition-colors">
              <CompassMark className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-base sm:text-[1.0625rem] text-forest tracking-tight">
                {TEACHER_INFO.nameSi}
              </span>
              <span className="font-en text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                A/L Geography
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="ප්‍රධාන මෙනුව"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 py-2 rounded-lg text-[0.9rem] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-emerald bg-emerald/8'
                      : 'text-charcoal/80 hover:text-forest hover:bg-forest/5'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-forest hover:bg-emerald text-ivory text-[0.875rem] font-semibold px-4 lg:px-5 py-2.5 shadow-sm transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 text-gold" />
              <span>පන්තියට සම්බන්ධ වන්න</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'මෙනුව වසන්න' : 'මෙනුව විවෘත කරන්න'}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-forest/15 bg-ivory text-forest hover:bg-ivory-warm transition-colors focus:outline-none focus:ring-2 focus:ring-emerald"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Slide-down Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="xl:hidden border-t border-forest/10 bg-ivory shadow-elevated"
        >
          <nav
            aria-label="ජංගම මෙනුව"
            className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-xl text-[0.95rem] font-medium transition-colors ${
                    isActive
                      ? 'bg-forest text-ivory'
                      : 'text-charcoal hover:bg-ivory-warm'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald hover:bg-emerald-hover text-ivory font-semibold px-5 py-3.5 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>පන්තියට සම්බන්ධ වන්න</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
