'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ParisianAtelierDivider } from '../../components/ParisianAtelierDivider';

interface CakeStyleArchetype {
  id: string;
  title: string;
  frenchTag: string;
  description: string;
  leadTime: string;
  startingPrice: string;
  image: string;
  presetFinish: string;
  presetPaletteId: string;
  presetTierId: string;
}

const CAKE_STYLES: CakeStyleArchetype[] = [
  {
    id: 'architectural-tier',
    title: 'Multi-Tier Celebration Centerpieces',
    frenchTag: 'Pièces Montées',
    description:
      'Architectural 2- and 3-tier pure vegetarian gâteaux finished in textured French buttercream, delicate organic botanicals, and 24K edible gold leaf.',
    leadTime: '5–7 Days Notice',
    startingPrice: 'From ₹6,500',
    image: '/assets/hero/hero_sculptural_entremet.jpg',
    presetFinish: 'Textured Palette-Knife Buttercream',
    presetPaletteId: 'ecru-gold',
    presetTierId: 'two-tier',
  },
  {
    id: 'botanical-floral',
    title: 'Floral & Botanical Atelier Cakes',
    frenchTag: 'Jardin Botanique',
    description:
      'Light floral sponge profiles layered with saffron pistachio praline, rosewater mascarpone cream, and seasonal edible blooms—zero heavy sugar fondant.',
    leadTime: '48–72 Hours Notice',
    startingPrice: 'From ₹2,800',
    image: '/assets/variant4/menu_cakes.jpg',
    presetFinish: 'Smooth French Buttercream',
    presetPaletteId: 'blush-pistachio',
    presetTierId: 'grand-single',
  },
  {
    id: 'belgian-mirror',
    title: 'Belgian Couverture & Mirror Glaze',
    frenchTag: 'Glaçage Noir',
    description:
      '54% single-origin Belgian dark chocolate mousse over roasted Piedmont hazelnut feuilletine crunch, finished with a gelatin-free citrus pectin mirror glaze.',
    leadTime: '48 Hours Notice',
    startingPrice: 'From ₹2,400',
    image: '/assets/hero/hero_chocolate_pour_climax.jpg',
    presetFinish: 'Glossy Pectin Mirror Glaze',
    presetPaletteId: 'dark-cocoa',
    presetTierId: 'petit-single',
  },
  {
    id: 'milestone-theme',
    title: 'Bespoke Birthdays & Milestone Themes',
    frenchTag: 'Sur-Mesure',
    description:
      'Tailored color palettes, custom hand-painted buttercream motifs, and engraved Belgian chocolate medallions crafted around your celebration story.',
    leadTime: '72 Hours Notice',
    startingPrice: 'From ₹3,200',
    image: '/assets/variant4/craft_cakes_platter.jpg',
    presetFinish: 'Velvet Cocoa Mist',
    presetPaletteId: 'hazelnut-ivory',
    presetTierId: 'grand-single',
  },
];

const TIER_OPTIONS = [
  {
    id: 'petit-single',
    label: 'Intimate Single Tier',
    weight: '1.0 kg',
    serves: '8–10 Guests',
    dimensions: '6" Diameter · 4.5" Tall',
    tiers: 1,
    estimate: '₹2,400 – ₹3,200',
  },
  {
    id: 'grand-single',
    label: 'Grand Single Tier',
    weight: '2.0 kg',
    serves: '18–22 Guests',
    dimensions: '8" Diameter · 5.5" Tall',
    tiers: 1,
    estimate: '₹4,500 – ₹5,800',
  },
  {
    id: 'two-tier',
    label: 'Two-Tier Centerpiece',
    weight: '3.5 kg',
    serves: '35–45 Guests',
    dimensions: '8" + 6" Tiers',
    tiers: 2,
    estimate: '₹7,800 – ₹10,500',
  },
  {
    id: 'three-tier',
    label: 'Three-Tier Grandeur',
    weight: '6.0 kg',
    serves: '65–80 Guests',
    dimensions: '10" + 8" + 6" Tiers',
    tiers: 3,
    estimate: '₹13,500 – ₹18,000',
  },
];

const SPONGE_OPTIONS = [
  'Belgian Dark Cocoa (Eggless)',
  'Madagascar Vanilla Bean',
  'Kashmiri Saffron & Cardamom',
  'Velvet Red Cocoa',
  'Roasted Almond & Honey',
];

