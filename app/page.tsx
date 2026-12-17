'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PRODUCTS } from '../data/inventory';
import { ProductCard } from '../components/ProductCard';
import { ReviewTimeline } from '../components/ReviewTimeline';
import { ParisianAtelierDivider } from '../components/ParisianAtelierDivider';

const HERO_IMAGE = {
  src: '/assets/hero/tkc_main_photo_hd.jpg',
  alt: 'The Kreme Cakery spread of handcrafted pure vegetarian cakes, pastries, and tres leches',
};

const MIAM_MENU_CARDS = [
  {
    id: 'holiday-hampers',
    title: 'CHRISTMAS & NEW YEAR',
    subtitle: 'Curated holiday menu & winter favorites',
    image: '/assets/festive/christmas_hamper_hero.jpg',
    link: '/store?category=Festive',
  },
  {
    id: 'celebration-cakes',
    title: 'CELEBRATION CAKES',
    subtitle: 'Centerpieces crafted 100% pure veg',
    image: '/assets/menu/hazelnut-dark-chocolate-cake.jpg',
    link: '/store?category=Cakes',
  },
  {
    id: 'artisanal-pastries',
    title: 'ARTISANAL PASTRIES',
    subtitle: 'Biscoff, Blueberry & Truffle slices',
    image: '/assets/menu/chocolate-biscoff-pastry.jpg',
    link: '/store?category=Pastries',
  },
  {
    id: 'tres-leches',
    title: 'TRES LECHES',
    subtitle: 'Rose, Chocolate, Coffee & Vanilla',
    image: '/assets/menu/rose-tres-leches.jpg',
    link: '/store?category=Tresleches',
  },
  {
    id: 'mousse-puddings',
    title: 'MOUSSE & PUDDINGS',
    subtitle: 'Nutella Cheesecake, Banoffee & Tiramisu',
    image: '/assets/menu/nutella-cheesecake-mousse.jpg',
    link: '/store?category=Mousse%20%26%20Pudding',
  },
  {
    id: 'buttercakes-coffee',
    title: 'BUTTERCAKES & COFFEE',
    subtitle: 'Chocochip loaves, Brioche & Cold Brews',
    image: '/assets/menu/chocochip-butter-cake.jpg',
    link: '/store?category=Buttercake',
  },
];

