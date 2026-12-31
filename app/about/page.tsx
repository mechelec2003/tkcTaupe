'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AboutPage() {
  const [activeEra, setActiveEra] = useState<'year-one' | 'future'>('year-one');

  const eraStories: Record<
    'year-one' | 'future',
    {
      tag: string;
      heading: string;
      paragraphs: string[];
      image: string;
    }
  > = {
    'year-one': {
      tag: 'ONE YEAR OF DELIGHT',
      heading: 'Celebrating Year One at Our Flagship Gurugram Atelier',
      paragraphs: [
        'What began as a humble dream in late 2025 has blossomed into a remarkable journey. From our beginnings to opening the doors of our flagship store at DLF Super Mart 1, DLF City Phase 4, Gurugram, in early 2026, every milestone has been shaped by passion, patience and an unwavering love for the art of patisserie.',
        'Every recipe was refined, batch by batch, one celebration at a time, through birthdays, anniversaries and festive gatherings. Across Gurugram and Delhi NCR, our patrons welcomed our creations into their homes, not simply because they were pure vegetarian, but because every bite felt unforgettable.',
        'Throughout this extraordinary first year, our dedicated team has poured immense care, craftsmanship and commitment into every creation. From thoughtfully sourced ingredients to carefully perfected flavours and textures, every detail reflects our belief that 100% pure vegetarian patisserie can be every bit as refined, indulgent and memorable.',
      ],
      image: '/assets/hero/tkc_main_photo_hd.jpg',
    },
    'future': {
      tag: 'THE HORIZON',
      heading: 'Crafting Tomorrow’s Celebrations Across Delhi NCR',
      paragraphs: [
        'As we step into our next chapter from our Gurugram flagship, our devotion remains unchanged: pairing the rigour of fine patisserie craftsmanship with distinctive flavour combinations crafted 100% pure vegetarian and eggfree.',
        'Ahead of us lies an evolving calendar of seasonal harvests and bespoke collections, from slow-simmered fruit compotes and french chantilly cakes to curated festive boxes and celebration cakes made to anchor milestone tables across Gurugram and Delhi NCR.',
        'No matter how many tables our keepsake boxes reach, every batch will continue to be shaped with the same patience, precision and uncompromising attention to detail that defined our very first year.',
      ],
      image: '/assets/hero/tkc_main_photo_hd.jpg',
    },
  };

  const currentEra = eraStories[activeEra];

  return (
    <div
      className="bg-[#C0BCB6] bg-cover bg-center bg-no-repeat text-[#444444] min-h-screen"
      style={{ backgroundImage: "url('/assets/hero/hero_tabletop_bg.jpg')" }}
    >
      
      {/* ========================================================
          1. HERO BANNER — WHO WE ARE (Atelier Doodle Illustration)
          ======================================================== */}
      <section className="relative overflow-hidden border-b border-[#444444]/10 pt-6 sm:pt-10 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.20em] text-[#FAF8F5] [text-shadow:0_1px_4px_rgba(33,28,23,0.32)] mb-2 sm:mb-4 relative z-10">
            WHO WE ARE
          </h1>
          <div className="w-full max-w-4xl mx-auto">
            <img
              src="/assets/illustrations/about_hero_team_doodle.png"
              alt="Who we are - The Kreme Cakery Head Pastry Chef and Team Outline Doodle Illustration"
              className="w-full h-auto object-contain object-bottom block mx-auto"
            />
          </div>
        </div>
      </section>

      {/* ========================================================
          2. OUR MISSION CARD
          ======================================================== */}
      <section className="py-14 sm:py-24 px-4 sm:px-12 text-center border-b border-[#444444]/10">
        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.18em] text-[#444444]">
            OUR MISSION
          </h2>

          <p className="font-['EB_Garamond',serif] text-lg sm:text-2xl italic text-[#444444] leading-relaxed font-normal max-w-2xl mx-auto">
            "At The Kreme Cakery, we believe in the beauty of craftsmanship and the art of distinctive flavours. Each creation is thoughtfully handcrafted, blending refined techniques with unique flavour combinations to make every celebration truly special."
          </p>
        </div>
      </section>

      {/* ========================================================
          3. OUR CRAFT & OUR INGREDIENTS
          ======================================================== */}
      <section className="py-14 sm:py-24 px-4 sm:px-12 max-w-3xl mx-auto text-center">
        <div className="space-y-4 sm:space-y-6">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.18em] text-[#444444]">
            OUR CRAFT
          </h2>

          <div className="space-y-4 font-['EB_Garamond',serif] text-base sm:text-lg text-[#525252] leading-relaxed font-normal max-w-2xl mx-auto">
            <p>
              Every layer has a purpose, from our in-house, slow-simmered compotes to delicate french chantilly. Every texture is intentional, every flavour thoughtfully balanced.
            </p>
            <p>
              Our team works with precision, patience and an unwavering attention to detail, bringing together the rigour of fine craftsmanship and the creativity of modern patisserie.
            </p>
            <p>
              The result is a collection of cakes that feel modern yet timeless, celebrated for their distinctive style, exceptional flavours and uncompromising quality.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/order"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] rounded-2xl bg-transparent border-2 border-[#444444]/75 text-[#444444] font-['Cormorant_Garamond',serif] text-xs sm:text-sm font-bold tracking-[0.20em] uppercase hover:bg-[#444444]/8 hover:border-[#444444] transition-all"
            >
              <span>EXPLORE ATELIER STORE</span>
              <svg className="w-4 h-4 stroke-current fill-none transition-transform group-hover:translate-x-0.5 ml-1" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. INTERACTIVE JOURNEY TIMELINE TABS
          ======================================================== */}
      <section className="py-14 sm:py-24 px-4 sm:px-12 border-t border-[#444444]/10">
        <div className="max-w-6xl mx-auto">
          
          {/* Timeline Year Tabs */}
          <div className="flex items-center gap-6 sm:gap-14 border-b border-[#444444]/20 pb-3 sm:pb-4 mb-8 sm:mb-12 overflow-x-auto scrollbar-none font-['Cormorant_Garamond',serif]" role="tablist" aria-label="Atelier historical eras">
            {(['year-one', 'future'] as const).map((era) => {
              const isSelected = activeEra === era;
              const label = era === 'year-one' ? 'Year One' : 'The Future';
              return (
                <button
                  key={era}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveEra(era)}
                  className={`text-xl sm:text-3xl font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer relative pb-2 min-h-[44px] inline-flex items-center ${
                    isSelected
                      ? 'text-[#444444] font-bold after:absolute after:bottom-[-17px] after:left-0 after:right-0 after:h-[2px] after:bg-[#444444]'
                      : 'text-[#525252] hover:text-[#444444]'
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
              <span className="text-xs sm:text-sm font-['Cormorant_Garamond',serif] uppercase tracking-[0.22em] font-bold text-[#525252] block mb-2">
                {currentEra.tag}
              </span>
              <h3 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-[0.16em] text-[#444444] leading-snug">
                {currentEra.heading}
              </h3>

              <div className="space-y-4 font-['EB_Garamond',serif] text-base sm:text-lg text-[#525252] leading-relaxed font-normal">
                {currentEra.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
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

    </div>
  );
}
