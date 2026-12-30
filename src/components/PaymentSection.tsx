'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Landmark,
  MapPin,
  Sparkles,
  Truck,
  User,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLASS_FEES,
  PAYMENT_ACCOUNTS,
  PAYMENT_DELIVERY_NOTE,
  PAYMENT_SLIP_WHATSAPP_MESSAGE,
} from '@/data/site-data';
import { WhatsAppIcon } from './BrandIcons';
import Reveal from './Reveal';

export default function PaymentSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async (id: string, accountNumber: string) => {
    let copied = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(accountNumber);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = accountNumber;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (copied) {
      setCopiedId(id);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    }
  };

  return (
    <section
      id="payment"
      className="relative overflow-hidden py-16 sm:py-24 bg-forest text-ivory topo-pattern-dark border-y border-gold/20"
    >
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-gold/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[2px] w-7 bg-gold" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-gold font-en">
              Class Fees &amp; Payment
            </span>
            <span className="h-[2px] w-7 bg-gold" aria-hidden="true" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ivory leading-tight">
            පන්ති ගාස්තු සහ ගෙවීම් ක්‍රමවේදය
          </h2>
          <p className="mt-2.5 text-base text-ivory/80 leading-relaxed">
            පන්ති ගාස්තු විස්තර පරීක්ෂා කර පහත සඳහන් ඕනෑම බැංකු ගිණුමකට මුදල් තැන්පත් කර හෝ Online Transfer මඟින් ගෙවිය හැකිය.
          </p>
        </Reveal>

        {/* Class Fees Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto mb-14">
          {CLASS_FEES.map((fee, index) => (
            <Reveal key={fee.id} delayMs={index * 60}>
              <article
                className={`h-full rounded-3xl p-6 shadow-elevated flex flex-col justify-between transition-all ${
                  fee.highlight
                    ? 'bg-gradient-to-br from-[#FBF6E8] to-white text-charcoal border-2 border-gold'
                    : 'bg-white text-charcoal border border-gold/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold font-en uppercase tracking-wider ${
                        fee.highlight
                          ? 'bg-gold text-forest-dark'
                          : 'bg-emerald-soft text-emerald'
                      }`}
                    >
                      {fee.highlight && <Sparkles className="w-3 h-3" />}
                      {fee.highlight ? 'විශේෂ පැකේජය' : fee.batchLabel}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-forest leading-snug">
                    {fee.title}
                  </h3>

                  <div className="mt-5 pb-4 border-b border-forest/10">
                    <p className="tabular-nums text-3xl font-extrabold text-forest leading-none">
                      {fee.price}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-emerald">
                      {fee.periodLabel}
                    </p>
                  </div>

                  <p className="mt-4 text-sm text-muted leading-relaxed">
                    {fee.subtitle}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(fee.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition-colors shadow-sm ${
                    fee.highlight
                      ? 'bg-forest hover:bg-emerald text-gold'
                      : 'bg-forest hover:bg-emerald text-ivory'
                  }`}
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>විමසන්න / ලියාපදිංචි වන්න</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bank Accounts Heading */}
        <Reveal className="text-center max-w-2xl mx-auto mb-8">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-gold/60" aria-hidden="true" />
            <h3 className="text-xl sm:text-2xl font-extrabold text-ivory">
              බැංකු ගිණුම් විස්තර
            </h3>
            <span className="h-[1px] w-8 bg-gold/60" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {PAYMENT_ACCOUNTS.map((account, index) => {
            const isBoc = account.accent === 'boc';
            const isCopied = copiedId === account.id;

            return (
              <Reveal key={account.id} delayMs={index * 80}>
                <article className="h-full rounded-3xl bg-white text-charcoal border border-gold/30 shadow-elevated overflow-hidden flex flex-col justify-between">
                  <div>
                    {/* Branded top accent bar */}
                    <div
                      className={`h-2.5 w-full ${
                        isBoc ? 'bg-[#F4B400]' : 'bg-[#B91C1C]'
                      }`}
                      aria-hidden="true"
                    />

                    <div className="p-6 sm:p-8">
                      {/* Card header */}
                      <div className="flex items-start justify-between gap-4 mb-6">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                              isBoc
                                ? 'bg-[#102A43] text-[#F4B400]'
                                : 'bg-[#991B1B] text-[#FDE68A]'
                            }`}
                          >
                            <Landmark className="w-6 h-6" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-xl sm:text-2xl font-extrabold text-forest leading-tight">
                              {account.bankNameSi}
                            </h3>
                            <p className="font-en text-xs sm:text-sm font-semibold text-muted mt-0.5">
                              {account.bankNameEn}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`font-en text-[11px] font-extrabold tracking-[0.08em] uppercase px-3 py-1.5 rounded-full shrink-0 ${
                            isBoc
                              ? 'bg-[#102A43] text-[#F4B400]'
                              : 'bg-[#991B1B] text-[#FDE68A]'
                          }`}
                        >
                          {account.bankShort}
                        </span>
                      </div>

                      {/* Account number highlight box */}
                      <div className="rounded-2xl bg-ivory border border-forest/15 p-4 sm:p-5 mb-5">
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <span className="text-xs font-bold text-muted">
                            ගිණුම් අංකය
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(account.id, account.accountNumber)}
                            aria-label={`${account.bankNameEn} account number ${account.accountNumber} පිටපත් කරන්න`}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border transition-colors ${
                              isCopied
                                ? 'bg-emerald text-ivory border-emerald'
                                : 'bg-white text-forest border-forest/15 hover:bg-emerald-soft hover:border-emerald/40 hover:text-emerald'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>පිටපත් කළා</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>පිටපත් කරන්න</span>
                              </>
                            )}
                          </button>
                        </div>

                        <p className="font-en tabular-nums tracking-wider text-2xl sm:text-[1.75rem] font-extrabold text-forest select-all break-all leading-snug">
                          {account.accountNumber}
                        </p>
                      </div>

                      {/* Account details rows */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 rounded-2xl bg-ivory/60 border border-forest/8 px-4 py-3">
                          <div className="w-9 h-9 rounded-xl bg-forest/8 text-forest flex items-center justify-center shrink-0">
                            <User className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-muted">
                              ගිණුම් හිමියා
                            </p>
                            <p className="font-en text-sm sm:text-base font-bold text-forest leading-tight">
                              {account.accountHolder}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 rounded-2xl bg-ivory/60 border border-forest/8 px-4 py-3">
                          <div className="w-9 h-9 rounded-xl bg-emerald-soft text-emerald flex items-center justify-center shrink-0">
                            <MapPin className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-medium text-muted">
                              ශාඛාව
                            </p>
                            <p className="text-sm sm:text-base font-bold text-charcoal leading-tight">
                              {account.branchSi}{' '}
                              <span className="font-en text-xs font-semibold text-muted">
                                ({account.branchEn})
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom delivery & receipt callout banner */}
        <Reveal delayMs={140} className="max-w-5xl mx-auto mt-8">
          <div className="rounded-3xl bg-forest-dark/65 border border-gold/30 backdrop-blur-sm p-6 sm:p-7 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/35 text-gold flex items-center justify-center shrink-0 mt-0.5">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-base sm:text-lg font-extrabold text-ivory leading-snug">
                  {PAYMENT_DELIVERY_NOTE}
                </p>
                <p className="mt-1.5 text-sm text-ivory/80 leading-relaxed">
                  ගෙවීම සිදු කළ පසු ගෙවීම් රිසිට්පත (Slip) ඔබගේ නම, පන්තිය සහ නිවසේ ලිපිනය සමඟ WhatsApp වෙත යොමු කරන්න.
                </p>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(PAYMENT_SLIP_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 bg-gold hover:bg-[#e1c37e] text-forest-dark font-bold rounded-2xl px-6 py-3.5 shrink-0 transition-colors shadow-sm whitespace-nowrap"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>රිසිට්පත WhatsApp කරන්න</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
