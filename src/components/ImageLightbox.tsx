'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { GalleryImage } from '@/data/site-data';

interface ImageLightboxProps {
  images: GalleryImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function ImageLightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
}: ImageLightboxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < images.length;
  const current = isOpen ? images[currentIndex] : null;

  const goPrev = useCallback(() => {
    if (currentIndex === null || images.length <= 1) return;
    setIsZoomed(false);
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const goNext = useCallback(() => {
    if (currentIndex === null || images.length <= 1) return;
    setIsZoomed(false);
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const handleClose = useCallback(() => {
    setIsZoomed(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    onClose();
  }, [onClose]);

  const toggleFullscreen = useCallback(async () => {
    const node = containerRef.current;
    if (!node) return;
    try {
      if (!document.fullscreenElement) {
        if (node.requestFullscreen) {
          await node.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, handleClose, goPrev, goNext]);

  useEffect(() => {
    setIsZoomed(false);
  }, [currentIndex]);

  if (!isOpen || !current || currentIndex === null) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex flex-col bg-[#081712]/95 backdrop-blur-md text-ivory"
    >
      {/* Top toolbar */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-ivory/10 bg-[#081712]/80">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-en text-xs font-semibold tracking-wider text-gold bg-gold/10 border border-gold/25 rounded-full px-3 py-1 shrink-0">
            {currentIndex + 1} / {images.length}
          </span>
          <p className="text-sm sm:text-base font-medium truncate">
            {current.title}
          </p>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsZoomed((z) => !z)}
            aria-label={isZoomed ? 'කුඩා කර බලන්න' : 'විශාල කර බලන්න'}
            title={isZoomed ? 'Fit to screen' : 'Zoom in'}
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-ivory/10 hover:bg-ivory/20 text-ivory transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
          >
            {isZoomed ? <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5" /> : <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'සම්පූර්ණ තිරයෙන් ඉවත් වන්න' : 'සම්පූර්ණ තිරයෙන් බලන්න'}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-ivory/10 hover:bg-ivory/20 text-ivory transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
          >
            {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            aria-label="වසන්න"
            title="Close (Esc)"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-ivory/10 hover:bg-gold hover:text-forest-dark text-ivory transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main viewer area */}
      <div
        className={`relative flex-1 flex items-center justify-center p-4 sm:p-8 ${
          isZoomed ? 'overflow-auto items-start' : 'overflow-hidden'
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
        onTouchStart={(e) => {
          if (!isZoomed && e.touches.length === 1) {
            touchStartX.current = e.touches[0].clientX;
          }
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || isZoomed) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > 55) {
            if (dx > 0) goPrev();
            else goNext();
          }
        }}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="පෙර රූපය"
            className="fixed sm:absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-forest/85 hover:bg-emerald border border-ivory/20 text-ivory shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        <div
          className={`transition-all duration-300 flex items-center justify-center ${
            isZoomed ? 'w-[175%] max-w-[1900px] mx-auto cursor-zoom-out' : 'max-w-full max-h-full cursor-zoom-in'
          }`}
          onClick={() => setIsZoomed((z) => !z)}
        >
          <Image
            src={current.src}
            alt={current.title}
            width={current.width}
            height={current.height}
            priority
            sizes="(max-width: 1024px) 100vw, 1400px"
            className={`rounded-xl shadow-2xl select-none ${
              isZoomed
                ? 'w-full h-auto object-contain'
                : 'max-h-[calc(100vh-11rem)] w-auto max-w-full object-contain'
            }`}
          />
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="ඊළඟ රූපය"
            className="fixed sm:absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-forest/85 hover:bg-emerald border border-ivory/20 text-ivory shadow-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}
      </div>

      {/* Bottom caption bar */}
      <div className="px-4 sm:px-6 py-3.5 border-t border-ivory/10 bg-[#081712]/85 text-center">
        <p className="text-xs sm:text-sm text-ivory/85 max-w-3xl mx-auto leading-relaxed">
          {current.caption}
        </p>
        <p className="mt-1 text-[11px] text-ivory/45 hidden sm:block">
          රූපය මත ක්ලික් කර විශාල/කුඩා කරන්න • ← → ඊතල යතුරු භාවිතා කරන්න • Esc වසන්න
        </p>
      </div>
    </div>
  );
}
