'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Award, BookOpenCheck, Expand, GraduationCap, Lightbulb } from 'lucide-react';
import { TEACHER_INFO, TUTE_MATERIALS, withBasePath } from '@/data/site-data';
import ImageLightbox from './ImageLightbox';
import Reveal from './Reveal';

const CREDENTIALS = [
  {
    icon: GraduationCap,
    title: 'පේරාදෙණිය GIS ගෞරව උපාධිය',
    description:
      'BSc (Hons) in Geographical Information Science (GIS) – University of Peradeniya.',
  },
  {
    icon: Award,
    title: 'මාතර දිස්ත්‍රික්කයේ 12 වන ස්ථානය',
    description: TEACHER_INFO.achievementFull,
  },
  {
    icon: Lightbulb,
    title: 'මතකයේ රැඳෙන ඉගැන්වීම',
    description:
      'භූගෝල විද්‍යාව සරලව, පැහැදිලිව සහ කටපාඩම් වෙන අයුරින් අවබෝධ කරවන ඉගැන්වීම් ක්‍රමවේදය.',
  },
];

export default function AboutSection() {
  const [selectedTute, setSelectedTute] = useState<number | null>(null);

  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 bg-ivory topo-pattern-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Teacher Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait */}
          <Reveal className="lg:col-span-5">
            <div className="relative max-w-md mx-auto lg:max-w-none">
              <div
                className="absolute -inset-2.5 -translate-x-2.5 translate-y-2.5 rounded-[2rem] border border-forest/15 bg-ivory-warm/70 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative rounded-[1.75rem] overflow-hidden border border-forest/10 shadow-elevated bg-white">
                <Image
                  src={withBasePath('/images/teacher/madura-about.jpg')}
                  alt={`${TEACHER_INFO.nameSi} – ${TEACHER_INFO.university}`}
                  width={1086}
                  height={1448}
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="w-full h-auto object-cover object-top"
                />
              </div>
              <div className="absolute top-4 right-4 rounded-full bg-forest/90 backdrop-blur-sm text-ivory border border-gold/30 px-3.5 py-1.5 shadow-md">
                <span className="font-en text-[11px] font-semibold tracking-wider text-gold">
                  University of Peradeniya
                </span>
              </div>
            </div>
          </Reveal>

          {/* Bio & Qualifications */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-emerald" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-emerald font-en">
                About the Teacher
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-forest leading-tight">
              ගුරුවරයා පිළිබඳ
            </h2>

            <p className="mt-2 font-en text-sm sm:text-base font-semibold text-gold-dark tracking-wide">
              {TEACHER_INFO.nameEn} • {TEACHER_INFO.qualification}
            </p>

            <div className="mt-6 space-y-4 text-base sm:text-[1.0625rem] text-charcoal/85 leading-[1.85]">
              <p>{TEACHER_INFO.bioParagraph1}</p>
              <p className="font-medium text-forest">{TEACHER_INFO.bioParagraph2}</p>
            </div>

            {/* Credential Pillars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CREDENTIALS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white border border-forest/10 p-5 shadow-card hover:border-emerald/35 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-soft text-emerald flex items-center justify-center mb-3.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-[0.95rem] font-bold text-forest leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[0.82rem] text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Official Tutes Showcase */}
        <Reveal className="mt-20 sm:mt-24 pt-14 border-t border-forest/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-emerald font-semibold text-xs sm:text-sm mb-2">
                <BookOpenCheck className="w-4 h-4" />
                <span>විධිමත් අධ්‍යයන නිබන්ධන මාලාව</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-forest">
                අපේ නිබන්ධන
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-muted max-w-2xl">
                පාඩම් ඒකකයට අනුව සැලසුම් කළ, පැහැදිලි රූප සටහන් සහ විභාග ඉලක්ක කරගත් නිල මුද්‍රිත නිබන්ධන.
              </p>
            </div>
            <span className="font-en text-xs font-semibold text-forest/70 bg-ivory-warm border border-forest/10 rounded-full px-3.5 py-1.5 self-start sm:self-auto">
              {TUTE_MATERIALS.length} Official Tutes
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {TUTE_MATERIALS.map((tute, index) => (
              <button
                key={tute.id}
                type="button"
                onClick={() => setSelectedTute(index)}
                className="group text-left rounded-2xl overflow-hidden bg-white border border-forest/10 shadow-card hover:shadow-elevated hover:border-gold/60 transition-all focus:outline-none focus:ring-2 focus:ring-emerald flex flex-col"
              >
                <div className="relative overflow-hidden bg-[#2b2d2c] aspect-[1600/1142]">
                  <Image
                    src={tute.src}
                    alt={tute.title}
                    width={tute.width}
                    height={tute.height}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 20vw"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-forest-dark/0 group-hover:bg-forest-dark/25 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center justify-center w-9 h-9 rounded-full bg-ivory/90 text-forest shadow-md">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <p className="text-[0.875rem] font-bold text-forest leading-snug group-hover:text-emerald transition-colors">
                    {tute.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <ImageLightbox
        images={TUTE_MATERIALS}
        currentIndex={selectedTute}
        onClose={() => setSelectedTute(null)}
        onNavigate={setSelectedTute}
      />
    </section>
  );
}
