import React from 'react';
import Image from 'next/image';
import { Award, CalendarDays, GraduationCap, PlayCircle } from 'lucide-react';
import { buildWhatsAppUrl, TEACHER_INFO, withBasePath } from '@/data/site-data';
import { WhatsAppIcon } from './BrandIcons';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-forest text-ivory"
    >
      {/* Subtle topographic contours + coordinate lines */}
      <div
        className="absolute inset-0 topo-pattern-dark pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 geo-grid pointer-events-none opacity-60"
        aria-hidden="true"
      />
      {/* Gentle atmospheric glow behind portrait */}
      <div
        className="absolute -top-28 -right-24 w-[28rem] h-[28rem] rounded-full bg-emerald/25 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-forest-dark/40 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/35 bg-forest-dark/50 px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
              <span className="font-en text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-gold">
                {TEACHER_INFO.subjectShort}
              </span>
            </div>

            {/* Main Brand Slogan */}
            <h1 className="text-[2.15rem] sm:text-[2.95rem] lg:text-[3.55rem] font-extrabold leading-[1.22] tracking-tight text-ivory">
              {TEACHER_INFO.slogan}
            </h1>

            {/* Teacher Name & Accent Line */}
            <div className="mt-5 flex items-center gap-4">
              <span className="h-[2px] w-10 bg-gold shrink-0" aria-hidden="true" />
              <p className="text-2xl sm:text-3xl font-bold text-gold leading-snug">
                {TEACHER_INFO.nameSi}
              </p>
            </div>

            {/* Subject */}
            <p className="mt-4 text-base sm:text-lg lg:text-xl font-medium text-ivory/90 leading-relaxed max-w-2xl">
              {TEACHER_INFO.subject}
            </p>

            {/* Qualification Block */}
            <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-ivory/15 bg-forest-dark/45 backdrop-blur-sm px-5 py-4 max-w-xl">
              <div className="mt-0.5 w-9 h-9 rounded-xl bg-gold/15 border border-gold/30 text-gold flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="font-en">
                <p className="text-sm sm:text-[0.95rem] font-semibold text-ivory leading-snug">
                  {TEACHER_INFO.qualification}
                </p>
                <p className="text-xs sm:text-sm text-gold/90 font-medium mt-0.5">
                  {TEACHER_INFO.university}
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold hover:bg-[#e1c37e] text-forest-dark font-bold text-[0.95rem] px-7 py-4 shadow-elevated transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>පන්තියට සම්බන්ධ වන්න</span>
              </a>

              <a
                href="#schedule"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ivory/35 hover:border-gold hover:bg-ivory/10 text-ivory font-semibold text-[0.95rem] px-7 py-4 transition-colors"
              >
                <CalendarDays className="w-4 h-4 text-gold" />
                <span>පන්ති කාලසටහන බලන්න</span>
              </a>
            </div>

            <a
              href="#videos"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-[#e8cc8c] transition-colors group"
            >
              <PlayCircle className="w-4 h-4 shrink-0" />
              <span className="underline decoration-gold/40 underline-offset-4 group-hover:decoration-gold">
                පළවෙනි Recording එක නොමිලේ නරඹන්න →
              </span>
            </a>
          </div>

          {/* Right Editorial Portrait Column */}
          <div className="lg:col-span-5 relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative">
              {/* Architectural soft-gold back frame */}
              <div
                className="hidden sm:block absolute -inset-3 translate-x-3 translate-y-3 rounded-[2rem] border border-gold/35 pointer-events-none"
                aria-hidden="true"
              />

              {/* Portrait Container */}
              <div className="relative rounded-[1.75rem] overflow-hidden border border-ivory/20 shadow-elevated bg-[#E9ECEA]">
                <Image
                  src={withBasePath('/images/teacher/madura-hero.jpg')}
                  alt={`${TEACHER_INFO.nameSi} – ${TEACHER_INFO.subject}`}
                  width={1330}
                  height={1182}
                  priority
                  sizes="(max-width: 1024px) 92vw, 42vw"
                  className="w-full h-auto object-cover object-top"
                />
                {/* Subtle bottom dark scrim for badge readability */}
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest-dark/70 via-forest-dark/20 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Academic merit callout */}
              <div className="relative sm:absolute sm:bottom-5 sm:left-5 sm:right-5 mt-4 sm:mt-0 rounded-2xl bg-ivory text-charcoal border border-gold/40 shadow-elevated px-4 py-3.5 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-forest text-gold flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold font-en uppercase tracking-[0.12em] text-emerald">
                    Academic Achievement
                  </p>
                  <p className="text-sm font-bold text-forest leading-snug">
                    {TEACHER_INFO.achievementShort}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
