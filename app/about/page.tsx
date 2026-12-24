'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ParisianAtelierDivider } from '../../components/ParisianAtelierDivider';

export default function AboutPage() {
  const [activeEra, setActiveEra] = useState<'late-2025' | 'early-2026' | 'year-one' | 'future'>('late-2025');

  const eraStories = {
    'late-2025': {
      tag: 'THE BEGINNING · LATE 2025',
      heading: 'From First Test Bakes to Pure Vegetarian Pastry Craft',
      text: 'The Kreme Cakery began in late 2025 with Head Chef Bhavvya Aggarwal perfecting eggfree dessert recipes from a single oven. Refusing to compromise on lightness or flavor, every sponge, ganache, and fruit compote was crafted from scratch without eggs or animal gelatin.',
      image: '/assets/storefront-illustration.jpg',
    },
    'early-2026': {
      tag: 'DOORS OPEN · EARLY 2026',
      heading: 'Launching Our Gurugram Atelier & Chilled 2-Hour Dispatch',
      text: 'In early 2026, we opened our flagship boutique at B-234, DLF Super Mart - 1 in DLF City Phase 4, Gurugram, paired with temperature-controlled 2-hour dispatch across Delhi NCR so delicate mousses, cheesecakes, and layered gâteaux arrive pristine.',
      image: '/assets/variant4/menu_pastries.jpg',
    },
    'year-one': {
      tag: 'ONE YEAR OF DELIGHT',
      heading: 'Celebrating Year One at Our Flagship Gurugram Studio',
      text: 'Today, marking one year of The Kreme Cakery, our passionate team of pastry artisans bakes fresh daily from our DLF Phase 4 studio—crafting celebration cakes, Tres Leches, and festive gift boxes that honor pure vegetarian tradition.',
      image: '/assets/variant4/team_patisserie.jpg',
    },
    'future': {
      tag: 'THE HORIZON',
      heading: 'Expanding Seasonal Botanicals & Artisanal Desserts',
      text: 'Looking ahead into year two, our kitchen is exploring seasonal Indian harvests—Kashmiri saffron infusions, Malabar dark cocoa, and fresh orchard fruit compotes—while staying devoted to unhurried craft for every celebration.',
      image: '/assets/hero/hero_chocolate_pour.png',
    },
  };

  const currentEra = eraStories[activeEra];

  return (
    <div className="bg-[#D1C7B8] text-[#444444]">
      
      {/* ========================================================
          1. SPLIT HERO BANNER
          ======================================================== */}
      <section className="border-b border-[#444444]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-0 lg:min-h-[460px]">
          
          {/* Left: Who We Are Title Overlay on Signature TKC Patisserie Photo */}
          <div className="lg:col-span-6 relative overflow-hidden bg-[#211C17] h-64 sm:h-80 lg:h-full">
            <img
              src="/assets/hero/about_hero_patisserie.jpg"
              alt="Who we are - The Kreme Cakery Signature Cakes & Pastries"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-[#211C17]/30 flex items-center justify-center p-6 sm:p-8">
              <h1 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.20em] text-[#FAF8F5] drop-shadow-md">
                WHO WE ARE
              </h1>
            </div>
          </div>

          {/* Right: Hand-Drawn Solo Pastry Chef Outline Doodle Sketch over Slate Studio Backdrop */}
          <div
            className="lg:col-span-6 relative overflow-hidden bg-[#C0BCB6] bg-cover bg-center bg-no-repeat h-72 sm:h-96 lg:h-full flex items-center justify-center p-4 sm:p-6"
            style={{ backgroundImage: "url('/assets/hero/hero_tabletop_bg.jpg')" }}
          >
            <img
              src="/assets/illustrations/about_hero_solo_chef_doodle.png"
              alt="The Kreme Cakery Head Pastry Chef Outline Doodle Illustration"
              className="w-full h-full object-contain object-center"
            />
          </div>

        </div>
      </section>

      {/* ========================================================
          2. OUR MISSION CARD (Soft Ecru Surface)
          ======================================================== */}
      <section className="bg-[#D1C7B8] py-14 sm:py-24 px-4 sm:px-12 text-center border-b border-[#444444]/10">
        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.18em] text-[#444444]">
            OUR MISSION
          </h2>

          <p className="font-['EB_Garamond',serif] text-lg sm:text-2xl italic text-[#444444] leading-relaxed font-normal max-w-2xl mx-auto">
            "The Kreme Cakery started as a humble dream—to make beautiful cakes with uncompromising ingredients and technique. We are here to make cakes that are rooted in craft and bold in flavour."
          </p>

          {/* Center Artisan Mission Emblem */}
          <div className="pt-2 sm:pt-4 flex justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D1C7B8] border-2 border-[#C1BFB3] flex items-center justify-center p-1 shadow-md transform hover:scale-105 transition-transform duration-300">
              <img
                src="/assets/emblems/about_mission_emblem.png"
                alt="The Kreme Cakery Artisan Mission Crest"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. OUR CRAFT & OUR INGREDIENTS
          ======================================================== */}
      <section className="py-14 sm:py-24 px-4 sm:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-16 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.18em] text-[#444444]">
              OUR CRAFT
            </h2>

            <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#5C5245] leading-relaxed font-normal">
              We take technique seriously. Each layer, glaze, and texture is deliberate. Our wonderful bakers work with precision and patience, balancing rigor and creativity with each bake. The result is pastry that is modern yet timeless—beloved for its style and quality.
            </p>

            <div className="pt-2">
              <Link
                href="/order"
                className="btn-miam-rose min-h-[44px] inline-flex items-center"
              >
                <span>EXPLORE ATELIER STORE</span>
                <svg className="w-4 h-4 stroke-current fill-none transition-transform group-hover:translate-x-0.5 ml-1" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Cake Platter Photo */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#444444]/15 shadow-xl">
            <img
              src="/assets/menu/chocolate-tres-leches.jpg"
              alt="Our Craft - Slow-Soaked Tres Leches & Pure Vegetarian Patisserie Artistry"
              className="w-full h-auto object-cover transform hover:scale-102 transition-transform duration-500"
            />
          </div>

        </div>
      </section>

      {/* Parisian Atelier Divider Ribbon */}
      <ParisianAtelierDivider />

      {/* ========================================================
          4. INTERACTIVE JOURNEY TIMELINE TABS (Soft Ecru Surface)
          ======================================================== */}
      <section className="bg-[#D1C7B8] py-14 sm:py-24 px-4 sm:px-12 border-b border-[#444444]/10">
        <div className="max-w-6xl mx-auto">
          
          {/* Timeline Year Tabs */}
          <div className="flex items-center gap-6 sm:gap-14 border-b border-[#444444]/20 pb-3 sm:pb-4 mb-8 sm:mb-12 overflow-x-auto scrollbar-none font-['Cormorant_Garamond',serif]" role="tablist" aria-label="Atelier historical eras">
            {(['late-2025', 'early-2026', 'year-one', 'future'] as const).map((era) => {
              const isSelected = activeEra === era;
              const label =
                era === 'late-2025'
                  ? 'Late 2025'
                  : era === 'early-2026'
                  ? 'Early 2026'
                  : era === 'year-one'
                  ? 'Year One'
                  : 'The Future';
              return (
                <button
                  key={era}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveEra(era)}
                  className={`text-xl sm:text-3xl font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer relative pb-2 min-h-[44px] inline-flex items-center ${
                    isSelected
                      ? 'text-[#444444] font-bold after:absolute after:bottom-[-17px] after:left-0 after:right-0 after:h-[2px] after:bg-[#444444]'
                      : 'text-[#5C5245] hover:text-[#444444]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Active Era Story Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center" role="tabpanel" aria-label={`Story for ${currentEra.heading}`}>
            
            {/* Story Text */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs sm:text-sm font-['Cormorant_Garamond',serif] uppercase tracking-[0.22em] font-bold text-[#5C5245] block mb-2">
                {currentEra.tag}
              </span>
              <h3 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-[0.16em] text-[#444444] leading-snug">
                {currentEra.heading}
              </h3>

              <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#5C5245] leading-relaxed font-normal">
                {currentEra.text}
              </p>
            </div>

            {/* Era Image */}
            <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#444444]/15 shadow-xl max-h-[380px]">
              <img
                src={currentEra.image}
                alt={currentEra.heading}
                className="w-full h-full object-cover object-center"
              />
            </div>

          </div>

        </div>
      </section>

      {/* Bottom Parisian Atelier Divider Ribbon */}
      <ParisianAtelierDivider />

    </div>
  );
}
