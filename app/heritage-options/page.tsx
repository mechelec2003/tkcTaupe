import React from 'react';

const HERITAGE_OPTIONS = [
  {
    id: 1,
    title: 'Option 1 — Heirloom Recipe Ledger & Fountain Pen',
    src: '/assets/heritage-options/option-1.png',
  },
  {
    id: 2,
    title: 'Option 2 — First Arched Deck Oven Hearth',
    src: '/assets/heritage-options/option-2.png',
  },
  {
    id: 3,
    title: "Option 3 — Vintage Baker's Balance Scale & Mixing Bowl",
    src: '/assets/heritage-options/option-3.png',
  },
  {
    id: 4,
    title: 'Option 4 — Boutique Atelier Doorway & Lantern',
    src: '/assets/heritage-options/option-4.png',
  },
  {
    id: 5,
    title: 'Option 5 — Heirloom Botanical Wreath & Wax Seal',
    src: '/assets/heritage-options/option-5.png',
  },
  {
    id: 6,
    title: 'Option 6 — Porcelain Cloche, Tea Cups & Family Table',
    src: '/assets/heritage-options/option-6.png',
  },
  {
    id: 7,
    title: 'Option 7 — Wooden Rolling Pin, Brass Mortar & Spice Jar',
    src: '/assets/heritage-options/option-7.png',
  },
  {
    id: 8,
    title: 'Option 8 — Antique Pocket Watch, Key & Olive Branch',
    src: '/assets/heritage-options/option-8.png',
  },
];

export default function HeritageOptionsPage() {
  return (
    <div
      className="min-h-screen bg-[#C0BCB6] bg-cover bg-center bg-no-repeat text-[#444444] py-12 sm:py-16 px-4 sm:px-8"
      style={{ backgroundImage: "url('/assets/hero/hero_tabletop_bg.jpg')" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14 space-y-2">
          <h1 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl font-bold uppercase tracking-[0.18em] text-[#444444]">
            HERITAGE — ICON OPTIONS (1 TO 8)
          </h1>
          <p className="font-['EB_Garamond',serif] text-base sm:text-lg italic text-[#525252]">
            Previewed directly over the studio backdrop with “Independently Built &amp; Passionately Crafted.”
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {HERITAGE_OPTIONS.map((opt) => (
            <div
              key={opt.id}
              className="flex flex-col items-center text-center p-5 rounded-xl border border-[#444444]/15 bg-[#FAF8F5]/20"
            >
              <div className="w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center mb-4">
                <img
                  src={opt.src}
                  alt={opt.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <h2 className="font-['Cormorant_Garamond',serif] text-sm sm:text-base font-bold tracking-[0.12em] uppercase text-[#444444]">
                {opt.title}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
