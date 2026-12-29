'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PRODUCTS } from '../data/inventory';
import { ReviewTimeline } from '../components/ReviewTimeline';

const HERO_IMAGE = {
  desktopSrc: '/assets/hero/tkc_main_photo_hd.jpg',
  mobileSrc: '/assets/hero/tkc_main_photo_mobile.jpg',
  alt: 'The Kreme Cakery spread of handcrafted pure vegetarian cakes and desserts',
};

const MIAM_MENU_CARDS = [
  {
    id: 'celebration-cakes',
    title: 'CELEBRATION CAKES',
    subtitle: 'Centerpieces crafted 100% pure veg',
    image: '/assets/menu/german-black-forest-cake.jpg',
    link: '/order?category=Cakes',
  },
  {
    id: 'strawberry-menu',
    title: 'STRAWBERRY MENU',
    subtitle: 'Charlotte, Chocolate Strawberry & Tubs',
    image: '/assets/menu/strawberry-charlotte-cake.jpg',
    link: '/order?category=Strawberry',
  },
  {
    id: 'artisanal-pastries',
    title: 'ARTISANAL CREATIONS',
    subtitle: 'Hazelnut, Blueberry & Tiramisu solo cakes',
    image: '/assets/menu/chocolate-blueberry-cake.jpg',
    link: '/order?category=Pastries',
  },
  {
    id: 'tres-leches',
    title: 'TRES LECHES',
    subtitle: 'Strawberry, Rose, Chocolate, Coffee & Vanilla',
    image: '/assets/menu/strawberry-tres-leches.jpg',
    link: '/order?category=Tresleches',
  },
  {
    id: 'mousse-puddings',
    title: 'MOUSSE & PUDDINGS',
    subtitle: 'Matilda Tubs, Nutella, Banoffee & Tiramisu',
    image: '/assets/menu/matilda-tub.jpg',
    link: '/order?category=Mousse%20%26%20Pudding',
  },
  {
    id: 'cheese-cakes',
    title: 'CHEESECAKES',
    subtitle: 'Salted Caramel & Strawberry Cream Cheese',
    image: '/assets/menu/salted-caramel-cheesecake.jpg',
    link: '/order?category=cheese-cakes',
  },
  {
    id: 'swiss-rolls',
    title: 'SWISS ROLLS',
    subtitle: 'Vanilla and Strawberry & Chocolate and Strawberry',
    image: '/assets/menu/vanilla-berry-swiss-roll.jpg',
    link: '/order?category=swiss-rolls',
  },
  {
    id: 'buttercakes-coffee',
    title: 'TEA CAKES',
    subtitle: 'Intense chocolate & chocochip butter loaves',
    image: '/assets/menu/intense-chocolate-cake.jpg',
    link: '/order?category=Buttercake',
  },
];

const FEATURED_PRODUCT_IDS = [
  'cake-hazelnut-dark',
  'cake-german-black-forest',
  'tres-strawberry',
  'mousse-nutella-cheesecake',
];

