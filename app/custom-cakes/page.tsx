'use client';

import React, { useState } from 'react';
import { ParisianAtelierDivider } from '../../components/ParisianAtelierDivider';

interface CakeStyleCard {
  id: string;
  title: string;
  meta: string;
  startingPrice: string;
  image: string;
  presetFinish: string;
  presetPaletteId: string;
  presetTierId: string;
  presetFlavor: string;
}

const CAKE_STYLES: CakeStyleCard[] = [
  {
    id: 'chocolate-gold',
    title: 'Belgian Chocolate & 24K Gold',
    meta: '1–2 kg · 8–22 Guests',
    startingPrice: 'From ₹2,400',
    image: '/assets/menu/hazelnut-dark-chocolate-cake.jpg',
    presetFinish: 'Dark Chocolate Ganache',
    presetPaletteId: 'dark-cocoa',
    presetTierId: 'petit-single',
    presetFlavor: 'Hazelnut & Dark Chocolate',
  },
  {
    id: 'floral-buttercream',
    title: 'Floral & Botanical Buttercream',
    meta: '2 kg · 2 Tiers · 18–25 Guests',
    startingPrice: 'From ₹4,500',
    image: '/assets/custom/custom_floral_tier.jpg',
    presetFinish: 'Textured Palette-Knife Buttercream',
    presetPaletteId: 'blush-pistachio',
    presetTierId: 'grand-single',
    presetFlavor: 'Damask Rose & Pistachio',
  },
  {
    id: 'grand-multi-tier',
    title: 'Grand Multi-Tier Centerpiece',
    meta: '3.5–6 kg · 2–3 Tiers · 35+ Guests',
    startingPrice: 'From ₹7,800',
    image: '/assets/custom/custom_grand_multi.jpg',
    presetFinish: 'Smooth French Buttercream',
    presetPaletteId: 'taupe-gray',
    presetTierId: 'two-tier',
    presetFlavor: 'Chocolate Biscoff Caramel',
  },
  {
    id: 'custom-plaque-theme',
    title: 'Custom Message & Berry Theme',
    meta: '1–2 kg · 8–22 Guests',
    startingPrice: 'From ₹2,600',
    image: '/assets/custom/custom_theme_plaque.jpg',
    presetFinish: 'Smooth French Buttercream',
    presetPaletteId: 'ecru-gold',
    presetTierId: 'petit-single',
    presetFlavor: 'German Black Forest Cherry',
  },
];

const TIER_OPTIONS = [
  {
    id: 'petit-single',
    label: 'Intimate Single Tier',
    weight: '1 kg',
    serves: '8–10 Guests',
    tiers: 1,
    estimate: '₹2,400 – ₹3,200',
  },
  {
    id: 'grand-single',
    label: 'Grand Single / Petite 2-Tier',
    weight: '2 kg',
    serves: '18–22 Guests',
    tiers: 1,
    estimate: '₹4,500 – ₹5,800',
  },
  {
    id: 'two-tier',
    label: 'Two-Tier Centerpiece',
    weight: '3.5 kg',
    serves: '35–45 Guests',
    tiers: 2,
    estimate: '₹7,800 – ₹10,500',
  },
  {
    id: 'three-tier',
    label: 'Three-Tier Grand Cake',
    weight: '6 kg',
    serves: '65–80 Guests',
    tiers: 3,
    estimate: '₹13,500 – ₹18,000',
  },
];

const OCCASION_OPTIONS = [
  'Birthday',
  'Christmas & New Year',
  'Anniversary',
  'Wedding / Engagement',
  'Baby Shower',
  'Other Occasion',
];

const FLAVOR_OPTIONS = [
  'Hazelnut & Dark Chocolate',
  'Chocolate Biscoff Caramel',
  'German Black Forest Cherry',
  'Tiramisu Espresso Cream',
  'Damask Rose & Pistachio',
  'Madagascar Vanilla & Wild Berry',
];

const FINISH_OPTIONS = [
  'Smooth French Buttercream',
  'Textured Palette-Knife Buttercream',
  'Dark Chocolate Ganache',
  'Velvet Cocoa Finish',
];

