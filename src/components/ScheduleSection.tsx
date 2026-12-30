'use client';

import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLASS_SCHEDULE,
  SCHEDULE_ANNOUNCEMENT,
} from '@/data/site-data';
import { WhatsAppIcon } from './BrandIcons';
import Reveal from './Reveal';

type BatchFilter = 'all' | '2027' | '2028' | '2029';

const FILTERS: { id: BatchFilter; label: string }[] = [
  { id: 'all', label: 'සියලුම පන්ති' },
  { id: '2027', label: '2027 A/L' },
  { id: '2028', label: '2028 A/L' },
  { id: '2029', label: '2029 A/L' },
];

export default function ScheduleSection() {
  const [filter, setFilter] = useState<BatchFilter>('all');

  const filteredClasses =
    filter === 'all'
      ? CLASS_SCHEDULE
      : CLASS_SCHEDULE.filter((item) => item.batch === filter);

  return (
    <section
      id="schedule"
      className="relative py-16 sm:py-24 bg-ivory-warm border-y border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[2px] w-8 bg-emerald" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-emerald font-en">
                  Class Schedule
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-forest leading-tight">
                පන්ති කාලසටහන
              </h2>
              <p className="mt-2.5 text-base text-muted max-w-xl leading-relaxed">
                ඔබේ පන්තිය තෝරා WhatsApp හරහා සෘජුවම ලියාපදිංචි වන්න.
              </p>
            </div>

            {/* Batch filter pills */}
            <div
              role="tablist"
              aria-label="පන්ති කණ්ඩායම් පෙරහන"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-3xl sm:rounded-full bg-white border border-forest/10 shadow-sm self-start md:self-auto"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`px-4 sm:px-5 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-forest text-ivory shadow-sm'
                        : 'text-charcoal/75 hover:text-forest'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* 2027 Second Batch Announcement Card */}
        {(filter === 'all' || filter === '2027') && (
          <Reveal className="mb-8">
            <div className="rounded-3xl bg-forest text-ivory topo-pattern-dark border border-gold/30 p-6 sm:p-7 shadow-elevated flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold text-forest-dark text-xs font-extrabold px-3.5 py-1 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{SCHEDULE_ANNOUNCEMENT.badge}</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-ivory leading-snug">
                  {SCHEDULE_ANNOUNCEMENT.title}
                </h3>
                <p className="font-en text-sm font-semibold text-gold/95">
                  {SCHEDULE_ANNOUNCEMENT.subtitle}
                </p>
                <div className="inline-flex items-center gap-2 rounded-2xl bg-forest-dark/60 border border-gold/25 px-4 py-2 text-sm font-semibold text-ivory/95">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span>{SCHEDULE_ANNOUNCEMENT.topics}</span>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(SCHEDULE_ANNOUNCEMENT.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gold hover:bg-[#e1c37e] text-forest-dark font-bold text-sm sm:text-[0.95rem] px-6 py-3.5 shrink-0 transition-colors shadow-sm whitespace-nowrap"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>2027 දෙවන කණ්ඩායමට එක්වන්න</span>
              </a>
            </div>
          </Reveal>
        )}

        {/* Responsive Schedule Cards */}
        <div
          className={`grid gap-6 ${
            filteredClasses.length >= 3
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {filteredClasses.map((cls, index) => {
            const badgeStyle =
              cls.type === 'Theory'
                ? 'bg-emerald-soft text-emerald border-emerald/25'
                : 'bg-gold-soft text-[#7d6020] border-gold/45';

            const ctaLabel = cls.id.startsWith('2027-theory') && cls.subtitle
              ? `${cls.subtitle} – ලියාපදිංචිය`
              : `${cls.name} සඳහා ලියාපදිංචිය`;

            return (
              <Reveal key={cls.id} delayMs={index * 60}>
                <article className="h-full rounded-3xl bg-white border border-forest/10 hover:border-emerald/40 shadow-card hover:shadow-elevated transition-all p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 font-en text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-2">
                          <Layers className="w-3.5 h-3.5 text-emerald" />
                          {cls.batch} A/L Batch
                        </span>
                        <h3 className="font-en text-2xl sm:text-[1.5rem] font-extrabold text-forest leading-tight">
                          {cls.name}
                        </h3>
                        {cls.subtitle && (
                          <p className="text-sm font-bold text-emerald mt-1 leading-snug">
                            {cls.subtitle}
                          </p>
                        )}
                      </div>

                      <span
                        className={`font-en text-xs font-bold px-3 py-1 rounded-full border shrink-0 whitespace-nowrap ${badgeStyle}`}
                      >
                        {cls.type}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="flex items-center gap-3 rounded-2xl bg-ivory border border-forest/8 px-3.5 py-3">
                        <div className="w-9 h-9 rounded-xl bg-forest/8 text-forest flex items-center justify-center shrink-0">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-muted">දිනය</p>
                          <p className="text-sm font-bold text-charcoal leading-snug">
                            {cls.day}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 rounded-2xl bg-ivory border border-forest/8 px-3.5 py-3">
                        <div className="w-9 h-9 rounded-xl bg-emerald-soft text-emerald flex items-center justify-center shrink-0">
                          <Clock className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-muted">වේලාව</p>
                          <p className="text-sm font-bold text-charcoal leading-snug">
                            {cls.period} {cls.time}
                          </p>
                        </div>
                      </div>
                    </div>

                    {cls.note && (
                      <div className="rounded-xl bg-gold-soft/75 border border-gold/35 px-3.5 py-2.5 text-xs sm:text-[0.82rem] font-semibold text-[#7d6020] flex items-start gap-2 mt-4">
                        <Info className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{cls.note}</span>
                      </div>
                    )}
                  </div>

                  <a
                    href={buildWhatsAppUrl(cls.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-forest hover:bg-emerald text-ivory font-semibold text-sm px-5 py-3.5 transition-colors shadow-sm"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-gold shrink-0" />
                    <span>{ctaLabel}</span>
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Clean summary note */}
        <p className="mt-8 text-center text-sm text-muted">
          එක් එක් පන්තිය පැවැත්වෙන ආයතනය සහ වැඩි විස්තර WhatsApp හරහා තහවුරු කරගත හැකිය.
        </p>
      </div>
    </section>
  );
}