const FILLING_OPTIONS = [
  'Piedmont Hazelnut Praline & Feuilletine',
  '54% Belgian Dark Chocolate Ganache',
  'Lotus Biscoff & Salted Butter Caramel',
  'Fresh Mango & Passionfruit Compote',
  'Wild Berry Preserve & Mascarpone Whip',
  'Damask Rose & Pistachio Crème',
];

const FINISH_OPTIONS = [
  'Smooth French Buttercream',
  'Textured Palette-Knife Buttercream',
  'Glossy Pectin Mirror Glaze',
  'Velvet Cocoa Mist',
];

const PALETTE_SWATCHES = [
  {
    id: 'hazelnut-ivory',
    name: 'Tony Taupe & Mindful Gray',
    baseColor: '#BBAA9A',
    trimColor: '#FAF8F5',
    accentColor: '#B8B6A9',
  },
  {
    id: 'ecru-gold',
    name: 'Antique Ecru & 24K Gold',
    baseColor: '#F3EFE6',
    trimColor: '#B8B6A9',
    accentColor: '#9E7B3B',
  },
  {
    id: 'blush-pistachio',
    name: 'Damask Rose & Pistachio',
    baseColor: '#EBD5D2',
    trimColor: '#FAF8F5',
    accentColor: '#8CA082',
  },
  {
    id: 'dark-cocoa',
    name: 'Belgian Noir & Espresso',
    baseColor: '#3B2C24',
    trimColor: '#BBAA9A',
    accentColor: '#B8B6A9',
  },
];

const BESPOKE_FAQS = [
  {
    q: 'Are all customized and multi-tier cakes 100% pure vegetarian and eggless?',
    a: 'Yes, without exception. Our Gurugram atelier kitchen operates strictly egg-free and animal gelatin-free. All glazes use citrus pectin and all sponges are formulated purely vegetarian—preserving delicate French crumb and lightness.',
  },
  {
    q: 'Why do you finish cakes in French buttercream and chocolate ganache rather than heavy fondant?',
    a: 'Heavy sugar fondant often masks flavor and overwhelms the palate. Chef Bhavvya Aggarwal finishes customized cakes with airy Swiss-style eggless buttercream, Belgian chocolate ganache, and velvet cocoa sprays so the cake tastes even better than it looks.',
  },
  {
    q: 'How far in advance should I book my bespoke celebration cake?',
    a: 'Single-tier custom designs require 48–72 hours notice. Multi-tier centerpieces for weddings, engagements, and milestone galas are best commissioned 5–10 days in advance to reserve palette and floral sourcing.',
  },
  {
    q: 'Can I book a tasting session or pickup directly from your Gurugram studio?',
    a: 'Yes. You may schedule a boutique consultation at B-234, DLF Super Mart - 1, DLF City Phase 4, Gurugram, or opt for our temperature-controlled 4°C delivery across Gurugram and Delhi NCR.',
  },
];

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#211C17]/50 focus-visible:ring-offset-1';

