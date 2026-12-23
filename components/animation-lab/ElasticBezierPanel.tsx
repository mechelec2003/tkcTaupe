'use client';

import React, { useState, useRef, useEffect } from 'react';

const MENU_ITEMS = [
  { id: '1', title: 'Belgian Truffle Entremet', cat: 'Haute Pâtisserie', weight: '1kg' },
  { id: '2', title: 'Pistachio Rose Tres Leches', cat: 'Signature Desserts', weight: '500g' },
  { id: '3', title: 'Saffron & Cardamom Brioche', cat: 'Artisanal Breads', weight: '450g' },
  { id: '4', title: 'Rosewater Tres Leches', cat: 'Signature Cakes', weight: '500g' },
];

export const ElasticBezierPanel: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [curveD, setCurveD] = useState('');
  const [animProgress, setAnimProgress] = useState(0);
  const animRef = useRef<number | null>(null);

  // SVG Bezier path elasticity simulation
  useEffect(() => {
    const H = 460;
    const initialQ = isOpen ? -80 : 80;
    const targetQ = 0;
    let startTime: number | null = null;
    const duration = 650; // ms

    const ease = (t: number) => {
      // Cubic bezier approx: [0.76, 0, 0.24, 1]
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = ease(progress);

      const currentQ = initialQ * (1 - eased);
      // Path definition with dynamic quadratic bezier control curve
      const path = `M 0 0 L 100 0 L 100 ${H} L 0 ${H} Q ${currentQ} ${H / 2} 0 0`;
      setCurveD(path);
      setAnimProgress(eased);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      }
    };

    animRef.current = requestAnimationFrame(step);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isOpen]);

  return (
    <div className={`relative w-full rounded-xl overflow-hidden border border-[#C8B9AA]/40 bg-[#D1C7B8] shadow-sm flex flex-col ${className}`}>
      {/* Header bar */}
      <div className="p-4 sm:p-5 border-b border-[#444444]/10 bg-[#D1C7B8]/70 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3 z-20">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C1BFB3] animate-pulse" />
            <h3 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold tracking-[0.14em] uppercase text-[#444444]">
              3. Elastic SVG Bezier Morphing & Typographic Springs
            </h3>
          </div>
          <p className="font-['EB_Garamond',serif] text-xs sm:text-sm text-[#5C5245] italic mt-0.5">
            Dynamic SVG quadratic Bezier path morphing (Q curve) paired with cubic-bezier [0.76, 0, 0.24, 1] and staggered character spring kinetics.
          </p>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-4 py-2 rounded-xs border border-[#444444] bg-[#211C17] hover:bg-[#C8B9AA] hover:text-[#444444] text-white transition-all text-xs font-['Cormorant_Garamond',serif] font-bold tracking-[0.16em] uppercase cursor-pointer"
        >
          {isOpen ? 'Close Elastic Drawer' : 'Trigger Elastic Drawer'}
        </button>
      </div>

      {/* Interactive Demonstration Stage */}
      <div className="relative w-full h-[460px] bg-gradient-to-r from-[#D1C7B8] to-[#C9BFAE] overflow-hidden flex items-center justify-center p-6 sm:p-12">
        <div className="text-center max-w-md">
          <span className="text-xs uppercase tracking-[0.2em] font-['Cormorant_Garamond',serif] font-bold text-[#C8B9AA]">
            Interactive Showcase
          </span>
          <h4 className="font-['Cormorant_Garamond',serif] text-3xl font-bold uppercase tracking-wider text-[#444444] mt-1 mb-2">
            The Elastic Atelier Drawer
          </h4>
          <p className="font-['EB_Garamond',serif] text-sm text-[#5C5245] italic leading-relaxed">
            Click the button above to observe how the sliding drawer dynamically snaps its boundary curve with physical elasticity, followed by letter-staggered typography.
          </p>
        </div>

        {/* Backdrop Curtain */}
        <div
          className={`absolute inset-0 bg-black/35 backdrop-blur-xs transition-opacity duration-500 z-30 ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Sliding Elastic Drawer */}
        <div
          className={`absolute top-0 right-0 h-full w-[360px] sm:w-[420px] bg-[#D1C7B8] z-40 shadow-2xl transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] flex flex-col justify-between p-8 border-l border-[#C8B9AA]/40 ${
            isOpen ? 'translate-x-0' : 'translate-x-[calc(100%+100px)]'
          }`}
        >
          {/* Elastic Bezier Leading Edge SVG */}
          <svg
            className="absolute top-0 -left-[99px] w-[100px] h-full stroke-none pointer-events-none"
            style={{ fill: '#D1C7B8' }}
          >
            <path d={curveD} />
          </svg>

          {/* Drawer Content */}
          <div className="relative z-10 space-y-6">
            <div className="flex items-center justify-between border-b border-[#444444]/10 pb-4">
              <span className="text-xs uppercase tracking-[0.2em] font-['Cormorant_Garamond',serif] font-bold text-[#C8B9AA]">
                Curated Selection
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full border border-[#444444]/20 flex items-center justify-center hover:bg-[#C8B9AA]/30 transition-colors cursor-pointer text-[#444444]"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 pt-2">
              {MENU_ITEMS.map((item, idx) => (
                <div
                  key={item.id}
                  className="group py-3 border-b border-[#444444]/10 cursor-pointer"
                  style={{
                    transitionDelay: `${idx * 60}ms`,
                  }}
                >
                  <span className="text-[10px] tracking-widest uppercase font-['Cormorant_Garamond',serif] text-[#5C5245] block">
                    0{item.id} · {item.cat}
                  </span>

                  {/* Staggered Letter Spring Animation on Hover */}
                  <h5 className="font-['Cormorant_Garamond',serif] text-xl font-bold text-[#444444] group-hover:text-[#C8B9AA] transition-colors leading-snug flex flex-wrap mt-0.5">
                    {item.title.split('').map((char, charIdx) => (
                      <span
                        key={charIdx}
                        className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-1"
                        style={{
                          transitionDelay: `${charIdx * 18}ms`,
                        }}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </span>
                    ))}
                  </h5>

                  <span className="text-xs font-['EB_Garamond',serif] italic text-[#5C5245]">
                    {item.weight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="relative z-10 pt-4 border-t border-[#444444]/10 flex items-center justify-between text-xs font-['Plus_Jakarta_Sans',sans-serif]">
            <span className="text-[#5C5245]">Handcrafted in Delhi NCR</span>
            <span className="font-bold text-[#005243]">100% Pure Veg</span>
          </div>
        </div>
      </div>
    </div>
  );
};
