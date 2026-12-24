'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SilkRibbonCanvas } from '../../components/animation-lab/SilkRibbonCanvas';
import { Gateau3DWheel } from '../../components/animation-lab/Gateau3DWheel';
import { ElasticBezierPanel } from '../../components/animation-lab/ElasticBezierPanel';
import { LerpIngredientPeeker } from '../../components/animation-lab/LerpIngredientPeeker';
import { HamburgerStylesShowcase } from '../../components/animation-lab/HamburgerStylesShowcase';

export default function AnimationLabPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'cloth' | 'wheel' | 'bezier' | 'lerp' | 'hamburger'>('all');

  return (
    <div className="bg-[#D1C7B8] text-[#444444] min-h-screen py-10 sm:py-16 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-14">
        
        {/* ========================================================
            1. EDITORIAL HEADER & ARCHITECTURAL SUMMARY
            ======================================================== */}
        <div className="border-b border-[#444444]/10 pb-8 sm:pb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#C8B9AA]/20 border border-[#C8B9AA]/40 px-3.5 py-1 rounded-full text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#444444] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#005243]" />
            Animation Engineering Studio
          </div>

          <h1 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[0.18em] text-[#444444] leading-tight mb-4">
            ATELIER ANIMATION LAB
          </h1>

          <p className="font-['EB_Garamond',serif] text-base sm:text-xl text-[#5C5245] leading-relaxed max-w-2xl mx-auto font-normal">
            Interactive prototypes reverse-engineered from <code className="text-xs bg-[#D1C7B8] px-2 py-0.5 rounded border border-[#444444]/15 not-italic font-mono">AnimationInspirations</code>. Synthesizing Verlet cloth physics, 3D projective drum geometry, SVG elastic Bezier morphing, and LERP cursor kinematics.
          </p>

          {/* Tab Filter Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6 font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] text-xs font-bold">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-full border transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#C8B9AA] text-[#444444] font-bold shadow-xs border-[#444444]/20'
                  : 'bg-[#D1C7B8] text-[#5C5245] hover:text-[#444444] hover:bg-[#C8B9AA]/20 border-[#444444]/15'
              }`}
            >
              All Engines (5)
            </button>
            <button
              onClick={() => setActiveTab('cloth')}
              className={`px-4 py-2 rounded-full border transition-all cursor-pointer ${
                activeTab === 'cloth'
                  ? 'bg-[#C8B9AA] text-[#444444] font-bold shadow-xs border-[#444444]/20'
                  : 'bg-[#D1C7B8] text-[#5C5245] hover:text-[#444444] hover:bg-[#C8B9AA]/20 border-[#444444]/15'
              }`}
            >
              1. Verlet Silk Ribbon
            </button>
            <button
              onClick={() => setActiveTab('wheel')}
              className={`px-4 py-2 rounded-full border transition-all cursor-pointer ${
                activeTab === 'wheel'
                  ? 'bg-[#C8B9AA] text-[#444444] font-bold shadow-xs border-[#444444]/20'
                  : 'bg-[#D1C7B8] text-[#5C5245] hover:text-[#444444] hover:bg-[#C8B9AA]/20 border-[#444444]/15'
              }`}
            >
              2. 3D Projective Drum
            </button>
            <button
              onClick={() => setActiveTab('bezier')}
              className={`px-4 py-2 rounded-full border transition-all cursor-pointer ${
                activeTab === 'bezier'
                  ? 'bg-[#C8B9AA] text-[#444444] font-bold shadow-xs border-[#444444]/20'
                  : 'bg-[#D1C7B8] text-[#5C5245] hover:text-[#444444] hover:bg-[#C8B9AA]/20 border-[#444444]/15'
              }`}
            >
              3. Elastic Bezier Pull
            </button>
            <button
              onClick={() => setActiveTab('lerp')}
              className={`px-4 py-2 rounded-full border transition-all cursor-pointer ${
                activeTab === 'lerp'
                  ? 'bg-[#C8B9AA] text-[#444444] font-bold shadow-xs border-[#444444]/20'
                  : 'bg-[#D1C7B8] text-[#5C5245] hover:text-[#444444] hover:bg-[#C8B9AA]/20 border-[#444444]/15'
              }`}
            >
              4. LERP Cursor Peeker
            </button>
            <button
              onClick={() => setActiveTab('hamburger')}
              className={`px-4 py-2 rounded-full border transition-all cursor-pointer ${
                activeTab === 'hamburger'
                  ? 'bg-[#C8B9AA] text-[#444444] font-bold shadow-xs border-[#444444]/20'
                  : 'bg-[#D1C7B8] text-[#5C5245] hover:text-[#444444] hover:bg-[#C8B9AA]/20 border-[#444444]/15'
              }`}
            >
              5. Hamburger Morphs
            </button>
          </div>
        </div>

        {/* ========================================================
            2. ANIMATION ENGINES DEMONSTRATION
            ======================================================== */}
        <div className="space-y-12 sm:space-y-16">
          
          {/* Engine 1: Verlet Cloth / Silk Ribbon */}
          {(activeTab === 'all' || activeTab === 'cloth') && (
            <section id="cloth" className="space-y-3">
              <SilkRibbonCanvas />
            </section>
          )}

          {/* Engine 2: 3D Projective Drum */}
          {(activeTab === 'all' || activeTab === 'wheel') && (
            <section id="wheel" className="space-y-3">
              <Gateau3DWheel />
            </section>
          )}

          {/* Engine 3: Elastic Bezier Morphing */}
          {(activeTab === 'all' || activeTab === 'bezier') && (
            <section id="bezier" className="space-y-3">
              <ElasticBezierPanel />
            </section>
          )}

          {/* Engine 4: LERP Cursor Floating Portal */}
          {(activeTab === 'all' || activeTab === 'lerp') && (
            <section id="lerp" className="space-y-3">
              <LerpIngredientPeeker />
            </section>
          )}

          {/* Engine 5: Interactive Hamburger Styles Showcase */}
          {(activeTab === 'all' || activeTab === 'hamburger') && (
            <section id="hamburger" className="space-y-3">
              <HamburgerStylesShowcase />
            </section>
          )}

        </div>

        {/* ========================================================
            3. ENGINEERING SPECS & VERIFICATION FOOTER
            ======================================================== */}
        <div className="border-t border-[#444444]/10 pt-8 sm:pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-['Plus_Jakarta_Sans',sans-serif] text-[#5C5245]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#005243]" />
            <span>Pure React 19 + TypeScript + Direct DOM rAF (Zero VDOM Re-render Thrash)</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-[#444444] font-bold hover:text-[#C8B9AA] underline underline-offset-4"
            >
              Return to Homepage
            </Link>
            <Link
              href="/order"
              className="text-[#444444] font-bold hover:text-[#C8B9AA] underline underline-offset-4"
            >
              View Atelier Catalog
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
