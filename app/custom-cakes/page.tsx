'use client';

import React, { useState } from 'react';

interface CakeInspiration {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

const CAKE_INSPIRATIONS: CakeInspiration[] = [
  {
    id: 'chocolate-gold',
    title: 'Belgian Chocolate & Edible Gold',
    subtitle: 'Rich hazelnut praline & dark couverture ganache',
    image: '/assets/menu/hazelnut-dark-chocolate-cake.jpg',
  },
  {
    id: 'floral-buttercream',
    title: 'Floral & Botanical Buttercream',
    subtitle: 'Hand-piped blooms & delicate seasonal accents',
    image: '/assets/custom/custom_floral_tier.jpg',
  },
  {
    id: 'grand-celebration',
    title: 'Grand Celebration Centerpiece',
    subtitle: 'Layered statement cakes for milestone gatherings',
    image: '/assets/custom/custom_grand_multi.jpg',
  },
  {
    id: 'custom-plaque-theme',
    title: 'Custom Message & Berry Theme',
    subtitle: 'Personalized plaques with fresh orchard compotes',
    image: '/assets/custom/custom_theme_plaque.jpg',
  },
];

const FAQS = [
  {
    q: 'Are all customised cakes 100% pure vegetarian and eggfree?',
    a: 'Yes, always. Every sponge, mousse, ganache, and fruit compote in our Gurugram kitchen is prepared strictly egg-free and gelatin-free.',
  },
  {
    q: 'How far in advance should I message?',
    a: 'Reach out 48–72 hours ahead for single celebration cakes, and 5–7 days ahead for larger multi-tier centerpieces.',
  },
  {
    q: 'Do you deliver across Delhi NCR or offer atelier pickup?',
    a: 'Both. We deliver fresh across Gurugram, Delhi, and Noida, or you can collect directly from B-234, DLF Super Mart - 1, DLF City Phase 4, Gurugram.',
  },
];

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#444444]/50 focus-visible:ring-offset-1';

export default function CustomCakesPage() {
  const [selectedStyleId, setSelectedStyleId] = useState<string | null>(null);
  const [whatsappNote, setWhatsappNote] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const selectedStyle = CAKE_INSPIRATIONS.find((s) => s.id === selectedStyleId) || null;

  const handleSelectInspiration = (id: string) => {
    setSelectedStyleId((prev) => (prev === id ? null : id));
    const el = document.getElementById('whatsapp-chat');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const buildWhatsAppLink = () => {
    const parts = ['Hello The Kreme Cakery! I would like to discuss a custom pure veg cake.'];
    if (selectedStyle) {
      parts.push(`Inspiration style: ${selectedStyle.title}`);
    }
    if (whatsappNote.trim()) {
      parts.push(`Details: ${whatsappNote.trim()}`);
    }
    return `https://wa.me/918510015799?text=${encodeURIComponent(parts.join('\n\n'))}`;
  };

  return (
    <div className="bg-[#D1C7B8] text-[#444444] min-h-screen lining-nums [font-feature-settings:'lnum'_1]">
      {/* ========================================================
          1. CLEAN SPLIT HERO
          ======================================================== */}
      <section className="bg-[#C8B9AA] border-b border-[#444444]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-0 lg:min-h-[440px]">
          <div className="lg:col-span-6 flex flex-col justify-center items-center lg:items-start text-center lg:text-left p-6 py-10 sm:p-12 lg:p-16 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2">
              <span className="veg-mark" title="100% Pure Vegetarian" />
              <span className="font-['Cormorant_Garamond',serif] text-xs font-bold uppercase tracking-[0.16em] text-[#444444]">
                100% Pure Veg · Made Fresh to Order
              </span>
            </div>

            <h1 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.15em] text-[#444444] leading-[1.12]">
              CUSTOM CELEBRATION CAKES
            </h1>

            <p className="font-['EB_Garamond',serif] text-base sm:text-xl text-[#525252] max-w-lg leading-relaxed">
              Have a celebration in mind? Tell us what you&apos;re looking for directly on WhatsApp; our Gurugram pastry chefs craft every custom cake 100% pure vegetarian and eggfree.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 w-full sm:w-auto">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#FAF8F5] hover:bg-[#C8B9AA] text-[#444444] border border-[#444444]/25 font-['Cormorant_Garamond',serif] text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition-colors rounded-xs shadow-xs ${FOCUS_RING}`}
              >
                <svg className="w-4 h-4 stroke-current fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                </svg>
                <span>CHAT ON WHATSAPP</span>
              </a>
              <a href="#inspirations" className={`btn-miam-rect min-h-[44px] justify-center ${FOCUS_RING}`}>
                VIEW INSPIRATIONS
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-64 sm:h-80 lg:h-full overflow-hidden bg-[#C1BFB3]">
            <img
              src="/assets/custom/custom_hero_tier.jpg"
              alt="The Kreme Cakery Custom Celebration Cake with Hazelnut Praline & Gold Leaf"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* ========================================================
          2. SIGNATURE INSPIRATIONS (PURE VISUAL GALLERY)
          ======================================================== */}
      <section id="inspirations" className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8 border-b border-[#444444]/15 pb-4">
          <div>
            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-bold uppercase tracking-[0.16em] text-[#444444]">
              SIGNATURE INSPIRATIONS
            </h2>
            <p className="font-['EB_Garamond',serif] text-sm sm:text-base text-[#5C5245] mt-1">
              Pick a look to mention on WhatsApp, or share your own photo and ideas with us in chat.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAKE_INSPIRATIONS.map((style) => {
            const isSelected = selectedStyleId === style.id;
            return (
              <button
                key={style.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectInspiration(style.id)}
                className={`text-left rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 cursor-pointer border group ${FOCUS_RING} ${
                  isSelected
                    ? 'bg-[#D1C7B8] border-[#444444] ring-1 ring-[#444444]/20 shadow-md'
                    : 'bg-[#D1C7B8] border-[#444444]/15 hover:border-[#444444]/40'
                }`}
              >
                <div className="w-full aspect-[4/3] overflow-hidden bg-[#C1BFB3]/25">
                  <img
                    src={style.image}
                    alt={style.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between w-full space-y-3">
                  <div>
                    <h3 className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold text-[#444444] leading-snug">
                      {style.title}
                    </h3>
                    <p className="font-['EB_Garamond',serif] text-sm text-[#5C5245] mt-1 leading-snug">
                      {style.subtitle}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#444444]/10 flex justify-end">
                    <span
                      className={`font-['Cormorant_Garamond',serif] text-xs uppercase tracking-[0.14em] font-bold px-3.5 py-1 rounded-full transition-colors ${
                        isSelected
                          ? 'bg-[#C8B9AA] text-[#444444] border border-[#444444]/20'
                          : 'bg-white text-[#444444] border border-[#444444]/15 group-hover:bg-[#FAF8F5]'
                      }`}
                    >
                      {isSelected ? 'Selected ✓' : 'Use as Inspiration'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          3. DIRECT WHATSAPP REQUEST BOX
          ======================================================== */}
      <section id="whatsapp-chat" className="pb-14 sm:pb-20 px-4 sm:px-8 max-w-3xl mx-auto">
        <div className="bg-[#D1C7B8] border border-[#444444]/15 rounded-2xl p-6 sm:p-10 space-y-5 shadow-xs">
          <div className="text-center space-y-2">
            <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-bold uppercase tracking-[0.16em] text-[#444444]">
              EXPLAIN YOUR CAKE ON WHATSAPP
            </h2>
            <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#5C5245] max-w-xl mx-auto leading-relaxed">
              Tell us about the occasion, flavors you love, celebration date, or any theme you have in mind, and we&apos;ll take it from there on WhatsApp.
            </p>
          </div>

          {selectedStyle && (
            <div className="flex items-center justify-between gap-3 bg-[#D1C7B8] border border-[#444444]/15 rounded-lg px-3.5 py-2 text-xs sm:text-sm">
              <span className="font-['EB_Garamond',serif] text-[#444444]">
                Selected inspiration: <strong>{selectedStyle.title}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedStyleId(null)}
                className={`font-['Cormorant_Garamond',serif] uppercase tracking-[0.12em] font-bold text-[#5C5245] hover:text-[#444444] cursor-pointer px-1.5 py-0.5 ${FOCUS_RING}`}
              >
                Clear ×
              </button>
            </div>
          )}

          <div>
            <label htmlFor="custom-whatsapp-note" className="sr-only">
              Describe your custom cake request
            </label>
            <textarea
              id="custom-whatsapp-note"
              rows={4}
              value={whatsappNote}
              onChange={(e) => setWhatsappNote(e.target.value)}
              placeholder="e.g. Looking for a Belgian chocolate birthday cake for Saturday evening with 'Happy Birthday Aarav' written on top..."
              className={`w-full bg-[#D1C7B8] border border-[#444444]/20 rounded-xl px-4 py-3 text-sm sm:text-base text-[#444444] placeholder:text-[#5C5245] resize-none ${FOCUS_RING}`}
            />
          </div>

          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-xs bg-[#FAF8F5] hover:bg-[#C8B9AA] text-[#444444] border border-[#444444]/25 font-['Cormorant_Garamond',serif] text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition-colors shadow-xs px-6 py-3 ${FOCUS_RING}`}
          >
            <svg className="w-4 h-4 stroke-current fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
            <span>MESSAGE ON WHATSAPP (+91 85100 15799)</span>
          </a>
        </div>
      </section>

      {/* ========================================================
          4. CRISP 3-QUESTION FAQ
          ======================================================== */}
      <section className="pb-14 sm:pb-20 px-4 sm:px-8 max-w-3xl mx-auto">
        <h2 className="font-['Cormorant_Garamond',serif] text-xl sm:text-3xl font-bold uppercase tracking-[0.16em] text-center text-[#444444] mb-6 sm:mb-8">
          QUICK QUESTIONS
        </h2>

        <div className="divide-y divide-[#444444]/15 border-y border-[#444444]/15 bg-[#D1C7B8]">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className={`w-full p-4 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#C8B9AA]/10 transition-colors min-h-[50px] ${FOCUS_RING}`}
                >
                  <span className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold text-[#444444]">
                    {faq.q}
                  </span>
                  <svg
                    className={`w-4 h-4 stroke-[#444444] fill-none shrink-0 transition-transform duration-200 ${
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
    </div>
  );
}
