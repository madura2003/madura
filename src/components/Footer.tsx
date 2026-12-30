import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLASS_LOCATIONS,
  CONTACT,
  NAV_LINKS,
  TEACHER_INFO,
} from '@/data/site-data';
import {
  CompassMark,
  FacebookIcon,
  TikTokIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from './BrandIcons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-dark text-ivory/85 border-t border-ivory/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Teacher Brand Info */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-forest border border-gold/30 flex items-center justify-center text-ivory">
                <CompassMark className="w-7 h-7" />
              </div>
              <div>
                <p className="text-lg font-extrabold text-ivory leading-tight">
                  {TEACHER_INFO.nameSi}
                </p>
                <p className="font-en text-xs font-semibold tracking-[0.12em] uppercase text-gold">
                  {TEACHER_INFO.nameEn}
                </p>
              </div>
            </a>

            <p className="mt-4 text-sm font-semibold text-gold/95">
              {TEACHER_INFO.slogan}
            </p>
            <p className="mt-2 font-en text-xs sm:text-[0.82rem] text-ivory/70 leading-relaxed">
              {TEACHER_INFO.qualification}
              <br />
              {TEACHER_INFO.university}
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-ivory/8 hover:bg-[#25D366] text-ivory flex items-center justify-center transition-colors border border-ivory/10"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={CONTACT.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-xl bg-ivory/8 hover:bg-[#FF0000] text-ivory flex items-center justify-center transition-colors border border-ivory/10"
              >
                <YouTubeIcon className="w-5 h-5" />
              </a>
              <a
                href={CONTACT.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-10 h-10 rounded-xl bg-ivory/8 hover:bg-ivory hover:text-forest-dark text-ivory flex items-center justify-center transition-colors border border-ivory/10"
              >
                <TikTokIcon className="w-5 h-5" />
              </a>
              <a
                href={CONTACT.facebookPromoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-ivory/8 hover:bg-[#1877F2] text-ivory flex items-center justify-center transition-colors border border-ivory/10"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-gold uppercase tracking-wider mb-4">
              පිටු සබැඳි
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ivory/75 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Class Locations */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-gold uppercase tracking-wider mb-4">
              පන්ති ස්ථාන
            </h3>
            <ul className="space-y-3">
              {CLASS_LOCATIONS.map((loc) => (
                <li
                  key={loc.id}
                  className="flex items-start gap-2 text-sm text-ivory/75"
                >
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{loc.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-gold uppercase tracking-wider mb-4">
              සම්බන්ධ වන්න
            </h3>
            <div className="space-y-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-ivory hover:text-gold transition-colors font-en font-semibold"
              >
                <span className="w-9 h-9 rounded-lg bg-[#25D366]/15 text-[#46e380] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                <span>WhatsApp: {CONTACT.phoneDisplay}</span>
              </a>

              <a
                href={CONTACT.phoneHref}
                className="flex items-center gap-3 text-sm text-ivory/80 hover:text-gold transition-colors font-en"
              >
                <span className="w-9 h-9 rounded-lg bg-ivory/8 text-gold flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <span>{CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/55">
          <p>
            © {year} {TEACHER_INFO.nameSi} ({TEACHER_INFO.nameEn}). සියලුම හිමිකම් ඇවිරිණි.
          </p>
          <p>{TEACHER_INFO.subject}</p>
        </div>
      </div>
    </footer>
  );
}
