'use client';

import React, { useState } from 'react';
import { Calendar, Clock, Layers } from 'lucide-react';
import { buildWhatsAppUrl, CLASS_SCHEDULE } from '@/data/site-data';
import { WhatsAppIcon } from './BrandIcons';
import Reveal from './Reveal';

type BatchFilter = 'all' | '2027' | '2028';

const FILTERS: { id: BatchFilter; label: string }[] = [
  { id: 'all', label: 'සියලුම පන්ති' },
  { id: '2027', label: '2027 A/L' },
  { id: '2028', label: '2028 A/L' },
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
              className="inline-flex items-center p-1.5 rounded-full bg-white border border-forest/10 shadow-sm self-start md:self-auto"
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

        {/* Responsive Schedule Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredClasses.map((cls, index) => {
            const badgeStyle =
              cls.type === 'Theory'
                ? 'bg-emerald-soft text-emerald border-emerald/25'
                : cls.type === 'Revision'
                  ? 'bg-gold-soft text-[#7d6020] border-gold/45'
                  : 'bg-forest/10 text-forest border-forest/20';

            return (
              <Reveal key={cls.id} delayMs={index * 60}>
                <article className="h-full rounded-3xl bg-white border border-forest/10 hover:border-emerald/40 shadow-card hover:shadow-elevated transition-all p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-en text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-2">
                          <Layers className="w-3.5 h-3.5 text-emerald" />
                          {cls.batch} A/L Batch
                        </span>
                        <h3 className="font-en text-2xl sm:text-[1.65rem] font-extrabold text-forest leading-tight">
                          {cls.name}
                        </h3>
                      </div>

                      <span
                        className={`font-en text-xs font-bold px-3 py-1 rounded-full border shrink-0 ${badgeStyle}`}
                      >
                        {cls.type}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="flex items-center gap-3 rounded-2xl bg-ivory border border-forest/8 px-4 py-3.5">
                        <div className="w-9 h-9 rounded-xl bg-forest/8 text-forest flex items-center justify-center shrink-0">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[11px] font-medium text-muted">දිනය</p>
                          <p className="text-base font-bold text-charcoal leading-tight">
                            {cls.day}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 rounded-2xl bg-ivory border border-forest/8 px-4 py-3.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-soft text-emerald flex items-center justify-center shrink-0">
                          <Clock className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[11px] font-medium text-muted">වේලාව</p>
                          <p className="text-base font-bold text-charcoal leading-tight">
                            {cls.period} {cls.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(cls.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-forest hover:bg-emerald text-ivory font-semibold text-[0.95rem] px-5 py-3.5 transition-colors shadow-sm"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-gold" />
                    <span>{cls.name} සඳහා WhatsApp ලියාපදිංචිය</span>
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
