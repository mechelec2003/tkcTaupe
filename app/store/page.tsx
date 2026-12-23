'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS } from '../../data/inventory';
import { ProductCard } from '../../components/ProductCard';
import { ParisianAtelierDivider } from '../../components/ParisianAtelierDivider';

const SORT_OPTIONS: { id: 'featured' | 'price-asc' | 'price-desc' | 'rating'; label: string }[] = [
  { id: 'featured', label: 'Featured Collection' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Highest Rated' },
];

function StoreContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const filterParam = searchParams.get('filter');

  const [activeCategory, setActiveCategory] = useState<string>(categoryParam || 'all');
  const [selectedSort, setSelectedSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [sortOpen, setSortOpen] = useState(false);
  const [gridCols, setGridCols] = useState<4 | 5>(4);
  const sortRef = useRef<HTMLDivElement>(null);

  // Close sort dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSortOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Sync category param
  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
    } else if (filterParam === 'bestseller') {
      setActiveCategory('bestsellers');
    }
  }, [categoryParam, filterParam]);

  // Filtering products
  let filtered = [...PRODUCTS];

  if (activeCategory === 'bestsellers') {
    filtered = filtered.filter((p) => p.isBestseller);
  } else if (activeCategory === 'Festive') {
    filtered = filtered.filter(
      (p) =>
        p.category === 'Tresleches' ||
        p.category === 'Mousse & Pudding' ||
        p.category === 'Cakes' ||
        p.category === 'Buttercake'
    );
  } else if (activeCategory !== 'all') {
    filtered = filtered.filter((p) => p.category === activeCategory);
  }

  // Sorting
  if (selectedSort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (selectedSort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (selectedSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Get Page Title
  const getPageTitle = () => {
    if (activeCategory === 'Festive') return 'Christmas & New Year Favorites';
    if (activeCategory === 'bestsellers') return 'Bestsellers Collection';
    if (activeCategory === 'Cakes') return 'Celebration Cakes';
    if (activeCategory === 'Pastries') return 'Artisanal Pastries';
    if (activeCategory === 'Tresleches') return 'Tres Leches Collection';
    if (activeCategory === 'Mousse & Pudding') return 'Mousse & Puddings';
    if (activeCategory === 'French Toast') return 'Brioche French Toast';
    if (activeCategory === 'Buttercake') return 'Pure Buttercakes';
    if (activeCategory === 'Cold Coffee') return 'Cold Coffee & Frappes';
    return 'Atelier Creations';
  };

  const getPageSubtitle = () => {
    if (activeCategory === 'Festive') return 'Celebrate Christmas & the New Year with 100% pure vegetarian cakes, tres leches, and winter indulgences.';
    if (activeCategory === 'bestsellers') return 'Our most cherished and requested creations across Gurugram & Delhi NCR.';
    if (activeCategory === 'Cold Coffee') return 'Slow-steeped cold brews, creamy frappes, and artisanal coffee pairings.';
    return 'Handcrafted 100% pure vegetarian cakes, pastries, and chilled desserts made fresh daily.';
  };

  return (
    <div className="bg-[#D1C7B8] min-h-screen text-[#444444]">
      
      {/* ========================================================
          CATALOG SPLIT HEADER BANNER (Warm French Hazelnut #C8B9AA)
          ======================================================== */}
      <section className="bg-[#C8B9AA] border-b border-[#444444]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-0 lg:min-h-[360px]">
          
          {/* Left: Flatlay Photography */}
          <div className="lg:col-span-6 relative overflow-hidden bg-[#C8B9AA] h-48 sm:h-64 lg:h-full">
            <img
              src="/assets/variant4/catalog_flatlay.jpg"
              alt="Artisanal Patisserie Flatlay"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Right: Editorial Title Panel (Warm Hazelnut #C8B9AA) */}
          <div className="lg:col-span-6 flex flex-col justify-center items-center text-center p-6 py-10 sm:p-14">
            <span className="font-['Cormorant_Garamond',serif] text-xs sm:text-sm tracking-[0.22em] uppercase font-bold text-[#5C5245] block mb-2">
              LA COLLECTION
            </span>
            <h1 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.18em] text-[#444444] mb-3">
              {getPageTitle()}
            </h1>
            <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#5C5245] max-w-lg leading-relaxed mb-6 font-normal">
              {getPageSubtitle()}
            </p>

            {/* Breadcrumb info */}
            <div className="flex items-center gap-2 text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] text-[#5C5245] font-bold">
              <span>Home</span>
              <span>·</span>
              <span className="text-[#444444]">Online Atelier Store</span>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          CATEGORY FILTER BAR & CONTROLS (Canvas Ecru #D1C7B8)
          ======================================================== */}
      <div className="md:sticky md:top-[64px] lg:top-[72px] z-30 bg-[#D1C7B8]/95 backdrop-blur-md border-b border-[#444444]/10 py-4 sm:py-5 px-3.5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-3.5">
          
          {/* Category Pills - Clean centered wrap so every category stays visible without horizontal scrollbars */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
            role="tablist"
            aria-label="Product categories"
          >
            {[
              { id: 'all', label: 'All Delights' },
              { id: 'bestsellers', label: 'Bestsellers' },
              { id: 'Cakes', label: 'Celebration Cakes' },
              { id: 'Pastries', label: 'Pastries' },
              { id: 'Tresleches', label: 'Tres Leches' },
              { id: 'Mousse & Pudding', label: 'Mousse & Puddings' },
              { id: 'French Toast', label: 'French Toast' },
              { id: 'Buttercake', label: 'Buttercakes' },
              { id: 'Cold Coffee', label: 'Cold Coffee' },
            ].map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 sm:px-5 py-2 min-h-[42px] whitespace-nowrap transition-colors rounded-full cursor-pointer inline-flex items-center font-['Cormorant_Garamond',serif] text-[13px] sm:text-[14px] font-bold tracking-[0.07em] border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#444444]/40 ${
                    isActive
                      ? 'bg-[#C8B9AA] text-[#444444] border-[#444444]/30'
                      : 'bg-[#D1C7B8] text-[#525252] hover:text-[#444444] hover:bg-[#C8B9AA]/25 border-[#444444]/15'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Utility Row: Bespoke Sort Dropdown & Grid Switcher */}
          <div className="flex items-center justify-end gap-3 pt-2.5 border-t border-[#444444]/10">
            
            {/* Bespoke Atelier Sort Dropdown */}
            <div className="relative flex items-center gap-2" ref={sortRef}>
              <span className="text-[11px] sm:text-xs font-['Cormorant_Garamond',serif] text-[#5C5245] uppercase tracking-[0.16em] font-bold">
                Sort By
              </span>
              <button
                type="button"
                onClick={() => setSortOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={sortOpen}
                aria-label="Sort products by"
                className="bg-[#D1C7B8] border border-[#444444]/20 hover:border-[#444444]/40 rounded-lg px-3.5 py-2 min-h-[40px] text-[13.5px] sm:text-sm font-['Cormorant_Garamond',serif] text-[#444444] font-bold tracking-[0.05em] inline-flex items-center justify-between gap-3 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#444444]/40"
              >
                <span>{SORT_OPTIONS.find((opt) => opt.id === selectedSort)?.label}</span>
                <svg
                  className={`w-3.5 h-3.5 stroke-[#444444] fill-none transition-transform duration-200 shrink-0 ${
                    sortOpen ? 'rotate-180' : ''
                  }`}
                  viewBox="0 0 24 24"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {sortOpen && (
                <ul
                  role="listbox"
                  aria-label="Sort options"
                  className="absolute right-0 top-full mt-1.5 w-52 bg-[#D1C7B8] border border-[#444444]/20 rounded-xl shadow-lg py-1.5 z-50"
                >
                  {SORT_OPTIONS.map((opt) => {
                    const active = selectedSort === opt.id;
                    return (
                      <li key={opt.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSort(opt.id);
                            setSortOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-[14px] font-['Cormorant_Garamond',serif] tracking-[0.04em] flex items-center justify-between cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#C8B9AA]/30 text-[#444444] font-bold'
                              : 'text-[#444444] hover:bg-[#C8B9AA]/15 font-semibold'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {active && (
                            <svg
                              className="w-3.5 h-3.5 stroke-[#444444] fill-none shrink-0"
                              viewBox="0 0 24 24"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Grid Column Toggles */}
            <div className="hidden sm:flex items-center gap-1 border border-[#444444]/15 rounded-lg p-0.5 bg-[#D1C7B8]" role="group" aria-label="Catalog layout display options">
              <button
                onClick={() => setGridCols(4)}
                className={`w-9 h-9 flex items-center justify-center rounded-xs transition-colors cursor-pointer ${
                  gridCols === 4 ? 'bg-[#C8B9AA] text-[#444444] shadow-xs' : 'text-[#5C5245] hover:text-[#444444]'
                }`}
                title="4 Column Grid"
                aria-label="4 Column Grid"
                aria-pressed={gridCols === 4}
              >
                <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="7" height="7" x="3" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="14" rx="1" />
                  <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
              </button>
              <button
                onClick={() => setGridCols(5)}
                className={`w-9 h-9 flex items-center justify-center rounded-xs transition-colors cursor-pointer ${
                  gridCols === 5 ? 'bg-[#C8B9AA] text-[#444444] shadow-xs' : 'text-[#5C5245] hover:text-[#444444]'
                }`}
                title="5 Column Grid"
                aria-label="5 Column Grid"
                aria-pressed={gridCols === 5}
              >
                <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="4" height="4" x="3" y="3" rx="1" />
                  <rect width="4" height="4" x="10" y="3" rx="1" />
                  <rect width="4" height="4" x="17" y="3" rx="1" />
                  <rect width="4" height="4" x="3" y="10" rx="1" />
                  <rect width="4" height="4" x="10" y="10" rx="1" />
                  <rect width="4" height="4" x="17" y="10" rx="1" />
                  <rect width="4" height="4" x="3" y="17" rx="1" />
                  <rect width="4" height="4" x="10" y="17" rx="1" />
                  <rect width="4" height="4" x="17" y="17" rx="1" />
                </svg>
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* ========================================================
          CATALOG PRODUCTS GRID
          ======================================================== */}
      <section className="py-10 sm:py-14 px-4 sm:px-8 max-w-7xl mx-auto">
        {filtered.length === 0 ? (
          <div className="py-24 text-center space-y-3">
            <p className="font-['Cormorant_Garamond',serif] text-xl italic text-[#5C5245]">
              No delights found matching this filter criteria.
            </p>
            <button
              onClick={() => setActiveCategory('all')}
              className="btn-miam-rect"
            >
              RESET ALL FILTERS
            </button>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              gridCols === 5
                ? 'lg:grid-cols-5 md:grid-cols-3'
                : 'lg:grid-cols-4 md:grid-cols-3'
            } gap-5 sm:gap-6`}
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Bottom Parisian Atelier Divider Ribbon */}
      <ParisianAtelierDivider />

    </div>
  );
}

export default function StorePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#D1C7B8] flex items-center justify-center font-['Cormorant_Garamond',serif] text-lg text-[#444444]">Loading Atelier Collection...</div>}>
      <StoreContent />
    </Suspense>
  );
}