const PALETTE_SWATCHES = [
  {
    id: 'taupe-gray',
    name: 'Tony Taupe & Mindful Gray',
    baseColor: '#BBAA9A',
    trimColor: '#FAF8F5',
    accentColor: '#B8B6A9',
  },
  {
    id: 'ecru-gold',
    name: 'Soft Ecru & Gold',
    baseColor: '#F3EFE6',
    trimColor: '#B8B6A9',
    accentColor: '#9E7B3B',
  },
  {
    id: 'blush-pistachio',
    name: 'Rose & Pistachio',
    baseColor: '#EBD5D2',
    trimColor: '#FAF8F5',
    accentColor: '#8CA082',
  },
  {
    id: 'dark-cocoa',
    name: 'Dark Chocolate & Gold',
    baseColor: '#3B2C24',
    trimColor: '#BBAA9A',
    accentColor: '#C59B27',
  },
];

const FAQS = [
  {
    q: 'Are all customized cakes 100% pure vegetarian and eggless?',
    a: 'Yes, always. Every sponge, mousse, ganache, and fruit compote in our Gurugram kitchen is prepared strictly egg-free and gelatin-free.',
  },
  {
    q: 'How far in advance should I book?',
    a: 'Book 48–72 hours ahead for single-tier custom cakes, and 5–7 days ahead for 2- and 3-tier celebration cakes.',
  },
  {
    q: 'Do you deliver across Delhi NCR or offer studio pickup?',
    a: 'Both. We deliver chilled at 4°C across Gurugram, Delhi, and Noida, or you can collect directly from B-234, DLF Super Mart - 1, DLF City Phase 4, Gurugram.',
  },
];

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#211C17]/50 focus-visible:ring-offset-1';

