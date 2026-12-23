'use client';

import React, { useState, useEffect, useRef } from 'react';

interface Review {
  id: string;
  quote: string;
  author: string;
  details: string;
  rating: number;
}

const REVIEWS: Review[] = [
  {
    id: 'r1',
    quote:
      '"First time ordering from The Kreme Cakery and honestly, it’s the best decision I’ve ever made in Delhi NCR! I’m blown away by the quality, freshness, and sheer deliciousness of the Belgian Chocolate Truffle and French pastries. Highly recommend to anyone who appreciates top-notch baked goods — trust me, it’s out of this world!"',
    author: 'Kinley Sam',
    details: 'Picked up at DLF Phase 4 Atelier, Small Serve Desserts',
    rating: 5,
  },
  {
    id: 'r2',
    quote:
      '"Quality of cake was marvellous. Haven’t had so delicious and delicate an entremet in my life. Keep it up with the excellent taste & artistic shape. It was so fresh. It was my wife’s birthday & all our friends finished it within few minutes. It was so delicious."',
    author: 'Tanuj Kumar',
    details: 'Delivered in DLF City Gurugram, Hazelnut & Dark Chocolate Cake [650g]',
    rating: 5,
  },
  {
    id: 'r3',
    quote:
      '"The flavours popped with perfection! Texture was amazing. One can tell that the pastry chefs put an immense amount of effort into each layer and glaze, it was truly a labour of love. The 2-hour express delivery arrived perfectly chilled."',
    author: 'Diljot Kaur',
    details: '2-Hour Express Dispatch, Dark Chocolate & Hazelnut Praline Pastry',
    rating: 5,
  },
  {
    id: 'r4',
    quote:
      '"We ordered 120 custom Christmas & New Year gift hampers with our brand monogram for our corporate partners. Every recipient personally called to praise the packaging, the Belgian chocolate truffles, and the melt-in-mouth biscoff mousse. TKC has earned a client for life."',
    author: 'Aaditya Singhania',
    details: 'Corporate Holiday Gifting Partner, Delhi NCR',
    rating: 5,
  },
];

