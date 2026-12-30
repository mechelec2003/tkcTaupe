'use client';

import React, { useState, useRef, useEffect } from 'react';

interface Ingredient {
  id: string;
  name: string;
  origin: string;
  notes: string;
  image: string;
  tag: string;
}

const INGREDIENTS: Ingredient[] = [
  {
    id: 'choc',
    name: '54% Belgian Dark Chocolate',
    origin: 'Callebaut Atelier · Wieze, Belgium',
    notes: 'Velvety roast profile with hints of wild berry and dark caramel. Forms the spine of our chocolate ganaches.',
    image: '/assets/menu/chocolate-biscoff-pastry.jpg',
    tag: 'Single-Origin Cocoa',
  },
  {
    id: 'hazel',
    name: 'Piedmont Roasted Hazelnuts',
    origin: 'Langhe Hills · Piedmont, Italy',
    notes: 'P.G.I. certified slow-roasted hazelnuts, stone-ground with caramelized raw cane sugar for praline crunch.',
    image: '/assets/menu/hazelnut-chocolate-pastry.jpg',
    tag: 'Artisanal Praline',
  },
  {
    id: 'saffron',
    name: 'Kashmiri Golden Saffron',
    origin: 'Pampore Plateau · Kashmir, India',
    notes: 'Hand-picked autumnal stigmas steeped in organic full-cream milk, imparting a golden glow and floral warmth.',
    image: '/assets/menu/rose-tres-leches.jpg',
    tag: 'Botanical Harvest',
  },
  {
    id: 'mascarpone',
    name: 'Italian Mascarpone & Espresso',
    origin: 'Lombardy, Italy · Dark Roast Arabica',
    notes: 'Triple-whipped sweet curd folded into fresh espresso reduction for an unhurried, weightless mousse texture.',
    image: '/assets/menu/tiramisu-pastry.jpg',
    tag: 'Classic Tiramisu',
  },
];

export const LerpIngredientPeeker: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [smoothPos, setSmoothPos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number | null>(null);

  // LERP animation loop on requestAnimationFrame
  useEffect(() => {
    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const animate = () => {
      setSmoothPos((prev) => ({
        x: lerp(prev.x, mousePos.x, 0.16),
        y: lerp(prev.y, mousePos.y, 0.16),
      }));
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [mousePos]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative w-full rounded-xl overflow-hidden border border-[#C8B9AA]/40 bg-[#D1C7B8] shadow-sm flex flex-col ${className}`}
    >
      {/* Header bar */}
      <div className="p-4 sm:p-5 border-b border-[#444444]/10 bg-[#D1C7B8]/70 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3 z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#005243] animate-pulse" />
            <h3 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold tracking-[0.14em] uppercase text-[#444444]">
              4. Low-Pass LERP Cursor Following Portal
            </h3>
          </div>
          <p className="font-['EB_Garamond',serif] text-xs sm:text-sm text-[#5C5245] italic mt-0.5">
            Mathematical Linear Interpolation (α = 0.16) on rAF for butter-smooth cursor following with optical blur-to-focus transitions.
          </p>
        </div>
      </div>

      {/* Floating Cursor Portal (Absolute inside container) */}
      <div
        className="pointer-events-none absolute z-40 overflow-hidden rounded-sm shadow-2xl transition-all duration-300"
        style={{
          transform: `translate3d(${smoothPos.x + 24}px, ${smoothPos.y - 120}px, 0)`,
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.85,
        }}
      >
        <div className="relative w-[280px] h-[190px] bg-[#D1C7B8] rounded-sm overflow-hidden border border-[#C8B9AA]/60 shadow-xl">
          {INGREDIENTS.map((item, idx) => (
            <div
              key={item.id}
              className="absolute inset-0 w-full h-full transition-all duration-500 ease-out"
              style={{
                opacity: hoveredIndex === idx ? 1 : 0,
                transform: hoveredIndex === idx ? 'scale(1)' : 'scale(1.12)',
                filter: hoveredIndex === idx ? 'blur(0px)' : 'blur(12px)',
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-3 flex flex-col justify-end text-white">
                <span className="text-[9px] uppercase tracking-widest font-['Cormorant_Garamond',serif] text-[#C8B9AA] font-bold">
                  {item.tag}
                </span>
                <span className="text-xs font-['EB_Garamond',serif] italic line-clamp-1">
                  {item.origin}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ingredient Row List */}
      <div className="p-6 sm:p-10 divide-y divide-[#444444]/10">
        {INGREDIENTS.map((ing, idx) => {
          const isCurrent = hoveredIndex === idx;
          return (
            <div
              key={ing.id}
              onMouseEnter={() => {
                setHoveredIndex(idx);
                setIsVisible(true);
              }}
              onMouseLeave={() => {
                setHoveredIndex(null);
                setIsVisible(false);
              }}
              className="group py-5 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative"
            >
              {/* Row hover highlight pill */}
              <div
                className={`absolute inset-0 -mx-3 px-3 rounded-xs bg-[#C8B9AA]/15 transition-opacity duration-300 pointer-events-none ${
                  isCurrent ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#C8B9AA] font-['Cormorant_Garamond',serif] tracking-wider">
                    0{idx + 1}
                  </span>
                  <h4 className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-bold text-[#444444] group-hover:text-[#C8B9AA] transition-colors">
                    {ing.name}
                  </h4>
                </div>
                <p className="font-['EB_Garamond',serif] text-sm text-[#5C5245] italic mt-0.5 max-w-lg">
                  {ing.notes}
                </p>
              </div>

              <div className="relative z-10 text-left sm:text-right shrink-0">
                <span className="text-xs font-['Cormorant_Garamond',serif] font-bold uppercase tracking-[0.16em] text-[#444444]/80 block">
                  {ing.origin.split('·')[0]}
                </span>
                <span className="text-[11px] font-['Plus_Jakarta_Sans',sans-serif] text-[#5C5245]">
                  {ing.tag}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
