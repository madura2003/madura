import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT, TEACHER_INFO } from '@/data/site-data';
import { FacebookIcon, TikTokIcon, YouTubeIcon } from './BrandIcons';
import Reveal from './Reveal';

export default function SocialMediaSection() {
  return (
    <section className="relative py-16 sm:py-20 bg-ivory-warm border-t border-forest/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[2px] w-7 bg-emerald" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-emerald font-en">
              Social Channels
            </span>
            <span className="h-[2px] w-7 bg-emerald" aria-hidden="true" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-forest leading-tight">
            අධ්‍යාපනික වීඩියෝ සමඟ එක්වන්න
          </h2>
          <p className="mt-2.5 text-base text-muted leading-relaxed">
            භූගෝල විද්‍යාවට අදාළ පාඩම්, කෙටි ඉඟි සහ ප්‍රවර්ධන වීඩියෝ නැරඹීමට YouTube, TikTok සහ Facebook සමඟ එක්වන්න.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* YouTube Card */}
          <Reveal>
            <a
              href={CONTACT.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full flex items-center gap-5 rounded-3xl bg-white border border-forest/10 hover:border-[#FF0000]/40 p-6 sm:p-7 shadow-card hover:shadow-elevated transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#FF0000]/10 text-[#E60000] flex items-center justify-center shrink-0 group-hover:bg-[#E60000] group-hover:text-white transition-colors">
                <YouTubeIcon className="w-8 h-8" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-en text-xl font-extrabold text-forest group-hover:text-[#CC0000] transition-colors">
                  YouTube
                </p>
                <p className="font-en text-sm font-semibold text-muted truncate">
                  {CONTACT.youtubeHandle}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-charcoal/75">
                  පාඩම් වීඩියෝ සහ විභාග මඟපෙන්වීම් නරඹන්න
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-ivory group-hover:bg-forest text-forest group-hover:text-gold flex items-center justify-center shrink-0 transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </a>
          </Reveal>

          {/* TikTok Card */}
          <Reveal delayMs={80}>
            <a
              href={CONTACT.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full flex items-center gap-5 rounded-3xl bg-white border border-forest/10 hover:border-charcoal/40 p-6 sm:p-7 shadow-card hover:shadow-elevated transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-charcoal/8 text-charcoal flex items-center justify-center shrink-0 group-hover:bg-charcoal group-hover:text-white transition-colors">
                <TikTokIcon className="w-7 h-7" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-en text-xl font-extrabold text-forest group-hover:text-charcoal transition-colors">
                  TikTok
                </p>
                <p className="font-en text-sm font-semibold text-muted truncate">
                  {CONTACT.tiktokHandle}
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-charcoal/75">
                  කෙටි භූගෝල විද්‍යා කරුණු සහ මතක තබාගැනීමේ ඉඟි
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-ivory group-hover:bg-forest text-forest group-hover:text-gold flex items-center justify-center shrink-0 transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </a>
          </Reveal>

          {/* Facebook Promo Card */}
          <Reveal delayMs={160}>
            <a
              href={CONTACT.facebookPromoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full flex items-center gap-5 rounded-3xl bg-white border border-forest/10 hover:border-[#1877F2]/40 p-6 sm:p-7 shadow-card hover:shadow-elevated transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center shrink-0 group-hover:bg-[#1877F2] group-hover:text-white transition-colors">
                <FacebookIcon className="w-7 h-7" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-en text-xl font-extrabold text-forest group-hover:text-[#1877F2] transition-colors">
                  Facebook
                </p>
                <p className="text-xs sm:text-sm font-semibold text-muted truncate">
                  ප්‍රවර්ධන වීඩියෝව (Promo Reel)
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-charcoal/75">
                  {TEACHER_INFO.slogan} හැඳින්වීමේ වීඩියෝව නරඹන්න
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-ivory group-hover:bg-forest text-forest group-hover:text-gold flex items-center justify-center shrink-0 transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