export default function CustomCakesPage() {
  const [selectedStyleId, setSelectedStyleId] = useState(CAKE_STYLES[0].id);
  const [occasion, setOccasion] = useState('Birthday');
  const [customOccasionText, setCustomOccasionText] = useState('');
  const [selectedTierId, setSelectedTierId] = useState('grand-single');
  const [selectedFlavor, setSelectedFlavor] = useState(FLAVOR_OPTIONS[0]);
  const [selectedFinish, setSelectedFinish] = useState(FINISH_OPTIONS[0]);
  const [selectedPaletteId, setSelectedPaletteId] = useState('taupe-gray');
  const [dietaryFocus, setDietaryFocus] = useState('100% Pure Veg & Eggless (Standard)');
  const [inscription, setInscription] = useState('');

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [fulfillmentMode, setFulfillmentMode] = useState('4°C Chilled Delivery (Delhi NCR)');
  const [designNotes, setDesignNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [quickQuestionOpen, setQuickQuestionOpen] = useState(false);
  const [whatsappQuery, setWhatsappQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeStyle = CAKE_STYLES.find((s) => s.id === selectedStyleId) || CAKE_STYLES[0];
  const activeTier = TIER_OPTIONS.find((t) => t.id === selectedTierId) || TIER_OPTIONS[0];
  const activePalette = PALETTE_SWATCHES.find((p) => p.id === selectedPaletteId) || PALETTE_SWATCHES[0];
  const displayOccasion =
    occasion === 'Other Occasion' ? customOccasionText.trim() || 'Custom Occasion' : occasion;

  const handleSelectStyle = (style: CakeStyleCard) => {
    setSelectedStyleId(style.id);
    setSelectedFinish(style.presetFinish);
    setSelectedPaletteId(style.presetPaletteId);
    setSelectedTierId(style.presetTierId);
    setSelectedFlavor(style.presetFlavor);
    const el = document.getElementById('customize');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const buildWhatsAppLink = (quickText?: string) => {
    if (quickText) {
      return `https://wa.me/919456000512?text=${encodeURIComponent(
        `Hello The Kreme Cakery! Quick question about a custom cake:\n\n${quickText.trim()}`
      )}`;
    }

    const lines = [
      `Hello The Kreme Cakery! I'd like a custom pure veg cake quote:`,
      `• Style: ${activeStyle.title}`,
      `• Occasion: ${displayOccasion}`,
      `• Size: ${activeTier.label} (${activeTier.weight}, ${activeTier.serves})`,
      `• Flavor: ${selectedFlavor}`,
      `• Look: ${selectedFinish} · ${activePalette.name}`,
      `• Dietary: ${dietaryFocus}`,
      inscription ? `• Cake Message: "${inscription}"` : null,
      clientName ? `• Name: ${clientName}` : null,
      clientPhone ? `• Phone: ${clientPhone}` : null,
      eventDate ? `• Event Date: ${eventDate}` : null,
      `• Pickup / Delivery: ${fulfillmentMode}`,
      designNotes ? `• Extra Notes: ${designNotes}` : null,
    ].filter(Boolean);

    return `https://wa.me/919456000512?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmitCallback = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedRef(`TKC-C${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="bg-[#F8F6F0] text-[#211C17] min-h-screen lining-nums [font-feature-settings:'lnum'_1]">
      {/* ========================================================
          1. CLEAN SPLIT HERO
          ======================================================== */}
      <section className="bg-[#BBAA9A] border-b border-[#211C17]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-0 lg:min-h-[460px]">
          <div className="lg:col-span-6 flex flex-col justify-center items-center lg:items-start text-center lg:text-left p-6 py-10 sm:p-12 lg:p-16 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 border border-[#211C17]/20 bg-[#FAF8F5] px-3.5 py-1.5 rounded-full">
              <span className="veg-mark" title="100% Pure Vegetarian" />
              <span className="font-['Cormorant_Garamond',serif] text-xs font-bold uppercase tracking-[0.16em] text-[#211C17]">
                100% Pure Veg · Made Fresh to Order
              </span>
            </div>

            <h1 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.15em] text-[#211C17] leading-[1.12]">
              CUSTOM CELEBRATION CAKES
            </h1>

            <p className="font-['EB_Garamond',serif] text-base sm:text-xl text-[#3E352C] max-w-lg leading-relaxed">
              Pick a style, size, and flavor in three easy steps. Baked fresh in Gurugram and delivered chilled across Delhi NCR.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 w-full sm:w-auto">
              <a href="#customize" className={`btn-miam-rect min-h-[44px] justify-center ${FOCUS_RING}`}>
                START CUSTOMIZING
              </a>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#005243] hover:bg-[#003E33] text-white font-['Cormorant_Garamond',serif] text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition-colors rounded-xs ${FOCUS_RING}`}
              >
                CHAT ON WHATSAPP
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-64 sm:h-80 lg:h-full overflow-hidden bg-[#B8B6A9]">
            <img
              src="/assets/custom/custom_hero_tier.jpg"
              alt="The Kreme Cakery Two-Tier Custom Celebration Cake with Hazelnut Praline & Gold Leaf"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ========================================================
          2. PICK A STARTING STYLE (4 SCANNABLE VISUAL CARDS)
          ======================================================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8 border-b border-[#211C17]/15 pb-4">
          <div>
            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-bold uppercase tracking-[0.16em] text-[#211C17]">
              CHOOSE A STARTING STYLE
            </h2>
            <p className="font-['EB_Garamond',serif] text-sm sm:text-base text-[#5C5245] mt-1">
              Click any look to pre-fill your size and finish below.
            </p>
          </div>
          <span className="font-['Plus_Jakarta_Sans',sans-serif] text-xs font-medium text-[#5C5245]">
            48–72 hrs notice · Multi-tier 5–7 days
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAKE_STYLES.map((style) => {
            const isSelected = selectedStyleId === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => handleSelectStyle(style)}
                className={`text-left rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 cursor-pointer border group ${FOCUS_RING} ${
                  isSelected
                    ? 'bg-[#FAF8F5] border-[#211C17] ring-1 ring-[#211C17]/20 shadow-md'
                    : 'bg-[#FAF8F5] border-[#211C17]/15 hover:border-[#211C17]/40'
                }`}
              >
                <div className="w-full aspect-[4/3] overflow-hidden bg-[#B8B6A9]/25">
                  <img
                    src={style.image}
                    alt={style.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between w-full space-y-3">
                  <div>
                    <h3 className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold text-[#211C17] leading-snug">
                      {style.title}
                    </h3>
                    <p className="font-['Plus_Jakarta_Sans',sans-serif] text-xs text-[#5C5245] mt-1">
                      {style.meta}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#211C17]/10 flex items-center justify-between text-xs font-['Plus_Jakarta_Sans',sans-serif]">
                    <span className="font-bold text-[#211C17]">{style.startingPrice}</span>
                    <span
                      className={`font-['Cormorant_Garamond',serif] uppercase tracking-[0.14em] font-bold px-2.5 py-1 rounded-xs ${
                        isSelected ? 'bg-[#BBAA9A] text-[#211C17]' : 'bg-[#B8B6A9]/45 text-[#211C17]'
                      }`}
                    >
                      {isSelected ? 'Selected ✓' : 'Select'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          3. GUIDED 3-STEP BUILDER + LIVE SUMMARY
          ======================================================== */}
      <section id="customize" className="pb-16 sm:pb-22 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: 3 Clean Guided Steps */}
          <div className="lg:col-span-7 space-y-6">
            {/* STEP 1: Occasion & Size */}
            <div className="bg-[#FAF8F5] p-5 sm:p-8 rounded-2xl border border-[#211C17]/15 space-y-6">
              <div className="flex items-center gap-3 border-b border-[#211C17]/10 pb-3">
                <span className="w-7 h-7 rounded-full bg-[#B8B6A9] text-[#211C17] font-['Plus_Jakarta_Sans',sans-serif] text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <h2 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold uppercase tracking-[0.14em] text-[#211C17]">
                  Occasion &amp; Cake Size
                </h2>
              </div>

              <div>
                <span className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-2.5">
                  What are we celebrating?
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Celebration Occasion">
                  {OCCASION_OPTIONS.map((occ) => {
                    const active = occasion === occ;
                    return (
                      <button
                        key={occ}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setOccasion(occ)}
                        className={`px-4 py-2 min-h-[42px] text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.12em] font-bold rounded-full border transition-colors cursor-pointer ${FOCUS_RING} ${
                          active
                            ? 'bg-[#BBAA9A] text-[#211C17] border-[#211C17]/35'
                            : 'bg-[#F8F6F0] text-[#5C5245] border-[#211C17]/15 hover:border-[#BBAA9A] hover:text-[#211C17]'
                        }`}
                      >
                        {occ}
                      </button>
                    );
                  })}
                </div>

                {occasion === 'Other Occasion' && (
                  <div className="mt-3">
                    <label htmlFor="custom-occasion-input" className="sr-only">
                      Enter your occasion
                    </label>
                    <input
                      id="custom-occasion-input"
                      type="text"
                      value={customOccasionText}
                      onChange={(e) => setCustomOccasionText(e.target.value)}
                      placeholder="Type your occasion (e.g. Retirement, Baby Naming, Silver Jubilee...)"
                      className={`w-full bg-[#F8F6F0] border border-[#211C17]/25 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] placeholder:text-[#5C5245] min-h-[44px] ${FOCUS_RING}`}
                    />
                  </div>
                )}
              </div>

              <div>
                <span className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-2.5">
                  Select Weight &amp; Guest Count
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="Cake Size">
                  {TIER_OPTIONS.map((tier) => {
                    const isSelected = selectedTierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex items-center justify-between gap-3 min-h-[58px] ${FOCUS_RING} ${
                          isSelected
                            ? 'bg-[#BBAA9A]/35 border-[#211C17]/50'
                            : 'bg-[#F8F6F0] border-[#211C17]/15 hover:border-[#BBAA9A]'
                        }`}
                      >
                        <div>
                          <div className="font-['Cormorant_Garamond',serif] text-base font-bold text-[#211C17]">
                            {tier.label}
                          </div>
                          <div className="font-['Plus_Jakarta_Sans',sans-serif] text-xs text-[#5C5245] mt-0.5">
                            {tier.serves} · {tier.estimate}
                          </div>
                        </div>
                        <span className="font-['Plus_Jakarta_Sans',sans-serif] text-xs font-bold bg-[#B8B6A9]/50 text-[#211C17] px-2.5 py-1 rounded-xs shrink-0">
                          {tier.weight}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* STEP 2: Flavor, Look & Cake Message */}
            <div className="bg-[#FAF8F5] p-5 sm:p-8 rounded-2xl border border-[#211C17]/15 space-y-6">
              <div className="flex items-center gap-3 border-b border-[#211C17]/10 pb-3">
                <span className="w-7 h-7 rounded-full bg-[#B8B6A9] text-[#211C17] font-['Plus_Jakarta_Sans',sans-serif] text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <h2 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold uppercase tracking-[0.14em] text-[#211C17]">
                  Flavor, Look &amp; Message
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="flavor-select"
                    className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-1.5"
                  >
                    Flavor Pairing
                  </label>
                  <select
                    id="flavor-select"
                    value={selectedFlavor}
                    onChange={(e) => setSelectedFlavor(e.target.value)}
                    className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] min-h-[44px] ${FOCUS_RING}`}
                  >
                    {FLAVOR_OPTIONS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dietary-select"
                    className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-1.5"
                  >
                    Dietary Preference
                  </label>
                  <select
                    id="dietary-select"
                    value={dietaryFocus}
                    onChange={(e) => setDietaryFocus(e.target.value)}
                    className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] min-h-[44px] ${FOCUS_RING}`}
                  >
                    <option>100% Pure Veg &amp; Eggless (Standard)</option>
                    <option>Zero Refined Sugar</option>
                    <option>Nut-Free Atelier Prep</option>
                    <option>Gluten-Friendly Almond Base</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-2">
                  Frosting Finish
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="Frosting Finish">
                  {FINISH_OPTIONS.map((fin) => {
                    const active = selectedFinish === fin;
                    return (
                      <button
                        key={fin}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedFinish(fin)}
                        className={`px-3.5 py-2.5 min-h-[44px] text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.12em] font-bold rounded-xs border text-left transition-colors cursor-pointer ${FOCUS_RING} ${
                          active
                            ? 'bg-[#B8B6A9] text-[#211C17] border-[#211C17]/40'
                            : 'bg-[#F8F6F0] text-[#5C5245] border-[#211C17]/15 hover:border-[#B8B6A9] hover:text-[#211C17]'
                        }`}
                      >
                        {fin}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-2">
                  Color Palette
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" role="group" aria-label="Color Palette">
                  {PALETTE_SWATCHES.map((pal) => {
                    const isActive = selectedPaletteId === pal.id;
                    return (
                      <button
                        key={pal.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setSelectedPaletteId(pal.id)}
                        className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer min-h-[44px] ${FOCUS_RING} ${
                          isActive
                            ? 'bg-white border-[#211C17]'
                            : 'bg-[#F8F6F0] border-[#211C17]/15 hover:border-[#BBAA9A]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <span className="w-4 h-4 rounded-full border border-[#211C17]/20" style={{ backgroundColor: pal.baseColor }} />
                          <span className="w-4 h-4 rounded-full border border-[#211C17]/20" style={{ backgroundColor: pal.trimColor }} />
                          <span className="w-4 h-4 rounded-full border border-[#211C17]/20" style={{ backgroundColor: pal.accentColor }} />
                        </div>
                        <span className="font-['EB_Garamond',serif] text-xs font-medium text-[#211C17] leading-tight block">
                          {pal.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-inscription"
                  className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-1.5"
                >
                  Message on Cake (Optional)
                </label>
                <input
                  id="custom-inscription"
                  type="text"
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                  placeholder="e.g. Happy Birthday Aarav"
                  className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] placeholder:text-[#5C5245] min-h-[44px] ${FOCUS_RING}`}
                />
              </div>
            </div>

            {/* STEP 3: Event Details */}
            <div className="bg-[#FAF8F5] p-5 sm:p-8 rounded-2xl border border-[#211C17]/15 space-y-5">
              <div className="flex items-center gap-3 border-b border-[#211C17]/10 pb-3">
                <span className="w-7 h-7 rounded-full bg-[#B8B6A9] text-[#211C17] font-['Plus_Jakarta_Sans',sans-serif] text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <h2 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold uppercase tracking-[0.14em] text-[#211C17]">
                  Your Date &amp; Contact Details
                </h2>
              </div>

              <form id="custom-cake-form" onSubmit={handleSubmitCallback} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="custom-name" className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="custom-name"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Full Name"
                      className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] placeholder:text-[#5C5245] min-h-[44px] ${FOCUS_RING}`}
                    />
                  </div>
                  <div>
                    <label htmlFor="custom-phone" className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="custom-phone"
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] placeholder:text-[#5C5245] min-h-[44px] ${FOCUS_RING}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="custom-date" className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-1.5">
                      Celebration Date *
                    </label>
                    <input
                      id="custom-date"
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] min-h-[44px] ${FOCUS_RING}`}
                    />
                  </div>
                  <div>
                    <label htmlFor="custom-fulfillment" className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-1.5">
                      Delivery or Pickup
                    </label>
                    <select
                      id="custom-fulfillment"
                      value={fulfillmentMode}
                      onChange={(e) => setFulfillmentMode(e.target.value)}
                      className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] min-h-[44px] ${FOCUS_RING}`}
                    >
                      <option>4°C Chilled Delivery (Delhi NCR)</option>
                      <option>Pickup · DLF Super Mart - 1, Gurugram</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="custom-notes" className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] mb-1.5">
                    Theme Ideas or Extra Notes (Optional)
                  </label>
                  <textarea
                    id="custom-notes"
                    rows={2}
                    value={designNotes}
                    onChange={(e) => setDesignNotes(e.target.value)}
                    placeholder="Share colors, flowers, topper wishes, or inspiration..."
                    className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2 text-sm text-[#211C17] placeholder:text-[#5C5245] resize-none ${FOCUS_RING}`}
                  />
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT: Sticky Unified Summary & Send Action */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#BBAA9A] rounded-2xl border border-[#211C17]/15 overflow-hidden">
            {/* Live Preview Header */}
            <div className="bg-[#FAF8F5] p-6 border-b border-[#211C17]/15">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-['Cormorant_Garamond',serif] text-sm font-bold uppercase tracking-[0.18em] text-[#211C17]">
                  YOUR CAKE SUMMARY
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-['Plus_Jakarta_Sans',sans-serif] font-semibold text-[#005243]">
                  <span className="veg-mark" /> Pure Veg
                </span>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={activeStyle.image}
                  alt={activeStyle.title}
                  className="w-20 h-20 rounded-lg object-cover border border-[#211C17]/15 shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-['Cormorant_Garamond',serif] text-base font-bold text-[#211C17] leading-snug">
                    {activeStyle.title}
                  </div>
                  <div className="font-['Plus_Jakarta_Sans',sans-serif] text-xs font-semibold text-[#5C5245] mt-1">
                    {activeTier.label} · {activeTier.weight} ({activeTier.serves})
                  </div>
                  <div className="font-['Plus_Jakarta_Sans',sans-serif] text-sm font-bold text-[#211C17] mt-1">
                    Est. {activeTier.estimate}
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Specs + Clear Action Buttons */}
            <div className="p-6 space-y-5">
              <dl className="space-y-2 text-xs sm:text-sm font-['EB_Garamond',serif] text-[#211C17]">
                <div className="flex justify-between gap-3 border-b border-[#211C17]/15 pb-1.5">
                  <dt className="text-[#3E352C]">Occasion</dt>
                  <dd className="font-semibold text-right">{displayOccasion}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#211C17]/15 pb-1.5">
                  <dt className="text-[#3E352C]">Flavor</dt>
                  <dd className="font-semibold text-right">{selectedFlavor}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#211C17]/15 pb-1.5">
                  <dt className="text-[#3E352C]">Finish &amp; Colors</dt>
                  <dd className="font-semibold text-right">
                    {selectedFinish} · {activePalette.name}
                  </dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#211C17]/15 pb-1.5">
                  <dt className="text-[#3E352C]">Dietary</dt>
                  <dd className="font-bold text-[#005243] text-right">{dietaryFocus}</dd>
                </div>
                {inscription && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-[#3E352C]">Message</dt>
                    <dd className="italic font-semibold text-right">&ldquo;{inscription}&rdquo;</dd>
                  </div>
                )}
              </dl>

              {submittedRef ? (
                <div className="bg-[#FAF8F5] rounded-xl p-5 border border-[#211C17]/15 text-center space-y-3">
                  <div className="text-xs font-['Cormorant_Garamond',serif] font-bold uppercase tracking-[0.18em] text-[#005243]">
                    Callback Requested · {submittedRef}
                  </div>
                  <p className="font-['EB_Garamond',serif] text-sm text-[#3E352C]">
                    We&apos;ll message or call you on <strong>{clientPhone}</strong> within 2–4 hours with exact pricing.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className={`text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.14em] font-bold text-[#211C17] underline cursor-pointer ${FOCUS_RING}`}
                  >
                    Edit Cake Details
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5 pt-1">
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xs bg-[#005243] hover:bg-[#003E33] text-white font-['Cormorant_Garamond',serif] text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition-colors shadow-xs ${FOCUS_RING}`}
                  >
                    <svg className="w-4 h-4 stroke-current fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                    </svg>
                    <span>SEND CAKE DESIGN ON WHATSAPP</span>
                  </a>

                  <button
                    type="submit"
                    form="custom-cake-form"
                    className={`btn-miam-rect w-full min-h-[44px] justify-center ${FOCUS_RING}`}
                  >
                    OR REQUEST CALLBACK &amp; QUOTE
                  </button>
                </div>
              )}

              {/* Subtle Quick Question Expander */}
              <div className="border-t border-[#211C17]/15 pt-4">
                <button
                  type="button"
                  onClick={() => setQuickQuestionOpen((prev) => !prev)}
                  className={`w-full flex items-center justify-between text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.14em] font-bold text-[#211C17] cursor-pointer ${FOCUS_RING}`}
                >
                  <span>Have a quick question instead?</span>
                  <span className="font-['Plus_Jakarta_Sans',sans-serif] text-[11px] font-semibold">
                    {quickQuestionOpen ? 'Hide −' : 'Ask on WhatsApp +'}
                  </span>
                </button>

                {quickQuestionOpen && (
                  <div className="mt-3 space-y-2.5">
                    <textarea
                      rows={2}
                      value={whatsappQuery}
                      onChange={(e) => setWhatsappQuery(e.target.value)}
                      placeholder="Ask anything (e.g. Can you make a 2kg eggless chocolate cake for Sunday?)"
                      className={`w-full bg-[#FAF8F5] border border-[#211C17]/20 rounded-lg px-3 py-2 text-sm text-[#211C17] placeholder:text-[#5C5245] resize-none ${FOCUS_RING}`}
                    />
                    <a
                      href={buildWhatsAppLink(whatsappQuery || 'Hi, I have a question about a custom cake.')}
                      target="_blank"
                      rel="noreferrer"
                      className={`btn-miam-sand w-full min-h-[40px] justify-center ${FOCUS_RING}`}
                    >
                      ASK ON WHATSAPP (+91 94560 00512) →
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. SIMPLE 3-STEP HOW IT WORKS STRIP (Mindful Gray Band)
          ======================================================== */}
      <section className="bg-[#B8B6A9] py-12 sm:py-16 px-4 sm:px-8 border-y border-[#211C17]/12">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-['Cormorant_Garamond',serif] text-xl sm:text-3xl font-bold uppercase tracking-[0.16em] text-center text-[#211C17] mb-8 sm:mb-10">
            HOW CUSTOM ORDERS WORK
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { step: '01', title: 'Share Your Idea', desc: 'Send your choices above on WhatsApp or request a callback.' },
              { step: '02', title: 'Confirm Design & Price', desc: 'Our Gurugram team confirms exact price & timing within 2–4 hours.' },
              { step: '03', title: 'Baked Fresh & Delivered', desc: 'Prepared eggless to order and delivered chilled or picked up fresh.' },
            ].map((item) => (
              <div key={item.step} className="bg-[#FAF8F5]/85 rounded-xl p-6 border border-[#211C17]/10 space-y-2">
                <span className="font-['Plus_Jakarta_Sans',sans-serif] text-sm font-bold text-[#6E5F51]">
                  STEP {item.step}
                </span>
                <h3 className="font-['Cormorant_Garamond',serif] text-lg font-bold uppercase tracking-[0.1em] text-[#211C17]">
                  {item.title}
                </h3>
                <p className="font-['EB_Garamond',serif] text-sm sm:text-base text-[#5C5245] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. CRISP 3-QUESTION FAQ
          ======================================================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-8 max-w-3xl mx-auto">
        <h2 className="font-['Cormorant_Garamond',serif] text-xl sm:text-3xl font-bold uppercase tracking-[0.16em] text-center text-[#211C17] mb-6 sm:mb-8">
          QUICK QUESTIONS
        </h2>

        <div className="divide-y divide-[#211C17]/15 border-y border-[#211C17]/15 bg-[#FAF8F5]">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className={`w-full p-4 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#BBAA9A]/10 transition-colors min-h-[50px] ${FOCUS_RING}`}
                >
                  <span className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold text-[#211C17]">
                    {faq.q}
                  </span>
                  <svg
                    className={`w-4 h-4 stroke-[#211C17] fill-none shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 24 24"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-6 pb-4 pt-1 font-['EB_Garamond',serif] text-sm sm:text-base text-[#5C5245] leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <ParisianAtelierDivider />
    </div>
  );
}