export default function HomePage() {
  const router = useRouter();
  const [orderClicked, setOrderClicked] = useState(false);
  const menuScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const bestsellers = FEATURED_PRODUCT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  const updateMenuScrollState = () => {
    const el = menuScrollRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateMenuScrollState();
    window.addEventListener('resize', updateMenuScrollState);
    return () => window.removeEventListener('resize', updateMenuScrollState);
  }, []);

  const scrollMenuRow = (dir: 'prev' | 'next') => {
    const el = menuScrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.65, 280);
    el.scrollBy({
      left: dir === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className="bg-[#D1C7B8] text-[#444444] overflow-hidden landing-theme-swap">
      
      {/* ========================================================
          1. MIAM 50/50 SPLIT HERO SECTION (Tony Taupe #C8B9AA + Crisp Dark Ink)
          ======================================================== */}
      <section className="relative w-full border-b border-[#444444]/12 bg-[#C8B9AA]">
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-0 md:min-h-[500px] lg:min-h-[650px]">
          
          {/* Left Hero Panel (Order 2 on mobile, Order 1 on desktop) */}
          <div className="md:col-span-5 order-2 md:order-1 min-w-0 flex flex-col justify-center items-center text-center p-6 py-10 sm:p-10 md:p-6 lg:p-10 xl:p-16 space-y-4 sm:space-y-5 lg:space-y-6">
            <h1 className="font-['Cormorant_Garamond',serif] text-[21px] sm:text-3xl md:text-[23px] lg:text-[32px] xl:text-5xl font-normal text-[#444444] tracking-[0.12em] sm:tracking-[0.14em] xl:tracking-[0.18em] uppercase leading-tight max-w-md w-full">
              ONE YEAR OF BEING A PART OF YOUR CELEBRATIONS!
            </h1>

            <p className="font-['EB_Garamond',serif] text-base sm:text-lg italic text-[#525252] max-w-sm leading-relaxed font-normal">
              Handcrafted pure vegetarian Cakes &amp; Desserts delivered across Gurugram &amp; Delhi NCR.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setOrderClicked(true);
                  router.push('/order');
                }}
                aria-pressed={orderClicked}
                className={`btn-miam-rect min-h-[44px] ${
                  orderClicked
                    ? '!bg-[#D1C7B8] !border-[#444444]'
                    : '!bg-[#FAF8F5] hover:!bg-[#D1C7B8] active:!bg-[#D1C7B8] focus:!bg-[#D1C7B8] !border-[#444444]/25'
                }`}
              >
                ORDER NOW
              </button>
            </div>
          </div>

          {/* Right Hero Image Panel (Order 1 on mobile, Order 2 on desktop) */}
          <div className="md:col-span-7 order-1 md:order-2 relative aspect-[3/4] md:aspect-auto md:h-full md:min-h-[500px] lg:min-h-[650px] overflow-hidden bg-[#C1BFB3]">
            <picture className="block w-full h-full">
              <source media="(min-width: 768px)" srcSet={HERO_IMAGE.desktopSrc} />
              <img
                src={HERO_IMAGE.mobileSrc}
                alt={HERO_IMAGE.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                loading="eager"
                fetchPriority="high"
              />
            </picture>
            <div className="hidden md:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#C8B9AA]/35 to-transparent pointer-events-none" />
          </div>

        </div>
      </section>

      {/* ========================================================
          2. OUR MENU: SINGLE-ROW HORIZONTAL EDITORIAL CAROUSEL
          ======================================================== */}
      <section className="py-12 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="mb-8 sm:mb-12 flex items-center justify-between gap-4">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl font-bold uppercase tracking-[0.16em] text-[#444444]">
            OUR MENU
          </h2>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollMenuRow('prev')}
              disabled={!canScrollPrev}
              aria-label="Scroll menu left"
              className={`w-10 h-10 rounded-full border border-[#444444]/25 flex items-center justify-center transition-all ${
                canScrollPrev
                  ? 'bg-[#FAF8F5] text-[#444444] hover:bg-[#C8B9AA] cursor-pointer shadow-xs'
                  : 'bg-[#D1C7B8]/50 text-[#444444]/35 cursor-default'
              }`}
            >
              <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollMenuRow('next')}
              disabled={!canScrollNext}
              aria-label="Scroll menu right"
              className={`w-10 h-10 rounded-full border border-[#444444]/25 flex items-center justify-center transition-all ${
                canScrollNext
                  ? 'bg-[#FAF8F5] text-[#444444] hover:bg-[#C8B9AA] cursor-pointer shadow-xs'
                  : 'bg-[#D1C7B8]/50 text-[#444444]/35 cursor-default'
              }`}
            >
              <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={menuScrollRef}
          onScroll={updateMenuScrollState}
          className="flex flex-nowrap gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-none scroll-smooth -mx-4 px-4 sm:-mx-8 sm:px-8 md:mx-0 md:px-0"
        >
          {MIAM_MENU_CARDS.map((cat) => (
            <Link
              key={cat.id}
              href={cat.link}
              className="group flex flex-col items-start cursor-pointer shrink-0 w-[56vw] max-w-[220px] md:w-[190px] lg:w-[196px] md:max-w-none snap-start"
            >
              <div className="w-full aspect-[4/5] overflow-hidden bg-[#C1BFB3] mb-3 relative">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-[#211C17]/5 group-hover:bg-transparent transition-colors pointer-events-none" />
              </div>
              <h3 className="font-['Cormorant_Garamond',serif] text-base sm:text-xl font-bold tracking-[0.08em] uppercase text-[#444444] group-hover:text-[#6E5F51] transition-colors leading-snug">
                {cat.title}
              </h3>
              <p className="font-['EB_Garamond',serif] text-xs text-[#5C5245] line-clamp-1 mt-0.5 hidden sm:block">
                {cat.subtitle}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ========================================================
          3. 3 PILLARS + 4. ATELIER SPOTLIGHT (Hero Tabletop Studio Background)
          ======================================================== */}
      <div
        className="relative bg-[#C0BCB6] bg-cover bg-center bg-no-repeat border-y border-[#444444]/12"
        style={{ backgroundImage: "url('/assets/hero/hero_tabletop_bg.jpg')" }}
      >
        <section className="py-14 sm:py-20 px-4 sm:px-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-14 text-center">
            
            {/* Pillar 1 */}
            <div className="flex flex-col items-center space-y-3 sm:space-y-4">
              <div className="w-52 h-52 sm:w-60 sm:h-60 lg:w-64 lg:h-64 flex items-center justify-center transition-transform hover:scale-105 duration-200">
                <img
                  src="/assets/illustrations/pillar_ingredient_sketch.png"
                  alt="Pure Natural Ingredients Outline Sketch"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                  <h3 className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold tracking-[0.18em] uppercase text-[#444444] mb-1.5">
                  FINEST INGREDIENTS
                </h3>
                <p className="font-['EB_Garamond',serif] text-sm sm:text-base italic text-[#525252] max-w-xs leading-relaxed">
                  Crafted with premium-quality ingredients.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col items-center space-y-3 sm:space-y-4">
              <div className="w-52 h-52 sm:w-60 sm:h-60 lg:w-64 lg:h-64 flex items-center justify-center transition-transform hover:scale-105 duration-200">
                <img
                  src="/assets/illustrations/pillar_family_sketch.png"
                  alt="Heritage Recipe Ledger and Fountain Pen Outline Sketch"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold tracking-[0.18em] uppercase text-[#444444] mb-1.5">
                  HERITAGE
                </h3>
                <p className="font-['EB_Garamond',serif] text-sm sm:text-base italic text-[#525252] max-w-xs leading-relaxed">
                  Independently Built &amp; Passionately Crafted.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col items-center space-y-3 sm:space-y-4">
              <div className="w-52 h-52 sm:w-60 sm:h-60 lg:w-64 lg:h-64 flex items-center justify-center transition-transform hover:scale-105 duration-200">
                <img
                  src="/assets/illustrations/pillar_craft_sketch.png"
                  alt="Placing Edible Gold Foil on Handcrafted Cake Outline Sketch"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold tracking-[0.18em] uppercase text-[#444444] mb-1.5">
                  EXQUISITELY CRAFTED
                </h3>
                <p className="font-['EB_Garamond',serif] text-sm sm:text-base italic text-[#525252] max-w-xs leading-relaxed">
                  Handcrafted from scratch - 100% eggfree and gelatin-free crafts.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. ATELIER SPOTLIGHT · INSIDE OUR KITCHEN (Two Flanking Loops + Centered Statement) */}
      <section className="relative w-full overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-0 lg:min-h-[540px] xl:min-h-[600px]">
          
          {/* Left: Simmering Red Raspberries Film */}
          <div className="lg:col-span-3 xl:col-span-4 relative h-[320px] sm:h-[400px] lg:h-full overflow-hidden bg-[#B5B1AB]">
            <video
              src="/assets/hero/tkc_craft_raspberries.mp4"
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              preload="auto"
              aria-hidden="true"
              className="w-full h-full object-cover object-center pointer-events-none select-none"
            />
            <div className="hidden lg:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#B5B1AB]/40 to-transparent pointer-events-none" />
          </div>

          {/* Center: Craft Statement */}
          <div className="lg:col-span-6 xl:col-span-4 flex flex-col justify-center items-center text-center text-[#444444] px-6 py-12 sm:px-10 lg:px-8 xl:px-10 space-y-5">
            <span className="inline-block font-['Cormorant_Garamond',serif] text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#444444]">
              INSIDE OUR GURUGRAM ATELIER
            </span>

            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl xl:text-4xl italic font-semibold leading-tight text-[#444444] max-w-xl">
              Atelier Kreme is a quiet devotion to pure vegetarian craftsmanship. An expression of artisanal excellence.
            </h2>

            <p className="font-['EB_Garamond',serif] text-sm sm:text-base xl:text-lg text-[#525252] max-w-md leading-relaxed font-normal">
              Slow-simmered in-house compotes, pure belgian chocolate, french chantilly to hand-placed gold leaf, every cake is handcrafted and made to perfection and to your doorstep.
            </p>
          </div>

          {/* Right: Cake Preparation Film (Piping, Smoothing, Gold Leaf & Boxing) */}
          <div className="lg:col-span-3 xl:col-span-4 relative h-[340px] sm:h-[420px] lg:h-full overflow-hidden bg-[#B5B1AB]">
            <video
              src="/assets/hero/tkc_craft_prep.mp4"
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              preload="auto"
              aria-hidden="true"
              className="w-full h-full object-cover object-center pointer-events-none select-none"
            />
            <div className="hidden lg:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#B5B1AB]/40 to-transparent pointer-events-none" />
          </div>

        </div>
      </section>
      </div>

      {/* ========================================================
          5. BESTSELLERS SHOWCASE SECTION (Clean Editorial Cards)
          ======================================================== */}
      <section id="bestsellers" className="py-12 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto">
        <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl font-bold uppercase tracking-[0.16em] text-[#444444] mb-6 sm:mb-8 text-left">
          BESTSELLERS
        </h2>

        <div className="flex md:grid md:grid-cols-4 gap-3.5 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none scrollbar-none -mx-4 px-4 sm:-mx-8 sm:px-8 md:mx-0 md:px-0">
          {bestsellers.map((product) => (
            <Link
              key={product.id}
              href={`/order?product=${product.id}`}
              className="group block shrink-0 w-[62vw] max-w-[260px] md:w-auto md:max-w-none md:shrink snap-start"
            >
              <div className="w-full aspect-[4/5] overflow-hidden bg-[#C9BFAE] mb-2.5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
              </div>
              <h3 className="font-['Cormorant_Garamond',serif] text-lg sm:text-2xl font-bold uppercase tracking-[0.06em] text-[#444444] group-hover:text-[#5C5245] transition-colors leading-snug line-clamp-2">
                {product.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* ========================================================
          6. FOUNDER STORY INTRO SECTION
          ======================================================== */}
      <section className="py-14 sm:py-24 px-4 sm:px-12 max-w-4xl mx-auto border-t border-[#444444]/10">
        <div className="space-y-4 sm:space-y-6 text-left">
          <h2 className="font-['Cormorant_Garamond',serif] text-xl sm:text-3xl lg:text-4xl font-bold tracking-[0.14em] uppercase text-[#2E2924] leading-snug">
            HI! I’M BHAVVYA AGGARWAL, FOUNDER OF THE KREME CAKERY.
          </h2>

          <p className="font-['EB_Garamond',serif] text-sm sm:text-lg text-[#5C5245] leading-relaxed font-normal">
            One remarkable year of choosing authentic craft over convention, crafting 100% vegetarian creations with unhurried precision. The Kreme Cakery began in 2026 with a focused vision and a heartfelt determination to elevate 100% pure vegetarian desserts.
          </p>

          <p className="font-['EB_Garamond',serif] text-sm sm:text-lg text-[#5C5245] leading-relaxed font-normal">
            As we celebrate one full year of The Kreme Cakery, we remain proudly independent, hands-on, and rooted in honest ingredients. Thank you for welcoming our artisanal boxes onto your celebration tables throughout our very first year. Our sweetest chapters are still ahead.
          </p>

          <div className="pt-3 sm:pt-4 space-y-1">
            <div className="font-['Alex_Brush',cursive] text-4xl sm:text-5xl text-[#444444] tracking-wide select-none">
              Bhavvya Aggarwal
            </div>
            <div className="text-[11px] sm:text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#5C5245]">
              Founder &amp; Chef · The Kreme Cakery
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. INTERACTIVE TESTIMONIALS TIMELINE (Tony Taupe #C8B9AA)
          ======================================================== */}
      <ReviewTimeline />

    </div>
  );
}
