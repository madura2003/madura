import React from 'react';
import Image from 'next/image';
import { PhoneCall } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT, TEACHER_INFO, withBasePath } from '@/data/site-data';
import { WhatsAppIcon } from './BrandIcons';
import Reveal from './Reveal';

export default function FinalCtaSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-forest text-ivory py-16 sm:py-24"
    >
      <div
        className="absolute inset-0 topo-pattern-dark pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-emerald/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.25rem] border border-gold/25 bg-forest-dark/45 backdrop-blur-sm overflow-hidden shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Text & CTA */}
            <Reveal className="lg:col-span-7 p-8 sm:p-12 lg:p-14">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-gold text-xs font-bold mb-6">
                <span className="font-en tracking-[0.14em] uppercase">
                  {TEACHER_INFO.subjectShort}
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.28] text-ivory">
                ඔබේ හීනයට අදම පළමු පියවර තබන්න.
              </h2>

              <p className="mt-4 text-base sm:text-lg text-ivory/80 leading-relaxed max-w-xl">
                {TEACHER_INFO.slogan} — {TEACHER_INFO.nameSi} සමඟ අ.පො.ස. උසස් පෙළ භූගෝල විද්‍යාව සරලව, පැහැදිලිව සහ විශ්වාසයෙන් ඉගෙන ගන්න.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold hover:bg-[#e1c37e] text-forest-dark font-bold text-base px-8 py-4 shadow-elevated transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>අදම පන්තියට සම්බන්ධ වන්න</span>
                </a>

                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ivory/30 hover:border-gold hover:bg-ivory/10 text-ivory font-semibold text-base px-6 py-4 transition-colors font-en"
                >
                  <PhoneCall className="w-4 h-4 text-gold" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>

            {/* Original Teacher Portrait */}
            <Reveal
              delayMs={100}
              className="lg:col-span-5 relative h-full flex items-end justify-center p-6 lg:p-8"
            >
              <div className="relative w-full max-w-xs sm:max-w-sm rounded-3xl overflow-hidden border border-gold/30 shadow-2xl bg-[#EAECEB]">
                <Image
                  src={withBasePath('/images/teacher/madura-portrait.jpg')}
                  alt={`${TEACHER_INFO.nameSi} – ${TEACHER_INFO.slogan}`}
                  width={1086}
                  height={1448}
                  loading="lazy"
                  sizes="(max-width: 1024px) 80vw, 34vw"
                  className="w-full h-auto object-cover object-top"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
