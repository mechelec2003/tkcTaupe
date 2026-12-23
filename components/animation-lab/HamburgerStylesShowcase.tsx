'use client';

import React, { useState } from 'react';

export const HamburgerStylesShowcase: React.FC<{ className?: string }> = ({ className = '' }) => {
  // Independent toggle state for each style
  const [style1Active, setStyle1Active] = useState(false);
  const [style2Active, setStyle2Active] = useState(false);
  const [style3Active, setStyle3Active] = useState(false);
  const [style4Active, setStyle4Active] = useState(false);

  return (
    <div className={`relative w-full rounded-xl overflow-hidden border border-[#C8B9AA]/40 bg-[#D1C7B8] shadow-sm flex flex-col ${className}`}>
      {/* Header Bar */}
      <div className="p-4 sm:p-5 border-b border-[#444444]/10 bg-[#D1C7B8]/70 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3 z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C8B9AA] animate-pulse" />
            <h3 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold tracking-[0.14em] uppercase text-[#444444]">
              5. Interactive Hamburger Animation Styles
            </h3>
          </div>
          <p className="font-['EB_Garamond',serif] text-xs sm:text-sm text-[#5C5245] italic mt-0.5">
            Test and compare 4 distinct morphing triggers with custom cubic bezier curves, scale bounces, and rotation physics.
          </p>
        </div>

        {/* Global Reset */}
        <button
          onClick={() => {
            setStyle1Active(false);
            setStyle2Active(false);
            setStyle3Active(false);
            setStyle4Active(false);
          }}
          className="px-3 py-1.5 rounded-sm border border-[#C8B9AA]/40 bg-[#D1C7B8] hover:bg-[#C8B9AA]/20 text-[#444444] text-xs font-semibold cursor-pointer transition-colors"
        >
          Reset All States
        </button>
      </div>

      {/* 4-Card Comparison Grid */}
      <div className="p-6 sm:p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Style 1: Haute Cross Morph */}
        <div className="bg-[#D1C7B8] rounded-xl border border-[#444444]/15 p-6 flex flex-col items-center justify-between text-center space-y-5 hover:border-[#C8B9AA] transition-all shadow-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest font-['Cormorant_Garamond',serif] text-[#C8B9AA] block mb-1">
              Live on Header
            </span>
            <h4 className="font-['Cormorant_Garamond',serif] text-base font-bold text-[#444444]">
              1. Haute Cross Morph
            </h4>
            <p className="font-['EB_Garamond',serif] text-xs text-[#5C5245] italic mt-1 leading-snug">
              Differential resting widths (24px, 20px, 16px) that expand on hover and rotate $\pm 45^\circ$ with center collapse.
            </p>
          </div>

          {/* Button Trigger */}
          <button
            onClick={() => setStyle1Active(!style1Active)}
            className="w-14 h-14 bg-[#C8B9AA] text-[#444444] flex flex-col items-center justify-center gap-1.5 rounded-xs hover:bg-[#C1BFB3] active:scale-90 transition-all duration-200 cursor-pointer shadow-sm group"
            aria-label="Toggle Style 1"
          >
            <span
              className={`block h-0.5 bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                style1Active ? 'w-6 rotate-45 translate-y-2' : 'w-6 group-hover:w-6'
              }`}
            />
            <span
              className={`block h-0.5 bg-current rounded-full transition-all duration-200 ease-out ${
                style1Active ? 'w-6 opacity-0 scale-x-0' : 'w-5 group-hover:w-6 opacity-100'
              }`}
            />
            <span
              className={`block h-0.5 bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                style1Active ? 'w-6 -rotate-45 -translate-y-2' : 'w-4 group-hover:w-6'
              }`}
            />
          </button>

          <span className="text-[11px] font-['Plus_Jakarta_Sans',sans-serif] text-[#5C5245] font-medium">
            State: <span className="font-bold text-[#444444]">{style1Active ? 'OPEN (X)' : 'CLOSED (3 Bars)'}</span>
          </span>
        </div>

        {/* Style 2: Elastic Spin & Squeeze */}
        <div className="bg-[#D1C7B8] rounded-xl border border-[#444444]/15 p-6 flex flex-col items-center justify-between text-center space-y-5 hover:border-[#C8B9AA] transition-all shadow-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest font-['Cormorant_Garamond',serif] text-[#C1BFB3] block mb-1">
              Kinetic Spring
            </span>
            <h4 className="font-['Cormorant_Garamond',serif] text-base font-bold text-[#444444]">
              2. Elastic Spin & Squeeze
            </h4>
            <p className="font-['EB_Garamond',serif] text-xs text-[#5C5245] italic mt-1 leading-snug">
              Bars compress inward while executing a $90^\circ$ counter-clockwise spin with spring elasticity.
            </p>
          </div>

          {/* Button Trigger */}
          <button
            onClick={() => setStyle2Active(!style2Active)}
            className={`w-14 h-14 bg-[#211C17] text-white flex flex-col items-center justify-center gap-1.5 rounded-xs hover:bg-[#C8B9AA] hover:text-[#444444] active:scale-90 transition-all duration-350 cursor-pointer shadow-sm ${
              style2Active ? 'rotate-90' : 'rotate-0'
            }`}
            aria-label="Toggle Style 2"
          >
            <span
              className={`block h-0.5 w-6 bg-current rounded-full transition-all duration-350 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] ${
                style2Active ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current rounded-full transition-all duration-200 ease-out ${
                style2Active ? 'opacity-0 scale-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current rounded-full transition-all duration-350 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] ${
                style2Active ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </button>

          <span className="text-[11px] font-['Plus_Jakarta_Sans',sans-serif] text-[#5C5245] font-medium">
            State: <span className="font-bold text-[#444444]">{style2Active ? 'OPEN (X)' : 'CLOSED (3 Bars)'}</span>
          </span>
        </div>

        {/* Style 3: Minimalist Dual Hairline */}
        <div className="bg-[#D1C7B8] rounded-xl border border-[#444444]/15 p-6 flex flex-col items-center justify-between text-center space-y-5 hover:border-[#C8B9AA] transition-all shadow-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest font-['Cormorant_Garamond',serif] text-[#C1BFB3] block mb-1">
              Architectural
            </span>
            <h4 className="font-['Cormorant_Garamond',serif] text-base font-bold text-[#444444]">
              3. Dual Hairline Scissor
            </h4>
            <p className="font-['EB_Garamond',serif] text-xs text-[#5C5245] italic mt-1 leading-snug">
              2 ultra-thin hairlines (1.5px) that scissor open from parallel lines into a clean geometric cross.
            </p>
          </div>

          {/* Button Trigger */}
          <button
            onClick={() => setStyle3Active(!style3Active)}
            className="w-14 h-14 bg-[#D1C7B8] border border-[#444444]/20 text-[#444444] flex flex-col items-center justify-center gap-2 rounded-xs hover:border-[#444444] active:scale-90 transition-all duration-250 cursor-pointer shadow-sm group"
            aria-label="Toggle Style 3"
          >
            <span
              className={`block h-[1.5px] w-6 bg-current transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                style3Active ? 'rotate-45 translate-y-[4.5px]' : 'group-hover:translate-x-0.5'
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-current transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                style3Active ? '-rotate-45 -translate-y-[4.5px]' : 'group-hover:-translate-x-0.5'
              }`}
            />
          </button>

          <span className="text-[11px] font-['Plus_Jakarta_Sans',sans-serif] text-[#5C5245] font-medium">
            State: <span className="font-bold text-[#444444]">{style3Active ? 'OPEN (X)' : 'CLOSED (2 Lines)'}</span>
          </span>
        </div>

        {/* Style 4: Fluid Arrow Morph */}
        <div className="bg-[#D1C7B8] rounded-xl border border-[#444444]/15 p-6 flex flex-col items-center justify-between text-center space-y-5 hover:border-[#C8B9AA] transition-all shadow-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest font-['Cormorant_Garamond',serif] text-[#005243] block mb-1">
              Directional
            </span>
            <h4 className="font-['Cormorant_Garamond',serif] text-base font-bold text-[#444444]">
              4. Fluid Arrow Morph
            </h4>
            <p className="font-['EB_Garamond',serif] text-xs text-[#5C5245] italic mt-1 leading-snug">
              Top and bottom bars pivot $45^\circ$ to meet the center stem, forming a directional back arrow $\leftarrow$.
            </p>
          </div>

          {/* Button Trigger */}
          <button
            onClick={() => setStyle4Active(!style4Active)}
            className="w-14 h-14 bg-[#C8B9AA]/30 border border-[#C8B9AA] text-[#444444] flex flex-col items-center justify-center gap-1.5 rounded-xs hover:bg-[#C8B9AA] active:scale-90 transition-all duration-200 cursor-pointer shadow-sm group"
            aria-label="Toggle Style 4"
          >
            <span
              className={`block h-0.5 bg-current rounded-full origin-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                style4Active ? 'w-4 rotate-[-45deg] translate-x-1 translate-y-0.5' : 'w-6'
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-current rounded-full transition-all duration-200 ease-out`}
            />
            <span
              className={`block h-0.5 bg-current rounded-full origin-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                style4Active ? 'w-4 rotate-[45deg] translate-x-1 -translate-y-0.5' : 'w-6'
              }`}
            />
          </button>

          <span className="text-[11px] font-['Plus_Jakarta_Sans',sans-serif] text-[#5C5245] font-medium">
            State: <span className="font-bold text-[#444444]">{style4Active ? 'OPEN (← Arrow)' : 'CLOSED (3 Bars)'}</span>
          </span>
        </div>

      </div>
    </div>
  );
};
