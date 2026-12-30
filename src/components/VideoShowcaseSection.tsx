'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Flame, Play, Sparkles } from 'lucide-react';
import {
  buildWhatsAppUrl,
  FIRST_RECORDING,
  PROMO_VIDEO,
  TEACHER_INFO,
} from '@/data/site-data';
import { FacebookIcon, WhatsAppIcon, YouTubeIcon } from './BrandIcons';
import Reveal from './Reveal';

export default function VideoShowcaseSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${FIRST_RECORDING.youtubeId}/maxresdefault.jpg`
  );

  return (
    <section
      id="videos"
      className="relative overflow-hidden py-16 sm:py-24 bg-forest text-ivory topo-pattern-dark border-y border-gold/20"
    >
      <div
        className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-emerald/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-gold/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[2px] w-7 bg-gold" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-gold font-en">
              First Class &amp; Promo
            </span>
            <span className="h-[2px] w-7 bg-gold" aria-hidden="true" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ivory leading-tight">
            පළවෙනි Recording එක නොමිලේ නරඹන්න
          </h2>
          <p className="mt-2.5 text-base text-ivory/80 leading-relaxed">
            පන්තියේ ඉගැන්වීම් රටාව ඔබම අත්විඳ බලා විශ්වාසයෙන් පන්තියට සම්බන්ධ වන්න.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left: First Class Recording (YouTube Click-to-Play Facade) */}
          <Reveal className="lg:col-span-8">
            <article className="h-full rounded-3xl bg-forest-dark/60 border border-gold/25 overflow-hidden shadow-elevated flex flex-col">
              {/* 16:9 YouTube Player */}
              <div className="relative aspect-video w-full bg-[#091e18] overflow-hidden">
                {isPlaying ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${FIRST_RECORDING.youtubeId}?autoplay=1&rel=0`}
                    title={FIRST_RECORDING.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label={`${FIRST_RECORDING.title} වීඩියෝව ධාවනය කරන්න`}
                    className="group relative w-full h-full block text-left focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumbSrc}
                      alt={FIRST_RECORDING.title}
                      onError={() =>
                        setThumbSrc(
                          `https://i.ytimg.com/vi/${FIRST_RECORDING.youtubeId}/hqdefault.jpg`
                        )
                      }
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-dark/80 via-forest-dark/25 to-forest-dark/40 group-hover:via-forest-dark/35 transition-colors"
                      aria-hidden="true"
                    />

                    {/* Top-left free recording badge */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-forest-dark/85 backdrop-blur-sm border border-gold/40 px-3.5 py-1.5 text-xs font-bold text-gold shadow-md">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>{FIRST_RECORDING.badge}</span>
                    </div>

                    {/* Centered play button */}
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gold text-forest-dark shadow-elevated flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                      </span>
                    </span>
                  </button>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-gold/90 font-en uppercase tracking-[0.12em] mb-2">
                    <YouTubeIcon className="w-4 h-4 text-[#FF4444]" />
                    <span>DAY 01 • YouTube Recording</span>
                  </div>
                  <h3 className="text-2xl sm:text-[1.75rem] font-extrabold text-ivory leading-snug">
                    {FIRST_RECORDING.title}
                  </h3>

                  {/* Highlighted teacher quote */}
                  <div className="mt-5 rounded-2xl bg-forest/70 border border-gold/30 p-5">
                    <p className="text-base sm:text-[1.05rem] font-semibold text-ivory leading-relaxed">
                      “{FIRST_RECORDING.teacherNote}”
                    </p>
                    <p className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-gold">
                      <Flame className="w-4 h-4 shrink-0" />
                      <span className="italic">{TEACHER_INFO.slogan}</span>
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <a
                    href={buildWhatsAppUrl(FIRST_RECORDING.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gold hover:bg-[#e1c37e] text-forest-dark font-bold text-[0.95rem] px-6 py-3.5 shadow-sm transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>පන්තියට සම්බන්ධ වන්න</span>
                  </a>

                  <a
                    href={FIRST_RECORDING.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-ivory/30 hover:border-gold hover:bg-ivory/10 text-ivory font-semibold text-[0.95rem] px-5 py-3.5 transition-colors"
                  >
                    <YouTubeIcon className="w-5 h-5 text-[#FF4444]" />
                    <span>YouTube හි නරඹන්න</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Right: Facebook Promotion Reel Card */}
          <Reveal delayMs={90} className="lg:col-span-4">
            <article className="h-full rounded-3xl bg-white text-charcoal border border-gold/30 overflow-hidden shadow-elevated flex flex-col justify-between">
              <a
                href={PROMO_VIDEO.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[16/11] lg:aspect-auto lg:h-72 overflow-hidden bg-forest-dark focus:outline-none focus:ring-2 focus:ring-emerald"
                aria-label={`${PROMO_VIDEO.title} - Facebook හි නරඹන්න`}
              >
                <Image
                  src={PROMO_VIDEO.posterSrc}
                  alt={PROMO_VIDEO.title}
                  width={1086}
                  height={1448}
                  sizes="(max-width: 1024px) 92vw, 33vw"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-forest-dark/35 to-forest-dark/45"
                  aria-hidden="true"
                />

                {/* Top badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] text-white text-[11px] font-bold px-3 py-1 shadow-md font-en">
                    <FacebookIcon className="w-3.5 h-3.5" />
                    <span>{PROMO_VIDEO.platform}</span>
                  </span>
                  <span className="inline-flex items-center rounded-full bg-gold text-forest-dark text-[11px] font-extrabold px-3 py-1 shadow-md font-en uppercase tracking-wider">
                    Promo Video
                  </span>
                </div>

                {/* Centered Play button */}
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-ivory/95 text-forest shadow-elevated flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </span>
                </span>
              </a>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="text-xl font-extrabold text-forest leading-snug">
                    {PROMO_VIDEO.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[0.95rem] text-muted leading-relaxed">
                    {PROMO_VIDEO.description}
                  </p>
                </div>

                <a
                  href={PROMO_VIDEO.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1877F2] hover:bg-[#1465D1] text-white font-bold text-sm sm:text-[0.95rem] px-5 py-3.5 transition-colors shadow-sm"
                >
                  <FacebookIcon className="w-5 h-5 shrink-0" />
                  <span>Facebook හි ප්‍රවර්ධන වීඩියෝව නරඹන්න</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
