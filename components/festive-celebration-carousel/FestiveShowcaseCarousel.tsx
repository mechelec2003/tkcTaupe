'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { ShowcaseCard, ShowcaseTheme, FestiveShowcaseCarouselProps } from './types';
import { DEFAULT_FESTIVE_CARDS } from './defaultCards';
import { atelierTheme } from './presets';

// Helper to determine whether a string is a raw CSS color value (hex, rgb, hsl) or a Tailwind class
const isRawCssValue = (val?: string): boolean => {
  if (!val) return false;
  return val.startsWith('#') || val.startsWith('rgb') || val.startsWith('hsl') || val.startsWith('var(');
};

// Inline SVG Icons for 100% zero-dependency portability
const ChevronLeftIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = 'w-6 h-6', style }) => (
  <svg className={className} style={style} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRightIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = 'w-6 h-6', style }) => (
  <svg className={className} style={style} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
  </svg>
);

const ArrowRightIcon: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = 'w-4 h-4', style }) => (
  <svg className={className} style={style} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

/**
 * FestiveShowcaseCarousel
 * 
 * An exportable, production-ready, autonomous infinite bi-directional carousel.
 * Crafted specifically for Christmas, New Year, and milestone celebration gift campaigns
 * (Christmas Grandeur, Yuletide Cherry & Noir, Winter Gift Boxes, New Year Soirée).
 * 
 * Styled specifically for The Kreme Cakery's (TKC) Haute Pâtisserie typography and palette.
 */
export const FestiveShowcaseCarousel: React.FC<FestiveShowcaseCarouselProps> = ({
  cards = DEFAULT_FESTIVE_CARDS,
  theme: customTheme,
  autoplayInterval = 4500,
  renderLink,
  onCardAction,
  sectionTitle,
  sectionSubtitle,
  className = '',
  disableInfiniteLoop = false,
}) => {
  // Merge custom theme with base atelier defaults
  const theme: ShowcaseTheme = useMemo(() => ({
    ...atelierTheme,
    ...customTheme,
  }), [customTheme]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);

  // When infinite loop is active:
  // Tripled clone sets for seamless, bi-directional infinite wrapping
  const displayCards = useMemo(() => {
    if (disableInfiniteLoop || cards.length < 2) return cards;
    return [...cards, ...cards, ...cards];
  }, [cards, disableInfiniteLoop]);

  const initialIndex = useMemo(() => {
    return disableInfiniteLoop || cards.length < 2 ? 0 : cards.length;
  }, [cards.length, disableInfiniteLoop]);

  const currentIndexRef = useRef(initialIndex);
  const isPausedRef = useRef(false);
  const isInteractingRef = useRef(false);
  const autoplayTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getCardCenterLeft = (cardEl: HTMLElement, container: HTMLElement) => {
    return cardEl.offsetLeft - (container.clientWidth - cardEl.offsetWidth) / 2;
  };

  // Normalizes position back into Set 1 when user scrolls into Set 0 or Set 2
  const normalizePosition = useCallback((idx: number) => {
    if (disableInfiniteLoop || cards.length < 2) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    const len = cards.length;
    let normalizedIdx = idx;
    if (idx >= len * 2) {
      normalizedIdx = idx - len; // Shift back from Set 2 to Set 1
    } else if (idx < len) {
      normalizedIdx = idx + len; // Shift forward from Set 0 to Set 1
    }

    if (normalizedIdx !== idx) {
      const targetCard = el.querySelector<HTMLElement>(`[data-card-index="${normalizedIdx}"]`);
      if (targetCard) {
        el.style.scrollBehavior = 'auto';
        el.style.scrollSnapType = 'none';
        const targetLeft = getCardCenterLeft(targetCard, el);
        el.scrollLeft = Math.max(0, targetLeft);
        currentIndexRef.current = normalizedIdx;
        requestAnimationFrame(() => {
          if (el) {
            el.style.scrollBehavior = '';
            el.style.scrollSnapType = '';
          }
        });
      }
    }
  }, [cards.length, disableInfiniteLoop]);

  const scrollToCardIndex = useCallback((idx: number, smooth = true) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(`[data-card-index="${idx}"]`);
    if (!card) return;

    const targetLeft = getCardCenterLeft(card, el);
    currentIndexRef.current = idx;
    setActiveDot(idx % cards.length);

    if (smooth) {
      el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });

      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      resetTimerRef.current = setTimeout(() => {
        normalizePosition(idx);
      }, 650);
    } else {
      el.style.scrollBehavior = 'auto';
      el.style.scrollSnapType = 'none';
      el.scrollLeft = Math.max(0, targetLeft);
      requestAnimationFrame(() => {
        if (el) {
          el.style.scrollBehavior = '';
          el.style.scrollSnapType = '';
        }
      });
    }
  }, [cards.length, normalizePosition]);

  const startAutoplay = useCallback(() => {
    if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
    if (!autoplayInterval || autoplayInterval <= 0) return;

    autoplayTimerRef.current = setInterval(() => {
      if (!isPausedRef.current && !isInteractingRef.current) {
        const total = displayCards.length;
        if (disableInfiniteLoop && currentIndexRef.current >= total - 1) {
          scrollToCardIndex(0, true);
        } else {
          scrollToCardIndex(currentIndexRef.current + 1, true);
        }
      }
    }, autoplayInterval);
  }, [autoplayInterval, disableInfiniteLoop, displayCards.length, scrollToCardIndex]);

  const resetAutoplayTimer = useCallback(() => {
    startAutoplay();
  }, [startAutoplay]);

  const goToNext = () => {
    const total = displayCards.length;
    if (disableInfiniteLoop && currentIndexRef.current >= total - 1) return;
    scrollToCardIndex(currentIndexRef.current + 1, true);
    resetAutoplayTimer();
  };

  const goToPrev = () => {
    if (disableInfiniteLoop && currentIndexRef.current <= 0) return;
    scrollToCardIndex(currentIndexRef.current - 1, true);
    resetAutoplayTimer();
  };

  const goToDot = (dotIdx: number) => {
    const len = cards.length;
    if (disableInfiniteLoop) {
      scrollToCardIndex(dotIdx, true);
    } else {
      const currentSet = Math.floor(currentIndexRef.current / len);
      const targetIdx = currentSet * len + dotIdx;
      scrollToCardIndex(targetIdx, true);
    }
    resetAutoplayTimer();
  };

  // Mount effect: initialize centered on initial index and launch loop
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const initTimer = setTimeout(() => {
      scrollToCardIndex(initialIndex, false);
      startAutoplay();
    }, 80);

    let scrollDebounce: ReturnType<typeof setTimeout> | null = null;

    const onScroll = () => {
      if (!el) return;
      const containerCenter = el.scrollLeft + el.clientWidth / 2;
      const cardEls = el.querySelectorAll<HTMLElement>('[data-card-index]');
      let closestIdx = currentIndexRef.current;
      let minDiff = Infinity;

      cardEls.forEach((cardEl) => {
        const cardCenter = cardEl.offsetLeft + cardEl.offsetWidth / 2;
        const diff = Math.abs(containerCenter - cardCenter);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = parseInt(cardEl.getAttribute('data-card-index') || '0', 10);
        }
      });

      setActiveDot(closestIdx % cards.length);

      if (scrollDebounce) clearTimeout(scrollDebounce);
      scrollDebounce = setTimeout(() => {
        currentIndexRef.current = closestIdx;
        normalizePosition(closestIdx);
      }, 200);
    };

    el.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearTimeout(initTimer);
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      if (scrollDebounce) clearTimeout(scrollDebounce);
      el.removeEventListener('scroll', onScroll);
    };
  }, [cards.length, initialIndex, normalizePosition, scrollToCardIndex, startAutoplay]);

  return (
    <section id="festive-showcase-section" className={`relative w-full select-none ${className}`}>
      {/* 1. TOP TORN DECKLE EDGE (Authentic photographic French rag paper deckle tear across hazelnut sand #C8B9AA) */}
      <div className="w-full bg-[#C8B9AA] leading-none select-none pointer-events-none -mb-[1px] relative z-10" aria-hidden="true">
        <img
          src="/assets/festive/deckle_transition_top.jpg"
          alt=""
          className="w-full h-auto block select-none pointer-events-none"
          loading="eager"
        />
      </div>

      {/* 2. ANTIQUE FRENCH DECKLE PAPER CANVAS BODY (Matched to Edge Paper #C2A27C) */}
      <div
        className="relative w-full pt-2 pb-4 sm:pt-3 sm:pb-5 z-0"
        style={{
          backgroundColor: '#C2A27C',
          backgroundImage: 'url(/assets/festive/festive_paper_texture.jpg)',
          backgroundRepeat: 'repeat',
          backgroundSize: '320px 320px',
        }}
      >
        
        {/* Optional Section Title & Subtitle */}
        {(sectionTitle || sectionSubtitle) && (
          <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center mb-6 sm:mb-8">
            {sectionTitle && (
              <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl font-bold uppercase tracking-[0.20em] text-[#444444] mb-2">
                {sectionTitle}
              </h2>
            )}
            {sectionSubtitle && (
              <p className="font-['Cormorant_Garamond',serif] text-base sm:text-lg italic text-[#444444] font-medium max-w-2xl mx-auto">
                {sectionSubtitle}
              </p>
            )}
          </div>
        )}

        {/* Carousel Track Container */}
        <div
          className="relative z-10 w-full group/carousel"
          onMouseEnter={() => { isPausedRef.current = true; }}
          onMouseLeave={() => { isPausedRef.current = false; }}
          onTouchStart={() => { isInteractingRef.current = true; }}
          onTouchEnd={() => {
            isInteractingRef.current = false;
            resetAutoplayTimer();
          }}
        >
          {/* Floating Left Arrow */}
          <button
            onClick={goToPrev}
            type="button"
            aria-label="Previous celebration card"
            className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full shadow-xl items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer focus:outline-none bg-[#D1C7B8] text-[#444444] border border-[#444444]/20 hover:bg-[#211C17] hover:text-[#FAF8F5]"
          >
            <ChevronLeftIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Floating Right Arrow */}
          <button
            onClick={goToNext}
            type="button"
            aria-label="Next celebration card"
            className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full shadow-xl items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer focus:outline-none bg-[#D1C7B8] text-[#444444] border border-[#444444]/20 hover:bg-[#211C17] hover:text-[#FAF8F5]"
          >
            <ChevronRightIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Scrollable Track */}
          <div
            ref={scrollContainerRef}
            className="relative flex items-stretch gap-5 sm:gap-7 overflow-x-auto px-4 md:px-8 pb-5 pt-1 scrollbar-none snap-x snap-mandatory scroll-smooth"
          >
            {displayCards.map((card, idx) => {
              const cardRadius = theme.cardRadius || 'rounded-2xl';
              const cardShadow = theme.cardShadow || 'shadow-[0_12px_36px_rgba(33,28,23,0.08)]';
              const btnBg = card.buttonBg || theme.defaultButtonBg || 'bg-[#211C17]';
              const btnTextColor = card.buttonTextColor || theme.defaultButtonTextColor || 'text-[#FAF8F5]';
              const btnHoverBg = card.buttonHoverBg || theme.defaultButtonHoverBg || 'hover:bg-[#C1BFB3] hover:text-[#444444]';

              // Aligned strictly with .btn-miam-rect styling from app/globals.css
              const buttonClass = `inline-flex items-center gap-2.5 px-7 sm:px-9 py-3 sm:py-3.5 rounded-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.18em] font-bold text-xs sm:text-sm transition-all duration-300 shadow-md hover:scale-103 active:scale-97 group/btn focus:outline-none border border-[#C1BFB3]/40 cursor-pointer ${
                !isRawCssValue(btnBg) ? btnBg : ''
              } ${!isRawCssValue(btnTextColor) ? btnTextColor : ''} ${btnHoverBg}`;

              const buttonStyle: React.CSSProperties = {
                backgroundColor: isRawCssValue(btnBg) ? btnBg : undefined,
                color: isRawCssValue(btnTextColor) ? btnTextColor : undefined,
              };

              return (
                <div
                  key={`${card.id}-${idx}`}
                  data-card-index={idx}
                  className={`snap-center shrink-0 w-[88vw] sm:w-[82vw] lg:w-[880px] xl:w-[940px] relative overflow-hidden flex flex-col justify-between group transition-all duration-300 min-h-[340px] md:min-h-[330px] border border-[#C1BFB3]/40 bg-[#F2EADD] ${cardRadius} ${cardShadow}`}
                  style={{
                    backgroundColor: card.bgColor || '#F2EADD',
                  }}
                >
                  {/* 1. Background Image Layer matching Soft Ecru Paper with Festive Composition on the Right */}
                  {card.bgImage && (
                    <div className="absolute inset-0 z-0">
                      <img
                        src={card.bgImage}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      {/* Subtle Soft Ecru Vignette for pristine text legibility on the left while merging seamlessly with paper */}
                      <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#F2EADD]/90 via-[#F2EADD]/60 md:via-[#F2EADD]/35 to-transparent pointer-events-none" />
                    </div>
                  )}

                  {/* 2. Fallback Plain Solid Canvas */}
                  {!card.bgImage && (card.bgClass || card.bgColor) && (
                    <div className={`absolute inset-0 z-0 ${card.bgClass || ''}`} style={{ backgroundColor: card.bgColor || '#F2EADD' }} />
                  )}

                  {/* 3. Card Content Grid */}
                  <div className="relative z-10 p-5 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center min-h-[250px] sm:min-h-[280px]">
                    
                    {/* Left Column: Headline, Subtitle, Description, Veg Mark & Button */}
                    <div className="md:col-span-7 flex flex-col items-start justify-center pr-0 md:pr-4">
                      
                      {/* Badge Tag with Pure Veg Mark and French Cartouche styling */}
                      {card.badge && (
                        <div className="flex items-center gap-2 mb-3 select-none">
                          <span className="veg-mark shrink-0" title="100% Pure Vegetarian" />
                          <span className="font-['Cormorant_Garamond',serif] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.20em] text-[#444444] border border-[#C1BFB3]/60 px-2.5 py-0.5 rounded-xs bg-[#D1C7B8]/90 backdrop-blur-xs shadow-2xs">
                            {card.badge}
                          </span>
                        </div>
                      )}

                      {/* High-Impact Panoramic Headline: Cormorant Garamond UPPERCASE tracking-[0.16em] */}
                      <h3
                        className={`font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] leading-[1.08] mb-2 sm:mb-2.5 drop-shadow-xs text-[#444444] ${
                          theme.titleFont || ''
                        } ${!isRawCssValue(card.titleColor) ? (card.titleColor || 'text-[#444444]') : ''}`}
                        style={{
                          color: isRawCssValue(card.titleColor) ? card.titleColor : undefined,
                        }}
                      >
                        {card.titleLine1}
                      </h3>

                      {/* High-Impact Editorial Sensory Hook: Cormorant Garamond italic tracking-[0.02em] */}
                      {card.subtitle && (
                        <p
                          className="font-['Cormorant_Garamond',serif] text-lg sm:text-2xl italic font-semibold tracking-[0.02em] mb-2 sm:mb-3 drop-shadow-xs leading-snug text-[#6E5F51]"
                          style={{
                            color: isRawCssValue(card.accentTextColor) ? card.accentTextColor : '#6E5F51',
                          }}
                        >
                          {card.subtitle}
                        </p>
                      )}

                      {/* Concise Note in EB Garamond prose */}
                      <p
                        className={`font-['EB_Garamond',serif] text-sm sm:text-base leading-relaxed mb-5 sm:mb-6 max-w-md font-medium text-[#525252] ${
                          theme.bodyFont || ''
                        } ${!isRawCssValue(card.descColor) ? (card.descColor || 'text-[#525252]') : ''}`}
                        style={{
                          color: isRawCssValue(card.descColor) ? card.descColor : undefined,
                        }}
                      >
                        {card.description}
                      </p>

                      {/* CTA Link / Button matching .btn-miam-rect */}
                      <div onClick={() => onCardAction?.(card)}>
                        {renderLink ? (
                          renderLink({
                            to: card.buttonLink,
                            className: buttonClass,
                            children: (
                              <>
                                <span>{card.buttonText}</span>
                                <ArrowRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                              </>
                            ),
                            card,
                          })
                        ) : (
                          <a
                            href={card.buttonLink}
                            className={buttonClass}
                            style={buttonStyle}
                          >
                            <span>{card.buttonText}</span>
                            <ArrowRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                          </a>
                        )}
                      </div>

                    </div>

                    {/* Right Column: Visual Product / Hamper Frame in French Passe-Partout */}
                    <div className="md:col-span-5 relative flex items-center justify-center">
                      <div className="relative w-full max-w-[260px] sm:max-w-[320px] md:max-w-[360px] aspect-[4/3] rounded-xs overflow-hidden shadow-2xl p-1 bg-[#D1C7B8]/95 border-2 border-[#C1BFB3] group-hover:scale-102 transition-transform duration-500">
                        <div className="relative w-full h-full rounded-xs overflow-hidden border border-[#444444]/15 bg-[#D1C7B8]">
                          <img
                            src={card.imageSrc}
                            alt={card.imageAlt}
                            className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#211C17]/25 via-transparent to-transparent pointer-events-none" />
                        </div>
                      </div>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>

          {/* Carousel Pagination Dock Indicator (Hazelnut & Sand with antique deckle aesthetic) */}
          <div className="flex items-center justify-center mt-4 sm:mt-6">
            <div className="inline-flex items-center gap-2.5 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#D1C7B8]/95 backdrop-blur-xs border border-[#444444]/20 shadow-md">
              {cards.map((card, idx) => {
                const isActive = activeDot === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goToDot(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${card.titleLine1}`}
                    className={`h-2.5 sm:h-3 rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                      isActive
                        ? 'w-8 sm:w-10 bg-gradient-to-r from-[#211C17] to-[#525252] border border-[#444444]/30 shadow-xs'
                        : 'w-2.5 sm:w-3 bg-[#C1BFB3] border border-[#444444]/15 hover:bg-[#211C17]/50'
                    }`}
                  />
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* 3. BOTTOM TORN DECKLE EDGE (Authentic photographic French rag paper deckle tear into hazelnut sand #C8B9AA) */}
      <div className="w-full bg-[#C8B9AA] leading-none select-none pointer-events-none -mt-[1px] relative z-10" aria-hidden="true">
        <img
          src="/assets/festive/deckle_transition_bottom.jpg"
          alt=""
          className="w-full h-auto block select-none pointer-events-none"
          loading="eager"
        />
      </div>

    </section>
  );
};
