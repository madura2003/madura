import React from 'react';
import { ArrowUpRight, Globe, MapPin } from 'lucide-react';
import { buildWhatsAppUrl, CLASS_LOCATIONS } from '@/data/site-data';
import { WhatsAppIcon } from './BrandIcons';
import Reveal from './Reveal';

export default function LocationsSection() {
  return (
    <section
      id="locations"
      className="relative py-16 sm:py-24 bg-ivory topo-pattern-light"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[2px] w-7 bg-emerald" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-emerald font-en">
              Class Locations
            </span>
            <span className="h-[2px] w-7 bg-emerald" aria-hidden="true" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-forest leading-tight">
            පන්ති පැවැත්වෙන ස්ථාන
          </h2>
          <p className="mt-2.5 text-base text-muted leading-relaxed">
            භෞතික ආයතන හරහා මෙන්ම දිවයින පුරා Online මාධ්‍යයෙන්ද පන්ති සමඟ සම්බන්ධ විය හැකිය.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLASS_LOCATIONS.map((loc, index) => {
            const isOnline = loc.mode === 'online';
            const inquiryMessage = `ආයුබෝවන් සර්, ${loc.name} හරහා පැවැත්වෙන භූගෝල විද්‍යා පන්තිය පිළිබඳ වැඩි විස්තර දැනගැනීමට කැමතියි.`;

            return (
              <Reveal key={loc.id} delayMs={index * 70}>
                <div
                  className={`h-full relative overflow-hidden rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all border ${
                    isOnline
                      ? 'bg-forest text-ivory border-forest shadow-elevated topo-pattern-dark'
                      : 'bg-white text-charcoal border-forest/10 hover:border-emerald/40 shadow-card hover:shadow-elevated'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                          isOnline
                            ? 'bg-gold/15 border border-gold/35 text-gold'
                            : 'bg-emerald-soft text-emerald border border-emerald/15'
                        }`}
                      >
                        {isOnline ? (
                          <Globe className="w-6 h-6" />
                        ) : (
                          <MapPin className="w-6 h-6" />
                        )}
                      </div>

                      <span
                        className={`text-xs font-semibold rounded-full px-3 py-1 border ${
                          isOnline
                            ? 'bg-forest-dark/50 border-gold/30 text-gold'
                            : 'bg-ivory border-forest/10 text-forest'
                        }`}
                      >
                        {loc.modeLabel}
                      </span>
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl font-extrabold leading-snug ${
                        isOnline ? 'text-ivory' : 'text-forest'
                      }`}
                    >
                      {loc.name}
                    </h3>

                    <p
                      className={`mt-3 text-sm sm:text-[0.95rem] leading-relaxed ${
                        isOnline ? 'text-ivory/80' : 'text-muted'
                      }`}
                    >
                      {loc.description}
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppUrl(inquiryMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-7 inline-flex items-center justify-between gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isOnline
                        ? 'bg-gold hover:bg-[#e1c37e] text-forest-dark'
                        : 'bg-ivory hover:bg-emerald-soft text-forest hover:text-emerald border border-forest/10'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <WhatsAppIcon className="w-4 h-4" />
                      විස්තර දැනගන්න
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