export const ReviewTimeline: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isManualScroll = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll-driven focal tracking: updates active review as visitor scrolls down the page
  useEffect(() => {
    let animationFrameId: number;
    let isIntersecting = false;

    const updateFocusOnScroll = () => {
      if (!isIntersecting || isManualScroll.current) return;

      // Focal line: where the reader's eyes rest (42% of viewport height)
      const focalPoint = window.innerHeight * 0.42;
      let closestIdx = 0;
      let minDistance = Infinity;

      cardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;
        const rect = cardEl.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - focalPoint);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev !== closestIdx ? closestIdx : prev));
    };

    const handleScroll = () => {
      if (isManualScroll.current) return;
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(updateFocusOnScroll);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isIntersecting = entry.isIntersecting;
          if (isIntersecting) {
            updateFocusOnScroll();
            window.addEventListener('scroll', handleScroll, { passive: true });
          } else {
            window.removeEventListener('scroll', handleScroll);
          }
        });
      },
      { rootMargin: '120px 0px 120px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  const handleSelectReview = (idx: number, smoothScroll = false) => {
    setActiveIndex(idx);
    if (smoothScroll && cardRefs.current[idx]) {
      isManualScroll.current = true;
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

      cardRefs.current[idx]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });

      scrollTimeoutRef.current = setTimeout(() => {
        isManualScroll.current = false;
      }, 750);
    }
  };

  const handlePrev = () => {
    const nextIdx = (activeIndex - 1 + REVIEWS.length) % REVIEWS.length;
    handleSelectReview(nextIdx, false);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % REVIEWS.length;
    handleSelectReview(nextIdx, false);
  };

  const activeReview = REVIEWS[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="bg-[#C8B9AA] py-14 sm:py-20 px-4 sm:px-8 overflow-hidden relative"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading (matching Atelier Spotlight serif italic styling) */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl italic font-semibold leading-tight text-[#444444] mb-2 sm:mb-3">
            A Year of Sweet Memories &amp; Celebrations
          </h2>
          <p className="font-['EB_Garamond',serif] text-sm sm:text-base text-[#525252] max-w-xl mx-auto font-normal">
            Handcrafted French entremets and trusted moments across Gurugram &amp; Delhi NCR
          </p>
        </div>

        {/* Mobile View (< md): Elevated Single-Card Interactive Carousel */}
        <div className="md:hidden">
          <div className="review-bubble p-5 sm:p-6 border-2 border-[#C1BFB3] shadow-xl relative bg-[#D1C7B8] rounded-xl transition-all duration-300">
            {/* 5 Hazelnut Stars */}
            <div className="flex items-center gap-1 mb-3.5">
              {[...Array(activeReview.rating)].map((_, i) => (
                <svg key={i} className="w-4 h-4 fill-[#C8B9AA] stroke-[#C8B9AA]" viewBox="0 0 24 24">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>

            {/* Upright Roman Serif Quote (Pure classical Garamond, zero italics) */}
            <p className="font-['Cormorant_Garamond',serif] text-base sm:text-lg text-[#444444] leading-relaxed mb-5 font-normal">
              {activeReview.quote}
            </p>

            {/* Author Info */}
            <div className="flex items-center gap-3 pt-3 border-t border-[#444444]/10">
              <div className="w-9 h-9 rounded-full bg-[#C1BFB3] text-[#444444] border-2 border-white shadow-xs ring-1 ring-[#444444]/20 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 stroke-[#444444] fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div className="min-w-0">
                <h4 className="font-['Cormorant_Garamond',serif] font-bold text-sm tracking-wider uppercase text-[#444444] truncate">
                  {activeReview.author}
                </h4>
                <p className="text-[11px] text-[#5C5245] font-['Plus_Jakarta_Sans',sans-serif] truncate">
                  {activeReview.details}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Navigation Controls */}
          <div className="flex items-center justify-between mt-5 px-2">
            <button
              onClick={handlePrev}
              className="w-11 h-11 rounded-full bg-[#D1C7B8]/95 border border-[#444444]/15 text-[#444444] hover:bg-[#D1C7B8] cursor-pointer flex items-center justify-center shadow-xs focus:outline-none focus:ring-2 focus:ring-[#C1BFB3]"
              aria-label="Previous review"
            >
              <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <div className="flex items-center gap-1.5">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectReview(i, false)}
                  className="w-9 h-9 flex items-center justify-center cursor-pointer focus:outline-none"
                  aria-label={`Go to review ${i + 1}`}
                >
                  <span
                    className={`h-2 rounded-full transition-all duration-300 block ${
                      activeIndex === i ? 'w-7 bg-[#C1BFB3]' : 'w-2 bg-[#211C17]/25'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-11 h-11 rounded-full bg-[#D1C7B8]/95 border border-[#444444]/15 text-[#444444] hover:bg-[#D1C7B8] cursor-pointer flex items-center justify-center shadow-xs focus:outline-none focus:ring-2 focus:ring-[#C1BFB3]"
              aria-label="Next review"
            >
              <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop View (>= md): Interactive Vertical Timeline Axis & Dynamic Popped-Out Stack */}
        <div className="hidden md:flex relative flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Left: Vertical Timeline Axis with Palmer Emblem Badge & Synchronized Step Beads */}
          <div className="flex flex-col items-center justify-between relative w-44 shrink-0 py-2 self-stretch">
            {/* Top: Artisanal Palmer Emblem */}
            <div className="flex flex-col items-center">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#C1BFB3] flex items-center justify-center shadow-lg border-2 border-white/80 p-1 transform hover:scale-105 transition-transform duration-300">
                <img
                  src="/assets/emblems/review_timeline_emblem.png"
                  alt="The Kreme Cakery Atelier Emblem"
                  className="w-full h-full rounded-full object-contain"
                />
              </div>
              <span className="font-['Cormorant_Garamond',serif] text-[11px] tracking-[0.2em] uppercase font-bold text-[#444444]/75 mt-2.5">
                Atelier Stories
              </span>
            </div>

            {/* Middle: Interactive Vertical Connecting Spine & Milestone Step Beads */}
            <div className="relative flex flex-col items-center justify-around flex-1 my-6 w-full py-4 min-h-[360px]">
              {/* Continuous vertical connecting line */}
              <div className="absolute top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#211C17]/10 via-[#C1BFB3]/70 to-[#211C17]/10" />

              {REVIEWS.map((_, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectReview(idx, true)}
                    className="relative z-10 group flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C1BFB3] rounded-full p-1"
                    aria-label={`Jump to review ${idx + 1}`}
                  >
                    <div
                      className={`rounded-full flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive
                          ? 'w-9 h-9 bg-[#D1C7B8] text-[#444444] border border-[#444444]/30 ring-4 ring-[#C1BFB3]/45 shadow-md scale-110 text-xs font-bold'
                          : 'w-6 h-6 bg-[#D1C7B8] text-[#444444]/60 border border-[#444444]/25 group-hover:border-[#444444] group-hover:text-[#444444] group-hover:scale-105 text-[10px] shadow-xs'
                      }`}
                    >
                      ✦
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom: Atelier Milestone Note */}
            <div className="text-center pt-2">
              <span className="font-['Cormorant_Garamond',serif] text-[11px] tracking-[0.16em] uppercase text-[#444444]/65 block font-semibold">
                One Year of Craft
              </span>
              <span className="text-[10px] text-[#5C5245] font-['Plus_Jakarta_Sans',sans-serif] block mt-0.5">
                Delhi NCR Patisserie
              </span>
            </div>
          </div>

          {/* Right: Review Cards Stack & Dynamic Popped-Out Focus */}
          <div className="flex-1 w-full max-w-2xl space-y-6" role="region" aria-label="Customer Reviews">
            {REVIEWS.map((review, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={review.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSelectReview(idx, true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectReview(idx, true);
                    }
                  }}
                  className={`review-bubble p-6 sm:p-7.5 cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] select-none focus:outline-none focus:ring-2 focus:ring-[#C1BFB3] rounded-xl ${
                    isActive
                      ? 'active-bubble bg-[#D1C7B8] border-2 border-[#C1BFB3] scale-[1.035] translate-x-2 sm:translate-x-3.5 opacity-100 shadow-[0_20px_45px_-10px_rgba(33,28,23,0.16)] z-20'
                      : 'bg-[#D1C7B8]/85 border border-[#C1BFB3]/30 scale-[0.98] translate-x-0 opacity-65 hover:opacity-90 hover:scale-[0.99] shadow-xs z-0'
                  }`}
                  aria-label={`Review by ${review.author}`}
                >
                  {/* Top row: 5 Stars */}
                  <div className="flex items-center gap-1 mb-3.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 transition-all duration-300 ${
                          isActive
                            ? 'fill-[#C8B9AA] stroke-[#C8B9AA] scale-105'
                            : 'fill-[#C8B9AA]/70 stroke-[#C8B9AA]/70'
                        }`}
                        viewBox="0 0 24 24"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>

                  {/* Upright Roman Serif Quote (Pure classical Garamond, zero italics) */}
                  <p
                    className={`font-['Cormorant_Garamond',serif] text-base sm:text-lg leading-relaxed mb-4 transition-all duration-300 ${
                      isActive
                        ? 'text-[#444444] font-medium'
                        : 'text-[#444444]/85 font-normal'
                    }`}
                  >
                    {review.quote}
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-3 pt-3 border-t border-[#444444]/10">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                        isActive
                          ? 'bg-[#C1BFB3] text-[#444444] border-2 border-white shadow-sm ring-2 ring-[#444444]/20 scale-105'
                          : 'bg-[#C8B9AA]/30 border border-[#444444]/20 text-[#444444]'
                      }`}
                    >
                      <svg
                        className="w-4 h-4 stroke-[#444444] fill-none transition-colors duration-300"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <div>
                      <h4
                        className={`font-['Cormorant_Garamond',serif] font-bold text-sm tracking-wider uppercase transition-colors duration-300 ${
                          isActive ? 'text-[#444444]' : 'text-[#444444]/90'
                        }`}
                      >
                        {review.author}
                      </h4>
                      <p className="text-xs text-[#5C5245] font-['Plus_Jakarta_Sans',sans-serif]">
                        {review.details}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Pagination indicator dots */}
            <div className="flex items-center justify-center gap-1.5 pt-3">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectReview(i, true)}
                  className="w-9 h-9 flex items-center justify-center cursor-pointer focus:outline-none"
                  aria-label={`Go to slide ${i + 1}`}
                >
                  <span
                    className={`h-2 rounded-full transition-all duration-400 block ${
                      activeIndex === i ? 'w-8 bg-[#C1BFB3] shadow-xs' : 'w-2 bg-[#211C17]/25 hover:bg-[#211C17]/40'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
