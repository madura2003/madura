'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { Expand, Sparkles } from 'lucide-react';
import { STUDENT_WORKS } from '@/data/site-data';
import ImageLightbox from './ImageLightbox';
import Reveal from './Reveal';

type WorkFilter = 'all' | 'notes' | 'study-space';

export default function StudentWorkSection() {
  const [filter, setFilter] = useState<WorkFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const notesCount = useMemo(
    () => STUDENT_WORKS.filter((w) => w.category === 'notes').length,
    []
  );
  const studyCount = useMemo(
    () => STUDENT_WORKS.filter((w) => w.category === 'study-space').length,
    []
  );

  const filteredWorks = useMemo(() => {
    if (filter === 'all') return STUDENT_WORKS;
    return STUDENT_WORKS.filter((w) => w.category === filter);
  }, [filter]);

  const tabs: { id: WorkFilter; label: string; count: number }[] = [
    { id: 'all', label: 'සියල්ල', count: STUDENT_WORKS.length },
    { id: 'notes', label: 'Mind Maps හා කෙටි සටහන්', count: notesCount },
    { id: 'study-space', label: 'පාඩම් පරිසරය හා ඉලක්ක', count: studyCount },
  ];

  return (
    <section
      id="student-work"
      className="relative py-16 sm:py-24 bg-ivory-warm border-t border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-soft border border-emerald/20 px-4 py-1.5 text-emerald text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>අපේ ළමයින්ගේ වැඩ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-forest leading-tight">
            අපේ ළමයින්ගේ දක්ෂතා
          </h2>
          <p className="mt-3 text-base sm:text-[1.0625rem] text-muted leading-relaxed">
            ඉගෙනගත් දේ තමන්ගේම නිර්මාණ තුළින් ඉදිරිපත් කරන අපේ සිසුන්ගේ උත්සාහය සහ කැපවීම.
          </p>
        </Reveal>

        {/* Category filter tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-sm font-semibold transition-all border ${
                  active
                    ? 'bg-forest text-ivory border-forest shadow-sm'
                    : 'bg-white text-charcoal/80 border-forest/12 hover:border-emerald/40 hover:text-forest'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-en text-[11px] font-bold rounded-full px-2 py-0.5 ${
                    active
                      ? 'bg-gold/20 text-gold'
                      : 'bg-ivory-warm text-muted'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Uncropped Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filteredWorks.map((work, index) => (
            <button
              key={work.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group block w-full break-inside-avoid text-left rounded-2xl overflow-hidden bg-white border border-forest/10 shadow-card hover:shadow-elevated hover:border-emerald/40 transition-all focus:outline-none focus:ring-2 focus:ring-emerald"
            >
              <div className="relative overflow-hidden bg-ivory">
                <Image
                  src={work.src}
                  alt={work.title}
                  width={work.width}
                  height={work.height}
                  loading="lazy"
                  sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
                  className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-forest-dark/0 group-hover:bg-forest-dark/25 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-ivory/95 text-forest text-xs font-bold px-3.5 py-2 shadow-lg">
                    <Expand className="w-3.5 h-3.5" />
                    විශාල කර බලන්න
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-[0.95rem] font-bold text-forest leading-snug group-hover:text-emerald transition-colors">
                  {work.title}
                </h3>
                <p className="mt-1 text-xs sm:text-[0.82rem] text-muted leading-relaxed">
                  {work.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ImageLightbox
        images={filteredWorks}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
