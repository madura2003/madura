'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Expand, MessageCircleHeart, Quote, ShieldCheck } from 'lucide-react';
import { FEATURED_REVIEW_QUOTE, STUDENT_REVIEWS } from '@/data/site-data';
import ImageLightbox from './ImageLightbox';
import Reveal from './Reveal';

export default function ReviewsSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="reviews"
      className="relative py-16 sm:py-24 bg-ivory topo-pattern-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-gold-soft border border-gold/40 px-4 py-1.5 text-[#7d6020] text-xs font-bold mb-4">
            <MessageCircleHeart className="w-3.5 h-3.5" />
            <span>සැබෑ සිසු ප්‍රතිචාර</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-forest leading-tight">
            අපේ ළමයින් කියන කතා
          </h2>
          <p className="mt-2.5 text-base text-muted leading-relaxed">
            පන්තියේ ඉගැන්වීමේ ක්‍රමය සහ පාඩම් අවබෝධය පිළිබඳව අපේ සිසුන් එවූ සැබෑ අදහස්.
          </p>
        </Reveal>

        {/* Featured Quote Card */}
        <Reveal className="mb-12">
          <div className="relative overflow-hidden rounded-[2rem] bg-forest text-ivory p-7 sm:p-10 lg:p-12 shadow-elevated topo-pattern-dark border border-gold/25">
            <div className="relative max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gold/15 border border-gold/35 text-gold mb-6">
                <Quote className="w-6 h-6" />
              </div>

              <blockquote className="text-lg sm:text-xl lg:text-[1.45rem] font-medium leading-[1.9] text-ivory/95">
                “{FEATURED_REVIEW_QUOTE}”
              </blockquote>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest-dark/60 border border-ivory/15 px-4 py-1.5 text-xs sm:text-sm text-gold font-medium">
                <span>පන්තියේ සිසුවෙකුගේ සැබෑ WhatsApp ප්‍රතිචාරය</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Review Screenshots Masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {STUDENT_REVIEWS.map((review, index) => (
            <button
              key={review.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group block w-full break-inside-avoid text-left rounded-2xl overflow-hidden bg-[#111b21] border border-forest/15 shadow-card hover:shadow-elevated hover:border-emerald transition-all focus:outline-none focus:ring-2 focus:ring-emerald"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={review.src}
                  alt={review.caption}
                  width={review.width}
                  height={review.height}
                  loading="lazy"
                  sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 31vw"
                  className="w-full h-auto block"
                />
                <div className="absolute inset-0 bg-forest-dark/0 group-hover:bg-forest-dark/25 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-ivory/95 text-forest text-xs font-bold px-3.5 py-2 shadow-lg">
                    <Expand className="w-3.5 h-3.5" />
                    සම්පූර්ණයෙන් බලන්න
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Privacy note */}
        <p className="mt-8 flex items-center justify-center gap-2 text-xs sm:text-sm text-muted text-center">
          <ShieldCheck className="w-4 h-4 text-emerald shrink-0" />
          <span>
            සිසුන්ගේ පෞද්ගලිකත්වය ආරක්ෂා කිරීම සඳහා ප්‍රතිචාර තිරපිටපත්වල පුද්ගලික නම් ආවරණය කර ඇත.
          </span>
        </p>
      </div>

      <ImageLightbox
        images={STUDENT_REVIEWS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
