import React, { useState } from 'react';
import { FestiveShowcaseCarousel } from './FestiveShowcaseCarousel';
import { THEME_PRESETS } from './presets';
import { ShowcaseTheme } from './types';

/**
 * Interactive Demo Component
 * 
 * Provides an interactive live playground to test theme presets,
 * responsive carousel behaviors, and card click actions.
 */
export const FestiveCarouselDemo: React.FC = () => {
  const [selectedThemeKey, setSelectedThemeKey] = useState<keyof typeof THEME_PRESETS>('atelier');
  const [autoplayMs, setAutoplayMs] = useState<number>(4000);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const currentTheme: ShowcaseTheme = THEME_PRESETS[selectedThemeKey];

  return (
    <div className="w-full min-h-screen bg-slate-900 text-slate-100 p-4 sm:p-8 flex flex-col items-center">
      {/* Playground Header */}
      <div className="max-w-4xl w-full text-center mb-8">
        <span className="text-xs uppercase tracking-widest text-amber-400 font-bold px-3 py-1 bg-amber-400/10 rounded-full border border-amber-400/20">
          Standalone Component Preview
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-2 tracking-tight">
          Festive & Celebration Carousel
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
          Test out pre-built theme presets, inspect custom brand adaptations, and experiment with autoplay timings.
        </p>
      </div>

      {/* Control Panel */}
      <div className="max-w-4xl w-full bg-slate-800/80 backdrop-blur border border-slate-700/60 rounded-2xl p-4 sm:p-6 mb-8 flex flex-wrap items-center justify-between gap-4">
        {/* Preset Picker */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Select Theme Preset
          </label>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(THEME_PRESETS) as Array<keyof typeof THEME_PRESETS>).map((key) => {
              const theme = THEME_PRESETS[key];
              const isSelected = selectedThemeKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedThemeKey(key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 shadow-md font-bold'
                      : 'bg-slate-700/60 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {theme.name || key}
                </button>
              );
            })}
          </div>
        </div>

        {/* Autoplay Controls */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Autoplay Interval
          </label>
          <div className="flex items-center gap-2">
            {[
              { label: 'Off', val: 0 },
              { label: '3s', val: 3000 },
              { label: '4s', val: 4000 },
              { label: '6s', val: 6000 },
            ].map(({ label, val }) => (
              <button
                key={label}
                type="button"
                onClick={() => setAutoplayMs(val)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  autoplayMs === val
                    ? 'bg-indigo-500 text-white shadow-sm'
                    : 'bg-slate-700/60 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Rendered Live Component */}
      <div className="w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl border border-slate-700/80 mb-8 bg-black/20">
        <FestiveShowcaseCarousel
          theme={currentTheme}
          autoplayInterval={autoplayMs}
          sectionTitle="Curated Festive Collections"
          sectionSubtitle="Handcrafted confections, artisanal gift boxes, and bespoke celebration hampers."
          onCardAction={(card) => {
            setLastAction(`Clicked CTA for "${card.titleLine1} ${card.titleLine2}" (Target: ${card.buttonLink})`);
          }}
        />
      </div>

      {/* Feedback Toast / Status */}
      {lastAction && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium animate-fade-in mb-8">
          ✓ {lastAction}
        </div>
      )}

      {/* Code Snippet Helper */}
      <div className="max-w-4xl w-full bg-slate-800/40 border border-slate-700/40 rounded-xl p-4 text-xs font-mono text-slate-400">
        <div className="text-slate-300 font-bold mb-2">How to render this theme in your project:</div>
        <pre className="overflow-x-auto text-amber-300">
{`import { FestiveShowcaseCarousel, ${selectedThemeKey}Theme } from './festive-celebration-carousel';

export default function MyPage() {
  return (
    <FestiveShowcaseCarousel
      theme={${selectedThemeKey}Theme}
      autoplayInterval={${autoplayMs}}
    />
  );
}`}
        </pre>
      </div>
    </div>
  );
};