export default function HomePage() {
  const router = useRouter();
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);

  const menuTrackRef = useRef<HTMLDivElement>(null);
  const menuCardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const menuScrollRafRef = useRef<number | null>(null);
  const [activeMenuIndex, setActiveMenuIndex] = useState(0);

  useEffect(() => {
    return () => {
      if (menuScrollRafRef.current !== null) {
        cancelAnimationFrame(menuScrollRafRef.current);
      }
    };
  }, []);

  const handleMenuScroll = () => {
    const container = menuTrackRef.current;
    if (!container) return;

    if (menuScrollRafRef.current !== null) {
      cancelAnimationFrame(menuScrollRafRef.current);
    }

    menuScrollRafRef.current = requestAnimationFrame(() => {
      const center = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      menuCardRefs.current.forEach((cardEl, idx) => {
        if (!cardEl) return;
        const cardCenter = cardEl.offsetLeft + cardEl.offsetWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = idx;
        }
      });

      setActiveMenuIndex((prev) => (prev === closestIdx ? prev : closestIdx));
    });
  };

  const scrollToMenuCard = (idx: number) => {
    const container = menuTrackRef.current;
    const cardEl = menuCardRefs.current[idx];
    if (!container || !cardEl) return;

    const targetLeft = cardEl.offsetLeft - (container.clientWidth - cardEl.offsetWidth) / 2;
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F8F6F0] text-[#211C17] overflow-hidden landing-theme-swap">
      
      {/* ========================================================
          1. MIAM 50/50 SPLIT HERO SECTION (Tony Taupe #BBAA9A + Crisp Dark Ink)
          ======================================================== */}
      <section className="relative w-full border-b border-[#211C17]/12 bg-[#BBAA9A]">
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-0 md:min-h-[500px] lg:min-h-[650px]">
          
          {/* Left Hero Panel (Order 2 on mobile, Order 1 on desktop) */}
          <div className="md:col-span-5 order-2 md:order-1 flex flex-col justify-center items-center text-center p-6 py-10 sm:p-10 md:p-8 lg:p-16 space-y-4 sm:space-y-5 lg:space-y-6">
            <h1 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-normal text-[#211C17] tracking-[0.14em] sm:tracking-[0.18em] uppercase leading-tight max-w-md">
              ONE YEAR OF BEING A PART OF YOUR CELEBRATIONS!
            </h1>

            <p className="font-['EB_Garamond',serif] text-base sm:text-lg italic text-[#3E352C] max-w-sm leading-relaxed font-normal">
              Handcrafted pure vegetarian cakes, pastries &amp; desserts delivered chilled across Delhi NCR.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => router.push('/store')}
                className="btn-miam-rect min-h-[44px]"
              >
                ORDER NOW
              </button>
            </div>
          </div>

          {/* Right Hero Image Panel (Order 1 on mobile, Order 2 on desktop) */}
          <div className="md:col-span-7 order-1 md:order-2 relative h-[280px] sm:h-[380px] md:h-full md:min-h-[500px] lg:min-h-[650px] overflow-hidden bg-[#B8B6A9]">
            <img
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              loading="eager"
              fetchPriority="high"
            />
            <div className="hidden md:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#BBAA9A]/35 to-transparent pointer-events-none" />
          </div>

        </div>
      </section>

      {/* ========================================================
          2. OUR MENU — MIAM 6-CARD EDITORIAL PORTRAIT GRID
          ======================================================== */}
      <section className="py-12 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-12 border-b border-[#211C17]/15 pb-4">
          <div>
            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-bold uppercase tracking-[0.18em] text-[#211C17]">
              OUR MENU
            </h2>
            <p className="text-sm sm:text-base text-[#5C5245] font-['EB_Garamond',serif] italic mt-1">
              Explore 100% pure vegetarian French creations baked fresh daily in Gurugram
            </p>
          </div>
          <Link
            href="/store"
            className="text-xs sm:text-sm font-['Cormorant_Garamond',serif] tracking-[0.18em] uppercase font-bold text-[#211C17] hover:text-[#6E5F51] flex items-center gap-1.5 shrink-0 py-1.5"
          >
            <span>VIEW ALL</span>
            <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div
          ref={menuTrackRef}
          onScroll={handleMenuScroll}
          className="flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-5 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none scrollbar-none -mx-4 sm:-mx-8 md:mx-0 px-[max(18vw,calc(50%-130px))] md:px-0 py-5 md:py-0"
        >
          {MIAM_MENU_CARDS.map((cat, idx) => {
            const isFocused = idx === activeMenuIndex;

            return (
              <Link
                key={cat.id}
                ref={(el) => {
                  menuCardRefs.current[idx] = el;
                }}
                href={cat.link}
                onClick={(e) => {
                  if (typeof window !== 'undefined' && window.innerWidth < 768 && !isFocused) {
                    e.preventDefault();
                    scrollToMenuCard(idx);
                  }
                }}
                className={`group flex flex-col items-start cursor-pointer shrink-0 w-[64vw] max-w-[260px] snap-center md:w-auto md:max-w-none md:shrink transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isFocused
                    ? 'scale-[1.05] -translate-y-1.5 opacity-100 z-10'
                    : 'scale-[0.91] translate-y-1 opacity-65 z-0'
                } md:scale-100 md:translate-y-0 md:opacity-100 md:z-auto`}
              >
                <div
                  className={`w-full aspect-[4/5] rounded-xs overflow-hidden bg-[#B8B6A9] mb-3 relative border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isFocused
                      ? 'border-[#211C17]/45 shadow-[0_16px_32px_-8px_rgba(33,28,23,0.20)]'
                      : 'border-[#211C17]/15 shadow-xs'
                  } md:border-[#211C17]/15 md:shadow-xs md:group-hover:border-[#211C17]/50`}
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isFocused ? 'scale-[1.03]' : 'scale-100'
                    } md:scale-100 md:group-hover:scale-105`}
                    loading="eager"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-500 pointer-events-none ${
                      isFocused ? 'bg-transparent' : 'bg-[#211C17]/10'
                    } md:bg-[#211C17]/5 md:group-hover:bg-transparent`}
                  />
                </div>
                <h3 className="font-['Cormorant_Garamond',serif] text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-[#211C17] group-hover:text-[#6E5F51] transition-colors leading-snug">
                  {cat.title}
                </h3>
                <p
                  className={`font-['EB_Garamond',serif] text-xs text-[#5C5245] line-clamp-1 mt-0.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isFocused
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 -translate-y-0.5'
                  } md:opacity-100 md:translate-y-0`}
                >
                  {cat.subtitle}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <Link
            href="/store"
            className="btn-miam-rect min-h-[44px] inline-flex items-center"
          >
            DISCOVER ALL CREATIONS
          </Link>
        </div>
      </section>

      {/* ========================================================
          3. 3 PILLARS / VALUES SECTION (Mindful Gray #B8B6A9 Band)
          ======================================================== */}
      <section className="bg-[#B8B6A9] py-14 sm:py-20 px-4 sm:px-12 border-y border-[#211C17]/12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-14 text-center">
            
            {/* Pillar 1 */}
            <div className="flex flex-col items-center space-y-3 sm:space-y-4">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#FAF8F5] border-2 border-[#211C17]/15 p-3.5 sm:p-4 flex items-center justify-center shadow-sm transition-transform hover:scale-105 duration-200 overflow-hidden">
                <img
                  src="/assets/illustrations/pillar_ingredient_sketch.png"
                  alt="Pure Natural Ingredients French Outline Sketch"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold tracking-[0.18em] uppercase text-[#211C17] mb-1.5">
                  PURE INGREDIENTS
                </h3>
                <p className="font-['EB_Garamond',serif] text-sm sm:text-base italic text-[#3E352C] max-w-xs leading-relaxed">
                  Pure seasonal fruits, roasted Piedmont hazelnuts &amp; 54% Belgian couverture chocolate.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col items-center space-y-3 sm:space-y-4">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#FAF8F5] border-2 border-[#211C17]/15 p-3.5 sm:p-4 flex items-center justify-center shadow-sm transition-transform hover:scale-105 duration-200 overflow-hidden">
                <img
                  src="/assets/illustrations/pillar_family_sketch.png"
                  alt="Family Heritage & Bespoke Care French Outline Sketch"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold tracking-[0.18em] uppercase text-[#211C17] mb-1.5">
                  FAMILY HERITAGE
                </h3>
                <p className="font-['EB_Garamond',serif] text-sm sm:text-base italic text-[#3E352C] max-w-xs leading-relaxed">
                  Proudly independent, self-funded, and baked fresh daily in DLF Phase 4, Gurugram.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col items-center space-y-3 sm:space-y-4">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#FAF8F5] border-2 border-[#211C17]/15 p-3.5 sm:p-4 flex items-center justify-center shadow-sm transition-transform hover:scale-105 duration-200 overflow-hidden">
                <img
                  src="/assets/illustrations/pillar_craft_sketch.png"
                  alt="French Pastry Artistry Outline Sketch"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold tracking-[0.18em] uppercase text-[#211C17] mb-1.5">
                  FRENCH ARTISTRY
                </h3>
                <p className="font-['EB_Garamond',serif] text-sm sm:text-base italic text-[#3E352C] max-w-xs leading-relaxed">
                  Classical French patisserie perfected 100% eggless and gelatin-free for modern celebrations.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          4. ATELIER SPOTLIGHT · INSIDE OUR KITCHEN (Edge-to-Edge Muted Loop Reel)
          ======================================================== */}
      <section className="relative w-full bg-[#BBAA9A] border-y border-[#211C17]/15 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-0 md:min-h-[540px] lg:min-h-[620px]">
          
          {/* Left: Edge-to-Edge Seamless Atelier Kitchen Film (Muted, Auto-Loop, Zero Controls) */}
          <div className="md:col-span-5 lg:col-span-5 relative h-[460px] sm:h-[540px] md:h-full overflow-hidden bg-[#B8B6A9]">
            <video
              src="/assets/hero/tkc_craft_reel.mp4"
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              preload="auto"
              aria-hidden="true"
              className="w-full h-full object-cover object-center pointer-events-none select-none"
            />
            <div className="hidden md:block absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#BBAA9A]/35 to-transparent pointer-events-none" />
          </div>

          {/* Right: Craft Statement & Direct Store / Studio CTAs */}
          <div className="md:col-span-7 lg:col-span-7 flex flex-col justify-center items-center md:items-start text-center md:text-left text-[#211C17] p-8 py-12 sm:p-12 lg:p-20 space-y-5 sm:space-y-6">
            <span className="inline-block font-['Cormorant_Garamond',serif] text-xs font-bold uppercase tracking-[0.24em] text-[#211C17] bg-[#FAF8F5]/65 border border-[#211C17]/20 px-3.5 py-1 rounded-full">
              INSIDE OUR GURUGRAM ATELIER
            </span>

            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl italic font-semibold leading-tight text-[#211C17] max-w-2xl">
              Atelier Kreme is a quiet devotion to pure vegetarian craftsmanship and honest French pastry.
            </h2>

            <p className="font-['EB_Garamond',serif] text-sm sm:text-lg text-[#3E352C] max-w-xl leading-relaxed font-normal">
              From slow-simmered berry compotes and velvety whipped cream rings to hand-placed 24K gold leaf, every cake leaves our Gurugram kitchen fresh and 100% eggless.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                type="button"
                onClick={() => router.push('/store?filter=bestseller')}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 sm:px-8 sm:py-3.5 bg-[#211C17] hover:bg-[#3E352C] text-[#FAF8F5] border border-[#211C17] font-['Cormorant_Garamond',serif] text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] shadow-[0_4px_16px_rgba(33,28,23,0.14)] hover:-translate-y-[1.5px] hover:shadow-[0_8px_20px_rgba(33,28,23,0.22)] transition-all duration-250 cursor-pointer"
              >
                SHOP BESTSELLERS
              </button>
              <button
                type="button"
                onClick={() => router.push('/custom-cakes')}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 sm:px-8 sm:py-3.5 bg-[#211C17] hover:bg-[#3E352C] text-[#FAF8F5] border border-[#211C17] font-['Cormorant_Garamond',serif] text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] shadow-[0_4px_16px_rgba(33,28,23,0.14)] hover:-translate-y-[1.5px] hover:shadow-[0_8px_20px_rgba(33,28,23,0.22)] transition-all duration-250 cursor-pointer"
              >
                CUSTOM CAKE STUDIO
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          5. BESTSELLERS SHOWCASE SECTION
          ======================================================== */}
      <section id="bestsellers" className="py-14 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl font-bold uppercase tracking-[0.22em] text-[#211C17] mb-2">
            BESTSELLERS
          </h2>
          <p className="font-['Cormorant_Garamond',serif] text-base sm:text-lg italic text-[#5C5245] font-medium">
            The most beloved patisserie creations ordered repeatedly across Delhi NCR
          </p>
        </div>

        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <Link
            href="/store"
            className="btn-miam-rect min-h-[44px] inline-flex items-center"
          >
            DISCOVER ALL CREATIONS
          </Link>
        </div>
      </section>

      {/* ========================================================
          6. INTERACTIVE TESTIMONIALS TIMELINE (Tony Taupe #BBAA9A)
          ======================================================== */}
      <ReviewTimeline />

      {/* ========================================================
          7. SIGNATURE PARISIAN ATELIER DIVIDER
          ======================================================== */}
      <ParisianAtelierDivider />

      {/* ========================================================
          8. FOUNDER STORY INTRO SECTION
          ======================================================== */}
      <section className="py-14 sm:py-24 px-4 sm:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
          
          <div className="md:col-span-5 flex justify-center">
            <div className="relative max-w-[240px] sm:max-w-xs p-4 sm:p-6 rounded-full bg-[#B8B6A9] border-2 border-[#211C17]/15 shadow-lg flex items-center justify-center overflow-hidden">
              <img
                src="/assets/illustrations/founder_sketch.png"
                alt="Bhavvya Aggarwal, Founder & Head Chef of The Kreme Cakery"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-4 sm:space-y-6 text-left">
            <h2 className="font-['Cormorant_Garamond',serif] text-xl sm:text-3xl lg:text-4xl font-normal tracking-[0.14em] uppercase text-[#211C17] leading-snug">
              HI! I’M BHAVVYA AGGARWAL, FOUNDER OF THE KREME CAKERY!
            </h2>

            <p className="font-['EB_Garamond',serif] text-sm sm:text-lg text-[#5C5245] leading-relaxed font-normal">
              The Kreme Cakery began in late 2025 with a single deck oven, an obsession with pure ingredients, and a refusal to cut corners. When Gurugram celebrations wanted lighter, 100% vegetarian desserts without heavy fondant or artificial shortcuts, we began crafting multi-layered cakes, Tres Leches, and pastries completely eggless from scratch.
            </p>

            <p className="font-['EB_Garamond',serif] text-sm sm:text-lg text-[#5C5245] leading-relaxed font-normal">
              One remarkable year later, our flagship boutique at DLF Super Mart - 1 in DLF City Phase 4, Gurugram serves celebrations across Delhi NCR with the same unhurried precision and your favorite keepsake boxes.
            </p>

            <div className="pt-2">
              <Link
                href="/founders-note"
                className="btn-miam-rect min-h-[44px] inline-flex items-center"
              >
                READ MORE HERE
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