export default function CustomCakesPage() {
  const [occasion, setOccasion] = useState('Birthday Celebration');
  const [customOccasionText, setCustomOccasionText] = useState('');
  const [selectedTierId, setSelectedTierId] = useState('two-tier');
  const [selectedSponge, setSelectedSponge] = useState(SPONGE_OPTIONS[0]);
  const [selectedFilling, setSelectedFilling] = useState(FILLING_OPTIONS[0]);
  const [selectedFinish, setSelectedFinish] = useState(FINISH_OPTIONS[1]);
  const [selectedPaletteId, setSelectedPaletteId] = useState('hazelnut-ivory');
  const [dietaryFocus, setDietaryFocus] = useState('100% Pure Veg & Eggless (Standard)');
  const [inscription, setInscription] = useState('');
  const [whatsappQuery, setWhatsappQuery] = useState('');
  const [includeDesignInQuery, setIncludeDesignInQuery] = useState(true);

  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [fulfillmentMode, setFulfillmentMode] = useState('4°C Chilled Delivery (Delhi NCR)');
  const [designNotes, setDesignNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeTier = TIER_OPTIONS.find((t) => t.id === selectedTierId) || TIER_OPTIONS[0];
  const activePalette = PALETTE_SWATCHES.find((p) => p.id === selectedPaletteId) || PALETTE_SWATCHES[0];
  const displayOccasion =
    occasion === 'Other Occasion'
      ? customOccasionText.trim() || 'Custom Occasion'
      : occasion;

  const handleSelectArchetype = (style: CakeStyleArchetype) => {
    setSelectedFinish(style.presetFinish);
    setSelectedPaletteId(style.presetPaletteId);
    setSelectedTierId(style.presetTierId);
    const builderEl = document.getElementById('configurator');
    if (builderEl) {
      builderEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const buildWhatsAppLink = (customMessage?: string) => {
    const specLines = [
      `• Occasion: ${displayOccasion}`,
      `• Size / Tiers: ${activeTier.label} (${activeTier.weight}, ${activeTier.serves})`,
      `• Sponge: ${selectedSponge}`,
      `• Filling: ${selectedFilling}`,
      `• Exterior Finish: ${selectedFinish}`,
      `• Color Palette: ${activePalette.name}`,
      `• Dietary Preference: ${dietaryFocus}`,
      inscription ? `• Cake Inscription: "${inscription}"` : null,
      eventDate ? `• Event Date: ${eventDate}` : null,
      `• Fulfillment: ${fulfillmentMode}`,
      designNotes ? `• Design Notes: ${designNotes}` : null,
    ].filter(Boolean);

    const summary = customMessage
      ? [
          `Hello The Kreme Cakery! Query about a customized cake:`,
          customMessage.trim(),
          includeDesignInQuery ? `\nCurrent Cake Specifications:\n${specLines.join('\n')}` : null,
        ]
          .filter(Boolean)
          .join('\n\n')
      : [
          `Hello The Kreme Cakery Atelier! I'd like to commission a bespoke 100% vegetarian cake:`,
          ...specLines,
        ].join('\n');

    return `https://wa.me/919456000512?text=${encodeURIComponent(summary)}`;
  };

  const handleSubmitCommission = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `TKC-CUSTOM-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  return (
    <div className="bg-[#F8F6F0] text-[#211C17] min-h-screen">
      {/* ========================================================
          1. SPLIT EDITORIAL HERO BANNER
          ======================================================== */}
      <section className="bg-[#BBAA9A] border-b border-[#211C17]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-0 lg:min-h-[480px]">
          <div className="lg:col-span-6 flex flex-col justify-center items-center lg:items-start text-center lg:text-left p-6 py-12 sm:p-12 lg:p-16 space-y-5">
            <div className="inline-flex items-center gap-2 border border-[#211C17]/25 bg-[#FAF8F5]/90 px-4 py-1.5 rounded-full">
              <span className="veg-mark" title="100% Pure Vegetarian" />
              <span className="font-['Cormorant_Garamond',serif] text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#211C17]">
                100% Pure Vegetarian · Eggless Bespoke Studio
              </span>
            </div>

            <h1 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.16em] text-[#211C17] leading-[1.12]">
              CUSTOMIZED CELEBRATION CAKES
            </h1>

            <p className="font-['EB_Garamond',serif] text-base sm:text-xl text-[#3E352C] max-w-xl leading-relaxed font-normal">
              Architectural multi-tier centerpieces, botanical buttercream finishes, and eggless Belgian couverture pairings—designed around your milestone at our Gurugram atelier.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2 w-full sm:w-auto">
              <a
                href="#configurator"
                className={`btn-miam-rect min-h-[44px] justify-center ${FOCUS_RING}`}
              >
                DESIGN YOUR CAKE
              </a>
              <a
                href="#showcase"
                className={`inline-flex items-center justify-center px-6 py-3 min-h-[44px] border border-[#211C17]/30 bg-transparent hover:bg-[#FAF8F5]/65 text-[#211C17] font-['Cormorant_Garamond',serif] text-xs sm:text-sm font-bold uppercase tracking-[0.18em] transition-colors rounded-xs ${FOCUS_RING}`}
              >
                EXPLORE STYLES
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-64 sm:h-80 lg:h-full overflow-hidden bg-[#211C17]/10">
            <img
              src="/assets/variant4/atelier_spotlight_banner.jpg"
              alt="Head Chef Bhavvya Aggarwal finishing a dark chocolate celebration cake with 24K edible gold leaf"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
            <div className="hidden sm:block absolute bottom-5 left-5 bg-[#FAF8F5]/95 px-4 py-2 rounded-xs border border-[#211C17]/20">
              <span className="font-['Cormorant_Garamond',serif] text-xs font-bold uppercase tracking-[0.18em] text-[#211C17]">
                Handcrafted by Chef Bhavvya Aggarwal · DLF Phase 4, Gurugram
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. BESPOKE STYLE ARCHETYPES GALLERY
          ======================================================== */}
      <section id="showcase" className="py-16 sm:py-22 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.16em] text-[#211C17] mb-3">
            SIGNATURE CUSTOM SILHOUETTES
          </h2>
          <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#5C5245] leading-relaxed">
            Every bespoke cake begins with a clean silhouette and balanced flavors. Select a foundation below to pre-load it into our cake studio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAKE_STYLES.map((style) => (
            <div
              key={style.id}
              className="bg-[#FAF8F5] rounded-xl border border-[#211C17]/15 hover:border-[#211C17]/35 transition-colors duration-300 overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#211C17]/5">
                  <img
                    src={style.image}
                    alt={style.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-[#B8B6A9] text-[#211C17] text-[10px] font-['Cormorant_Garamond',serif] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded-xs">
                    {style.frenchTag}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <h3 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold text-[#211C17] leading-snug">
                    {style.title}
                  </h3>
                  <p className="font-['EB_Garamond',serif] text-sm text-[#5C5245] leading-relaxed">
                    {style.description}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#211C17]/10 space-y-3">
                <div className="flex items-center justify-between text-xs font-['Plus_Jakarta_Sans',sans-serif]">
                  <span className="text-[#5C5245] font-medium">{style.leadTime}</span>
                  <span className="font-bold text-[#211C17]">{style.startingPrice}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectArchetype(style)}
                  className={`btn-miam-sand w-full min-h-[44px] justify-center ${FOCUS_RING}`}
                >
                  CUSTOMIZE THIS STYLE
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ParisianAtelierDivider />

      {/* ========================================================
          3. INTERACTIVE CAKE STUDIO CONFIGURATOR & LIVE DOSSIER
          ======================================================== */}
      <section id="configurator" className="py-14 sm:py-22 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.16em] text-[#211C17] mb-3">
            BUILD YOUR BESPOKE CAKE
          </h2>
          <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#5C5245] leading-relaxed">
            Configure your tiers, eggless flavor architecture, and aesthetic palette to preview proportions and request a personalized sketch from our head chef.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: Interactive Builder Controls (Border-separated panel, no nested clutter) */}
          <div className="lg:col-span-7 bg-[#FAF8F5] p-6 sm:p-10 rounded-2xl border border-[#211C17]/15 space-y-8">
            {/* Occasion */}
            <div>
              <span className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#211C17] mb-3">
                Celebration Occasion
              </span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Celebration Occasion">
                {[
                  'Birthday Celebration',
                  'Christmas & New Year',
                  'Wedding / Engagement',
                  'Anniversary Milestone',
                  'Baby Shower / Naming',
                  'Housewarming / Dinner Soirée',
                  'Other Occasion',
                ].map((occ) => {
                  const active = occasion === occ;
                  return (
                    <button
                      key={occ}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOccasion(occ)}
                      className={`px-4 py-2 min-h-[44px] text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.14em] font-bold rounded-full border transition-colors cursor-pointer ${FOCUS_RING} ${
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
                <div className="mt-3.5">
                  <label
                    htmlFor="custom-occasion-input"
                    className="block text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#211C17] mb-1.5"
                  >
                    Enter Your Occasion
                  </label>
                  <input
                    id="custom-occasion-input"
                    type="text"
                    value={customOccasionText}
                    onChange={(e) => setCustomOccasionText(e.target.value)}
                    placeholder="e.g. Graduation, 25th Silver Jubilee, Bridal Shower, Promotion..."
                    className={`w-full bg-[#F8F6F0] border border-[#211C17]/25 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] placeholder:text-[#5C5245] min-h-[44px] ${FOCUS_RING}`}
                  />
                </div>
              )}
            </div>

            {/* Tier & Serving Size */}
            <div className="border-t border-[#211C17]/10 pt-6">
              <span className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#211C17] mb-3">
                Tier Architecture &amp; Guest Count
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="group" aria-label="Tier Architecture">
                {TIER_OPTIONS.map((tier) => {
                  const isSelected = selectedTierId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`p-4 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-1 min-h-[44px] ${FOCUS_RING} ${
                        isSelected
                          ? 'bg-[#BBAA9A]/35 border-[#211C17]/45'
                          : 'bg-[#F8F6F0] border-[#211C17]/15 hover:border-[#BBAA9A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-['Cormorant_Garamond',serif] text-base font-bold text-[#211C17]">
                          {tier.label}
                        </span>
                        <span className="font-['Plus_Jakarta_Sans',sans-serif] text-[11px] font-bold bg-[#B8B6A9]/45 text-[#211C17] px-2 py-0.5 rounded-xs">
                          {tier.weight}
                        </span>
                      </div>
                      <div className="font-['EB_Garamond',serif] text-sm text-[#5C5245]">
                        {tier.serves} · {tier.dimensions}
                      </div>
                      <div className="font-['Plus_Jakarta_Sans',sans-serif] text-xs font-semibold text-[#211C17] pt-1">
                        Est. {tier.estimate}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sponge & Filling Pairing */}
            <div className="border-t border-[#211C17]/10 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="sponge-select"
                  className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#211C17] mb-2"
                >
                  Pure Veg Sponge Base
                </label>
                <select
                  id="sponge-select"
                  value={selectedSponge}
                  onChange={(e) => setSelectedSponge(e.target.value)}
                  className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] min-h-[44px] ${FOCUS_RING}`}
                >
                  {SPONGE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="filling-select"
                  className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#211C17] mb-2"
                >
                  Mousse &amp; Compote Filling
                </label>
                <select
                  id="filling-select"
                  value={selectedFilling}
                  onChange={(e) => setSelectedFilling(e.target.value)}
                  className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] min-h-[44px] ${FOCUS_RING}`}
                >
                  {FILLING_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Finish & Palette */}
            <div className="border-t border-[#211C17]/10 pt-6 space-y-4">
              <span className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#211C17]">
                Exterior Finish &amp; Color Palette
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" role="group" aria-label="Exterior Finish">
                {FINISH_OPTIONS.map((fin) => {
                  const active = selectedFinish === fin;
                  return (
                    <button
                      key={fin}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedFinish(fin)}
                      className={`px-3.5 py-2.5 min-h-[44px] text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.14em] font-bold rounded-xs border text-left transition-colors cursor-pointer ${FOCUS_RING} ${
                        active
                          ? 'bg-[#B8B6A9] text-[#211C17] border-[#211C17]/35'
                          : 'bg-[#F8F6F0] text-[#5C5245] border-[#211C17]/15 hover:border-[#B8B6A9] hover:text-[#211C17]'
                      }`}
                    >
                      {fin}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1" role="group" aria-label="Color Palette">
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
                        <span
                          className="w-4 h-4 rounded-full border border-[#211C17]/20"
                          style={{ backgroundColor: pal.baseColor }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-[#211C17]/20"
                          style={{ backgroundColor: pal.trimColor }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-[#211C17]/20"
                          style={{ backgroundColor: pal.accentColor }}
                        />
                      </div>
                      <span className="font-['EB_Garamond',serif] text-xs font-medium text-[#211C17] leading-tight block">
                        {pal.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dietary & Message */}
            <div className="border-t border-[#211C17]/10 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="dietary-select"
                  className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#211C17] mb-2"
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
                  <option>Zero Refined Sugar (Organic Sweetened)</option>
                  <option>Nut-Free Atelier Prep</option>
                  <option>Gluten-Friendly Almond Flour Base</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="custom-inscription"
                  className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#211C17] mb-2"
                >
                  Plaque / Cake Inscription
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

            {/* Direct WhatsApp Quick-Query Box */}
            <div className="border-t border-[#211C17]/10 pt-6 space-y-3.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <label
                  htmlFor="whatsapp-quick-query"
                  className="text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#211C17]"
                >
                  Have a Quick Question? Message Us on WhatsApp
                </label>
                <span className="text-xs font-['Plus_Jakarta_Sans',sans-serif] font-semibold text-[#005243]">
                  +91 94560 00512
                </span>
              </div>

              <textarea
                id="whatsapp-quick-query"
                rows={2}
                value={whatsappQuery}
                onChange={(e) => setWhatsappQuery(e.target.value)}
                placeholder="Type your question (e.g. Can you customize a 2kg pistachio rose theme cake for Sunday?)"
                className={`w-full bg-[#F8F6F0] border border-[#211C17]/20 rounded-lg px-3.5 py-2.5 text-sm text-[#211C17] placeholder:text-[#5C5245] resize-none ${FOCUS_RING}`}
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-['EB_Garamond',serif] text-[#5C5245] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeDesignInQuery}
                    onChange={(e) => setIncludeDesignInQuery(e.target.checked)}
                    className="w-4 h-4 accent-[#005243] rounded-xs cursor-pointer"
                  />
                  <span>Attach my selected cake details above</span>
                </label>

                <a
                  href={buildWhatsAppLink(whatsappQuery || 'Hi, I would like to discuss a custom cake order.')}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xs bg-[#005243] hover:bg-[#003E33] text-white font-['Cormorant_Garamond',serif] text-xs font-bold uppercase tracking-[0.16em] transition-colors shrink-0 ${FOCUS_RING}`}
                >
                  <svg className="w-4 h-4 stroke-current fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Cake Silhouette Preview + Commission Submission (Flattened composition, zero nested cards) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#BBAA9A] rounded-2xl border border-[#211C17]/15 overflow-hidden">
            {/* Top Preview Stage */}
            <div className="bg-[#FAF8F5] p-6 sm:p-7 border-b border-[#211C17]/15">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-['Cormorant_Garamond',serif] text-sm font-bold uppercase tracking-[0.2em] text-[#211C17]">
                  ATELIER CAKE DOSSIER
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-['Plus_Jakarta_Sans',sans-serif] font-semibold text-[#005243]">
                  <span className="veg-mark" /> Pure Veg
                </span>
              </div>

              {/* Dynamic SVG Tier Silhouette */}
              <div className="flex flex-col items-center justify-center py-2">
                <svg
                  viewBox="0 0 240 175"
                  className="w-52 h-40"
                  aria-label={`${activeTier.label} preview in ${activePalette.name}`}
                >
                  <ellipse cx="120" cy="154" rx="84" ry="8" fill="#B8B6A9" fillOpacity="0.4" stroke="#211C17" strokeWidth="1.2" />
                  <path d="M108 154 L104 166 L136 166 L132 154 Z" fill="#B8B6A9" stroke="#211C17" strokeWidth="1.2" />
                  <ellipse cx="120" cy="166" rx="34" ry="4" fill="#B8B6A9" stroke="#211C17" strokeWidth="1.2" />

                  {/* Bottom Tier */}
                  <g>
                    <rect
                      x="52"
                      y="110"
                      width="136"
                      height="42"
                      rx="4"
                      fill={activePalette.baseColor}
                      stroke="#211C17"
                      strokeWidth="1.3"
                    />
                    <line x1="52" y1="120" x2="188" y2="120" stroke={activePalette.trimColor} strokeWidth="3" />
                    <line x1="52" y1="146" x2="188" y2="146" stroke={activePalette.accentColor} strokeWidth="2.2" />
                  </g>

                  {/* Second Tier */}
                  {activeTier.tiers >= 2 && (
                    <g>
                      <rect
                        x="72"
                        y="72"
                        width="96"
                        height="38"
                        rx="4"
                        fill={activePalette.baseColor}
                        stroke="#211C17"
                        strokeWidth="1.3"
                      />
                      <line x1="72" y1="81" x2="168" y2="81" stroke={activePalette.trimColor} strokeWidth="2.5" />
                      <line x1="72" y1="105" x2="168" y2="105" stroke={activePalette.accentColor} strokeWidth="2" />
                    </g>
                  )}

                  {/* Third Tier */}
                  {activeTier.tiers >= 3 && (
                    <g>
                      <rect
                        x="90"
                        y="38"
                        width="60"
                        height="34"
                        rx="4"
                        fill={activePalette.baseColor}
                        stroke="#211C17"
                        strokeWidth="1.3"
                      />
                      <line x1="90" y1="46" x2="150" y2="46" stroke={activePalette.trimColor} strokeWidth="2" />
                      <line x1="90" y1="68" x2="150" y2="68" stroke={activePalette.accentColor} strokeWidth="1.8" />
                    </g>
                  )}

                  {/* Crown Garnish */}
                  {(() => {
                    const topY = activeTier.tiers === 3 ? 38 : activeTier.tiers === 2 ? 72 : 110;
                    return (
                      <g transform={`translate(120, ${topY})`}>
                        <circle cx="-10" cy="-6" r="5" fill={activePalette.accentColor} stroke="#211C17" strokeWidth="1" />
                        <circle cx="0" cy="-10" r="6.5" fill={activePalette.trimColor} stroke="#211C17" strokeWidth="1" />
                        <circle cx="11" cy="-5" r="4.5" fill={activePalette.accentColor} stroke="#211C17" strokeWidth="1" />
                      </g>
                    );
                  })()}
                </svg>

                <div className="text-center mt-2">
                  <div className="font-['Cormorant_Garamond',serif] text-base font-bold uppercase tracking-[0.14em] text-[#211C17]">
                    {activeTier.label} · {activeTier.weight}
                  </div>
                  <div className="font-['EB_Garamond',serif] text-sm text-[#5C5245]">
                    {activeTier.serves} · Est. {activeTier.estimate}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Specification List + Submission Form directly on Hazelnut */}
            <div className="p-6 sm:p-7 space-y-6">
              <dl className="space-y-2 text-xs sm:text-sm font-['EB_Garamond',serif] text-[#211C17]">
                <div className="flex justify-between gap-3 border-b border-[#211C17]/15 pb-1.5">
                  <dt className="text-[#3E352C]">Occasion</dt>
                  <dd className="font-semibold text-right">{displayOccasion}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#211C17]/15 pb-1.5">
                  <dt className="text-[#3E352C]">Sponge</dt>
                  <dd className="font-semibold text-right">{selectedSponge}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#211C17]/15 pb-1.5">
                  <dt className="text-[#3E352C]">Filling</dt>
                  <dd className="font-semibold text-right">{selectedFilling}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-[#211C17]/15 pb-1.5">
                  <dt className="text-[#3E352C]">Finish &amp; Palette</dt>
                  <dd className="font-semibold text-right">
                    {selectedFinish} · {activePalette.name}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#3E352C]">Dietary Spec</dt>
                  <dd className="font-bold text-[#005243] text-right">{dietaryFocus}</dd>
                </div>
                {inscription && (
                  <div className="flex justify-between gap-3 border-t border-[#211C17]/15 pt-1.5">
                    <dt className="text-[#3E352C]">Inscription</dt>
                    <dd className="italic font-semibold text-right">&ldquo;{inscription}&rdquo;</dd>
                  </div>
                )}
              </dl>

              {submittedRef ? (
                <div className="border-t border-[#211C17]/20 pt-5 text-center space-y-3">
                  <svg className="w-10 h-10 stroke-[#005243] fill-none mx-auto" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <div className="text-xs font-['Cormorant_Garamond',serif] font-bold uppercase tracking-[0.18em] text-[#005243]">
                    Bespoke Brief Logged · {submittedRef}
                  </div>
                  <h4 className="font-['Cormorant_Garamond',serif] text-xl font-bold text-[#211C17]">
                    Chef Bhavvya Aggarwal&apos;s Studio Has Your Design
                  </h4>
                  <p className="font-['EB_Garamond',serif] text-sm text-[#3E352C]">
                    Our bespoke cake concierge will reach out on <strong>{clientPhone}</strong> within 2–4 hours with exact pricing and sketch details.
                  </p>
                  <div className="pt-2 flex flex-col gap-2">
                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noreferrer"
                      className={`btn-miam-rect text-xs w-full justify-center min-h-[44px] ${FOCUS_RING}`}
                    >
                      SEND BRIEF ON WHATSAPP
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className={`text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#211C17] hover:underline py-2 cursor-pointer ${FOCUS_RING}`}
                    >
                      Modify Cake Specifications
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitCommission} className="border-t border-[#211C17]/20 pt-5 space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="custom-name" className="block text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#211C17] mb-1">
                        Your Name *
                      </label>
                      <input
                        id="custom-name"
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Full Name"
                        className={`w-full bg-[#FAF8F5] border border-[#211C17]/20 rounded-lg px-3 py-2 text-sm text-[#211C17] placeholder:text-[#5C5245] min-h-[44px] ${FOCUS_RING}`}
                      />
                    </div>
                    <div>
                      <label htmlFor="custom-phone" className="block text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#211C17] mb-1">
                        WhatsApp Number *
                      </label>
                      <input
                        id="custom-phone"
                        type="tel"
                        required
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className={`w-full bg-[#FAF8F5] border border-[#211C17]/20 rounded-lg px-3 py-2 text-sm text-[#211C17] placeholder:text-[#5C5245] min-h-[44px] ${FOCUS_RING}`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="custom-date" className="block text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#211C17] mb-1">
                        Celebration Date *
                      </label>
                      <input
                        id="custom-date"
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className={`w-full bg-[#FAF8F5] border border-[#211C17]/20 rounded-lg px-3 py-2 text-sm text-[#211C17] min-h-[44px] ${FOCUS_RING}`}
                      />
                    </div>
                    <div>
                      <label htmlFor="custom-fulfillment" className="block text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#211C17] mb-1">
                        Delivery / Pickup
                      </label>
                      <select
                        id="custom-fulfillment"
                        value={fulfillmentMode}
                        onChange={(e) => setFulfillmentMode(e.target.value)}
                        className={`w-full bg-[#FAF8F5] border border-[#211C17]/20 rounded-lg px-3 py-2 text-sm text-[#211C17] min-h-[44px] ${FOCUS_RING}`}
                      >
                        <option>4°C Chilled Delivery (Delhi NCR)</option>
                        <option>Pickup · DLF Super Mart - 1, Gurugram</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="custom-notes" className="block text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#211C17] mb-1">
                      Theme Notes / Reference Inspiration (Optional)
                    </label>
                    <textarea
                      id="custom-notes"
                      rows={2}
                      value={designNotes}
                      onChange={(e) => setDesignNotes(e.target.value)}
                      placeholder="Share floral wishes, theme colors, or paste a Pinterest link..."
                      className={`w-full bg-[#FAF8F5] border border-[#211C17]/20 rounded-lg px-3 py-2 text-sm text-[#211C17] placeholder:text-[#5C5245] resize-none ${FOCUS_RING}`}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`btn-miam-rect w-full min-h-[46px] justify-center ${FOCUS_RING}`}
                  >
                    REQUEST BESPOKE QUOTE &amp; SKETCH
                  </button>

                  <div className="text-center pt-1">
                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noreferrer"
                      className={`text-xs font-['Cormorant_Garamond',serif] lining-nums [font-feature-settings:'lnum'_1] uppercase tracking-[0.14em] font-bold text-[#211C17] hover:underline ${FOCUS_RING}`}
                    >
                      Or Send Instantly via WhatsApp (+91 94560 00512) →
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. COMMISSION PROCESS TIMELINE (OPEN EDITORIAL COLUMNS)
          ======================================================== */}
      <section className="bg-[#FAF8F5] py-16 sm:py-22 px-4 sm:px-8 border-y border-[#211C17]/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl font-bold uppercase tracking-[0.18em] text-[#211C17] mb-2">
              FROM SKETCH TO CELEBRATION TABLE
            </h2>
            <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#5C5245]">
              Our transparent four-step commissioning process for custom celebration centerpieces.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Configure & Consult',
                desc: 'Submit your desired tiers, flavor profile, and inspiration notes 48–72 hours prior (5–7 days for multi-tier cakes).',
              },
              {
                step: '02',
                title: 'Atelier Design Confirmation',
                desc: 'Chef Bhavvya Aggarwal’s studio reviews structural balance, color swatches, and pricing within 4 business hours.',
              },
              {
                step: '03',
                title: 'Small-Batch Eggless Craft',
                desc: 'Every sponge, Belgian ganache, and fruit compote is baked fresh for your event—100% vegetarian, never frozen.',
              },
              {
                step: '04',
                title: '4°C White-Glove Transit',
                desc: 'Dispatched chilled across Gurugram & Delhi NCR in level insulated vans, or collect directly at DLF Super Mart - 1.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="border-t-2 border-[#B8B6A9] pt-5 flex flex-col space-y-3"
              >
                <span className="font-['Plus_Jakarta_Sans',sans-serif] text-xl font-bold text-[#5C5245] tracking-wider">
                  {item.step}
                </span>
                <h3 className="font-['Cormorant_Garamond',serif] text-lg font-bold uppercase tracking-[0.12em] text-[#211C17]">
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
          5. CUSTOM CAKE ESSENTIALS FAQ & CORPORATE LINK
          ======================================================== */}
      <section className="py-16 sm:py-22 px-4 sm:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl font-bold uppercase tracking-[0.18em] text-[#211C17] mb-2">
            BESPOKE CAKE QUESTIONS
          </h2>
          <p className="font-['EB_Garamond',serif] text-base text-[#5C5245]">
            Everything you need to know before commissioning a customized celebration cake.
          </p>
        </div>

        <div className="divide-y divide-[#211C17]/15 border-y border-[#211C17]/15 bg-[#FAF8F5]">
          {BESPOKE_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className={`w-full p-5 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#BBAA9A]/10 transition-colors min-h-[52px] ${FOCUS_RING}`}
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
                  <div className="px-5 sm:px-6 pb-5 pt-1 font-['EB_Garamond',serif] text-sm sm:text-base text-[#5C5245] leading-relaxed">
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
