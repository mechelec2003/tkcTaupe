'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { PRODUCTS, type Product } from '../../data/inventory';
import { useCart } from '../../context/CartContext';

type OrderStep = 'welcome' | 'location' | 'categories' | 'menu';
type FulfillmentMode = 'delivery' | 'pickup';
type CityChoice = 'Gurugram' | 'Delhi NCR';
type OrderCategoryId = 'cakes' | 'strawberry' | 'pudding-tubs' | 'small-serves';

interface OrderCategory {
  id: OrderCategoryId;
  title: string;
  image: string;
  items: Product[];
}

const GURUGRAM_AREAS = [
  'DLF Phase 4 (Super Mart 1)',
  'DLF Phase 1, 2 & 3',
  'Golf Course Road & Sector 42',
  'Sushant Lok Phase 1',
  'DLF Cyber City & Phase 5',
  'Nirvana Country & Sector 50',
];

function OrderHeader({
  fulfillmentMode,
  selectedOutletArea,
  totalCount,
  navDrawerOpen,
  setNavDrawerOpen,
  setStep,
  setIsCartOpen,
}: {
  fulfillmentMode: FulfillmentMode;
  selectedOutletArea: string;
  totalCount: number;
  navDrawerOpen: boolean;
  setNavDrawerOpen: (open: boolean) => void;
  setStep: (step: OrderStep) => void;
  setIsCartOpen: (open: boolean) => void;
}) {
  return (
    <>
      <header className="bg-[#C8B9AA] text-[#FAF8F5] sticky top-0 z-40 shadow-xs border-b border-[#444444]/10">
        <div className="max-w-2xl mx-auto px-4 py-3.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setNavDrawerOpen(true)}
            className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-black/10 transition-colors cursor-pointer"
            aria-label="Open order navigation"
          >
            <svg className="w-6 h-6 stroke-[#FAF8F5] fill-none" viewBox="0 0 24 24" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setStep('location')}
            className="px-3 py-1 rounded-full bg-[#FAF8F5]/18 hover:bg-[#FAF8F5]/28 text-[#FAF8F5] text-xs font-['Cormorant_Garamond',serif] font-bold tracking-[0.14em] uppercase inline-flex items-center gap-1.5 cursor-pointer transition-colors truncate max-w-[220px]"
          >
            <svg className="w-3.5 h-3.5 stroke-current fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="truncate">
              {fulfillmentMode === 'delivery' ? 'Delivery' : 'Pick Up'} · {selectedOutletArea}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative w-10 h-10 flex items-center justify-center rounded-md hover:bg-black/10 transition-colors cursor-pointer"
            aria-label="View bag"
          >
            <svg className="w-6 h-6 stroke-[#FAF8F5] fill-none" viewBox="0 0 24 24" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            {totalCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#444444] text-[#FAF8F5] text-[10px] font-bold flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Quick Order Slide Drawer */}
      {navDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#211C17]/50 backdrop-blur-[1px] flex"
          onClick={() => setNavDrawerOpen(false)}
        >
          <div
            className="w-72 bg-[#FAF8F5] text-[#444444] h-full p-6 flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#D1C7B8]">
                <span className="font-['Cormorant_Garamond',serif] text-base font-bold tracking-[0.16em] uppercase text-[#6E5F51]">
                  THE KREME CAKERY
                </span>
                <button
                  type="button"
                  onClick={() => setNavDrawerOpen(false)}
                  className="w-8 h-8 flex items-center justify-center text-[#5C5245] hover:text-[#444444] cursor-pointer"
                  aria-label="Close navigation"
                >
                  ✕
                </button>
              </div>

              <div className="mt-5 space-y-1 font-['Cormorant_Garamond',serif] text-base font-bold tracking-[0.1em] uppercase">
                <button
                  type="button"
                  onClick={() => {
                    setStep('welcome');
                    setNavDrawerOpen(false);
                  }}
                  className="w-full text-left py-2.5 px-2 rounded hover:bg-[#D1C7B8]/30 cursor-pointer"
                >
                  Switch Delivery / Pick Up
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep('location');
                    setNavDrawerOpen(false);
                  }}
                  className="w-full text-left py-2.5 px-2 rounded hover:bg-[#D1C7B8]/30 cursor-pointer"
                >
                  Change City / Area
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep('categories');
                    setNavDrawerOpen(false);
                  }}
                  className="w-full text-left py-2.5 px-2 rounded hover:bg-[#D1C7B8]/30 cursor-pointer"
                >
                  All Categories
                </button>
                <div className="my-2 border-t border-[#D1C7B8]/70" />
                <Link href="/" className="block py-2.5 px-2 rounded hover:bg-[#D1C7B8]/30">
                  Home
                </Link>
                <Link href="/custom-cakes" className="block py-2.5 px-2 rounded hover:bg-[#D1C7B8]/30">
                  Custom Cakes
                </Link>
                <Link href="/store" className="block py-2.5 px-2 rounded hover:bg-[#D1C7B8]/30">
                  Full Atelier Catalog
                </Link>
                <Link href="/contact" className="block py-2.5 px-2 rounded hover:bg-[#D1C7B8]/30">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="text-xs font-['EB_Garamond',serif] text-[#5C5245] border-t border-[#D1C7B8] pt-3">
              DLF Super Mart - 1, Phase 4, Gurugram
              <br />
              Open 1:00 PM – 11:00 PM
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function OrderPage() {
  const { cartItems, addToCart, updateQuantity, setIsCartOpen, totalCount, subtotal } = useCart();

  const [step, setStep] = useState<OrderStep>('welcome');
  const [fulfillmentMode, setFulfillmentMode] = useState<FulfillmentMode>('delivery');
  const [selectedCity, setSelectedCity] = useState<CityChoice>('Gurugram');
  const [cityModalOpen, setCityModalOpen] = useState(false);
  const [areaQuery, setAreaQuery] = useState('');
  const [selectedOutletArea, setSelectedOutletArea] = useState('Gurugram · DLF Phase 4');

  const [expandedCategories, setExpandedCategories] = useState<Record<OrderCategoryId, boolean>>({
    cakes: true,
    strawberry: false,
    'pudding-tubs': false,
    'small-serves': false,
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [menuSearchQuery, setMenuSearchQuery] = useState('');
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);

  // Organize TKC catalog into the 4 requested categories
  const orderCategories: OrderCategory[] = useMemo(() => {
    const cakes = PRODUCTS.filter((p) => p.category === 'Cakes');
    const puddingTubs = PRODUCTS.filter(
      (p) => p.category === 'Mousse & Pudding' || p.category === 'Tresleches'
    );
    const smallServes = PRODUCTS.filter(
      (p) =>
        p.category === 'Pastries' ||
        p.category === 'French Toast' ||
        p.category === 'Buttercake' ||
        p.category === 'Cold Coffee'
    );

    return [
      {
        id: 'cakes',
        title: 'Cakes',
        image: '/assets/menu/hazelnut-dark-chocolate-cake.jpg',
        items: cakes,
      },
      {
        id: 'strawberry',
        title: 'Strawberry Menu',
        image: '/assets/menu/rose-tres-leches.jpg',
        items: [],
      },
      {
        id: 'pudding-tubs',
        title: 'Pudding Tubs',
        image: '/assets/menu/nutella-cheesecake-mousse.jpg',
        items: puddingTubs,
      },
      {
        id: 'small-serves',
        title: 'Small Serves',
        image: '/assets/menu/chocolate-biscoff-pastry.jpg',
        items: smallServes,
      },
    ];
  }, []);

  const filteredAreaSuggestions = useMemo(() => {
    const q = areaQuery.trim().toLowerCase();
    if (!q) return GURUGRAM_AREAS;
    return GURUGRAM_AREAS.filter((area) => area.toLowerCase().includes(q));
  }, [areaQuery]);

  const handleSelectFulfillment = (mode: FulfillmentMode) => {
    setFulfillmentMode(mode);
    setStep('location');
    setCityModalOpen(true);
  };

  const handleSelectOutlet = (areaLabel?: string) => {
    setSelectedOutletArea(areaLabel || 'Gurugram · DLF Phase 4');
    setStep('categories');
  };

  const handleSelectCategory = (catId: OrderCategoryId) => {
    setExpandedCategories({
      cakes: catId === 'cakes',
      strawberry: catId === 'strawberry',
      'pudding-tubs': catId === 'pudding-tubs',
      'small-serves': catId === 'small-serves',
    });
    setStep('menu');
  };

  const toggleAccordion = (catId: OrderCategoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }));
  };

  const getCartLineForProduct = (productId: string) =>
    cartItems.find((item) => item.product.id === productId);

  const filterProducts = (items: Product[]) => {
    let result = items;
    if (onlyBestsellers) {
      result = result.filter((p) => p.isBestseller);
    }
    if (menuSearchQuery.trim()) {
      const q = menuSearchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return result;
  };

  // ============================================================================
  // STEP 1: WELCOME SCREEN
  // ============================================================================
  if (step === 'welcome') {
    return (
      <div className="min-h-screen bg-[#C8B9AA] text-[#444444] flex flex-col justify-between px-5 py-8 sm:py-12">
        <div className="max-w-md w-full mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-['Cormorant_Garamond',serif] text-xs font-bold tracking-[0.18em] uppercase text-[#444444]/80 hover:text-[#444444] min-h-[40px]"
          >
            <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
            <span>Back to Home</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative w-10 h-10 flex items-center justify-center rounded-full border border-[#444444]/25 text-[#444444] hover:bg-[#FAF8F5]/40 transition-colors cursor-pointer"
            aria-label="Open Atelier Bag"
          >
            <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#444444] text-[#FAF8F5] text-[10px] font-bold flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </button>
        </div>

        <div className="max-w-md w-full mx-auto flex flex-col items-center text-center my-auto py-8">
          {/* Framed Brand Wordmark Box */}
          <div className="border border-[#FAF8F5]/80 px-8 sm:px-10 py-5 mb-9">
            <div className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-normal tracking-[0.22em] uppercase text-[#FAF8F5]">
              THE KREME CAKERY
            </div>
            <div className="mt-1.5 font-['Cormorant_Garamond',serif] text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#FAF8F5]/90">
              CAKES &amp; DESSERTS · GURUGRAM
            </div>
          </div>

          <h1 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-[32px] font-bold text-[#444444] tracking-[0.03em] mb-8">
            Welcome to The Kreme Cakery!
          </h1>

          {/* Stacked Pill Buttons: DELIVERY / PICK UP */}
          <div className="w-full max-w-[310px] flex flex-col gap-4">
            <button
              type="button"
              onClick={() => handleSelectFulfillment('delivery')}
              className="w-full py-3.5 px-6 rounded-2xl border-2 border-[#444444]/75 text-[#444444] font-['Cormorant_Garamond',serif] text-sm font-bold tracking-[0.22em] uppercase hover:bg-[#FAF8F5] hover:border-[#FAF8F5] transition-all cursor-pointer min-h-[52px]"
            >
              DELIVERY
            </button>

            <button
              type="button"
              onClick={() => handleSelectFulfillment('pickup')}
              className="w-full py-3.5 px-6 rounded-2xl border-2 border-[#444444]/75 text-[#444444] font-['Cormorant_Garamond',serif] text-sm font-bold tracking-[0.22em] uppercase hover:bg-[#FAF8F5] hover:border-[#FAF8F5] transition-all cursor-pointer min-h-[52px]"
            >
              PICK UP
            </button>
          </div>

          {/* Instagram & Map Pin Quick Icons */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <a
              href="https://www.instagram.com/thekremecakery/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center text-[#444444]/85 hover:text-[#FAF8F5] transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://maps.google.com/?q=DLF+Super+Mart+1+DLF+Phase+4+Gurugram"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center text-[#444444]/85 hover:text-[#FAF8F5] transition-colors"
              aria-label="Gurugram Atelier Location"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="text-center font-['Plus_Jakarta_Sans',sans-serif] text-[11px] tracking-wide text-[#444444]/75">
          100% Pure Vegetarian · Fresh Daily 1:00 PM – 11:00 PM
        </div>
      </div>
    );
  }

  // ============================================================================
  // STEP 2: CITY & OUTLET SELECTOR (With City Selection Modal)
  // ============================================================================
  if (step === 'location') {
    return (
      <div className="min-h-screen bg-[#FAF8F5] text-[#444444] relative">
        <div className="max-w-lg mx-auto px-4 pt-5 pb-16">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-6">
            <button
              type="button"
              onClick={() => setStep('welcome')}
              className="inline-flex items-center gap-1.5 font-['Cormorant_Garamond',serif] text-xs font-bold tracking-[0.16em] uppercase text-[#5C5245] hover:text-[#444444] cursor-pointer min-h-[40px]"
            >
              <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>Back</span>
            </button>

            <div className="inline-flex items-center rounded-full border border-[#D1C7B8] bg-[#FAF8F5] p-0.5 text-[11px] font-['Cormorant_Garamond',serif] font-bold uppercase tracking-[0.14em]">
              <button
                type="button"
                onClick={() => setFulfillmentMode('delivery')}
                className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                  fulfillmentMode === 'delivery' ? 'bg-[#C8B9AA] text-[#444444]' : 'text-[#5C5245]'
                }`}
              >
                Delivery
              </button>
              <button
                type="button"
                onClick={() => setFulfillmentMode('pickup')}
                className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                  fulfillmentMode === 'pickup' ? 'bg-[#C8B9AA] text-[#444444]' : 'text-[#5C5245]'
                }`}
              >
                Pick Up
              </button>
            </div>
          </div>

          {/* Centered Framed Wordmark */}
          <div className="flex justify-center mb-7">
            <div className="border border-[#C8B9AA] px-7 py-3.5 text-center">
              <div className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold tracking-[0.2em] uppercase text-[#6E5F51]">
                THE KREME CAKERY
              </div>
              <div className="font-['Cormorant_Garamond',serif] text-[9px] tracking-[0.24em] uppercase text-[#6E5F51]/85 mt-0.5">
                CAKES &amp; DESSERTS
              </div>
            </div>
          </div>

          {/* City Selector Chip */}
          <div className="mb-4">
            <button
              type="button"
              onClick={() => setCityModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D1C7B8] bg-white hover:border-[#C8B9AA] text-sm font-['EB_Garamond',serif] text-[#444444] shadow-2xs cursor-pointer transition-colors"
            >
              <svg className="w-4 h-4 stroke-[#5C5245] fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{selectedCity}</span>
            </button>
          </div>

          {/* Building / Street / Area Search Input */}
          <div className="flex items-stretch rounded-lg border border-[#D1C7B8] bg-white shadow-2xs overflow-hidden mb-5">
            <input
              type="text"
              value={areaQuery}
              onChange={(e) => setAreaQuery(e.target.value)}
              placeholder="Search for a building, street name, or area"
              className="flex-1 px-4 py-3 text-sm sm:text-base font-['EB_Garamond',serif] text-[#444444] placeholder-[#5C5245]/70 bg-transparent focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (!areaQuery.trim()) setAreaQuery('DLF Phase 4');
              }}
              className="px-3.5 border-l border-[#D1C7B8]/60 flex items-center justify-center hover:bg-[#FAF8F5] cursor-pointer transition-colors"
              aria-label="Use Gurugram Atelier area"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#6E5F51" />
                <circle cx="12" cy="9" r="2.7" fill="#FAF8F5" />
              </svg>
            </button>
          </div>

          {/* Quick Gurugram Area Suggestions if searching */}
          {areaQuery.trim().length > 0 && filteredAreaSuggestions.length > 0 && (
            <div className="mb-5 bg-white border border-[#D1C7B8] rounded-xl divide-y divide-[#D1C7B8]/40 shadow-xs">
              {filteredAreaSuggestions.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => {
                    setAreaQuery(area);
                    handleSelectOutlet(area);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm font-['EB_Garamond',serif] text-[#444444] hover:bg-[#FAF8F5] flex items-center justify-between cursor-pointer"
                >
                  <span>{area}</span>
                  <span className="text-xs font-['Cormorant_Garamond',serif] uppercase tracking-wider font-bold text-[#6E5F51]">
                    Select →
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Active Gurugram Outlet Card */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => handleSelectOutlet(areaQuery.trim() ? `Gurugram · ${areaQuery.trim()}` : 'Gurugram · DLF Phase 4')}
              className="w-full text-left bg-white border border-[#D1C7B8] hover:border-[#C8B9AA] rounded-xl p-4 shadow-xs hover:shadow-md transition-all flex items-center gap-4 cursor-pointer group"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 border border-[#C8B9AA]/70 bg-[#FAF8F5] flex flex-col items-center justify-center p-2 text-center">
                <span className="font-['Cormorant_Garamond',serif] text-xs font-bold tracking-[0.16em] uppercase text-[#6E5F51] leading-tight">
                  THE KREME
                </span>
                <span className="font-['Cormorant_Garamond',serif] text-[10px] tracking-[0.18em] uppercase text-[#6E5F51] mt-0.5">
                  CAKERY
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <h2 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold text-[#444444] group-hover:text-[#6E5F51] transition-colors">
                  The Kreme Cakery, Gurugram
                </h2>
                <p className="font-['EB_Garamond',serif] text-sm text-[#5C5245] mt-1">
                  DLF Super Mart - 1, DLF City Phase 4
                </p>
                <div className="mt-2 inline-flex items-center gap-2 text-[11px] font-['Plus_Jakarta_Sans',sans-serif] text-[#6E5F51] font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#005243]" />
                  <span>Open · 1:00 PM – 11:00 PM</span>
                </div>
              </div>
            </button>

            {/* Info Banner (matches Image 3 callout style in TKC's warm palette) */}
            <div className="rounded-xl bg-[#D1C7B8]/45 border border-[#C8B9AA] px-4 py-3.5 flex items-start gap-3 text-sm font-['EB_Garamond',serif] text-[#444444]">
              <svg className="w-5 h-5 stroke-[#6E5F51] fill-none shrink-0 mt-0.5" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              <span>
                {selectedCity === 'Delhi NCR'
                  ? 'Outlets in New Delhi are coming soon. You can still place your order above from our Gurugram Atelier.'
                  : `Fresh chilled ${fulfillmentMode === 'delivery' ? 'delivery across Gurugram' : 'atelier pick up in DLF Phase 4'} · 1:00 PM – 11:00 PM.`}
              </span>
            </div>
          </div>
        </div>

        {/* Select a City Modal / Bottom Sheet (Image 2) */}
        {cityModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#211C17]/60 backdrop-blur-[1px] flex items-end sm:items-center justify-center"
            onClick={() => setCityModalOpen(false)}
          >
            <div
              className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-lg p-6 pb-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-center gap-2 mb-5">
                <svg className="w-5 h-5 stroke-[#444444] fill-none" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <h2 className="font-['Cormorant_Garamond',serif] text-2xl font-bold text-[#444444]">
                  Select a city
                </h2>
              </div>

              <div className="grid grid-cols-2 border border-[#D1C7B8] rounded-xl overflow-hidden divide-x divide-[#D1C7B8]">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCity('Gurugram');
                    setCityModalOpen(false);
                  }}
                  className={`py-6 px-4 flex flex-col items-center justify-center gap-2.5 cursor-pointer transition-colors ${
                    selectedCity === 'Gurugram' ? 'bg-[#FAF8F5]' : 'bg-white hover:bg-[#FAF8F5]'
                  }`}
                >
                  {/* Minimal Landmark Sketch Icon */}
                  <svg className="w-9 h-9 stroke-[#444444] fill-none" viewBox="0 0 36 36" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 30h24" />
                    <path d="M9 30V14h18v16" />
                    <path d="M14 30v-8a4 4 0 0 1 8 0v8" />
                    <path d="M7 14h22" />
                    <path d="M11 10h14v4H11z" />
                    <path d="M14 7h8" />
                  </svg>
                  <span className="font-['EB_Garamond',serif] text-base text-[#444444]">
                    Gurugram <span className="text-xs text-[#5C5245]">(1)</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCity('Delhi NCR');
                    setCityModalOpen(false);
                  }}
                  className={`py-6 px-4 flex flex-col items-center justify-center gap-2.5 cursor-pointer transition-colors ${
                    selectedCity === 'Delhi NCR' ? 'bg-[#FAF8F5]' : 'bg-white hover:bg-[#FAF8F5]'
                  }`}
                >
                  <svg className="w-9 h-9 stroke-[#444444]/70 fill-none" viewBox="0 0 36 36" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 30h24" />
                    <path d="M10 30V13h16v17" />
                    <path d="M14 30v-7a4 4 0 0 1 8 0v7" />
                    <path d="M8 13h20" />
                    <path d="M13 9h10v4H13z" />
                  </svg>
                  <span className="font-['EB_Garamond',serif] text-base text-[#5C5245]">
                    Delhi NCR <span className="text-xs">(Soon)</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // STEP 3: 4-CATEGORY BANNER MENU (Image 4)
  // ============================================================================
  if (step === 'categories') {
    return (
      <div className="min-h-screen bg-[#FAF8F5] text-[#444444] pb-24">
        <OrderHeader
          fulfillmentMode={fulfillmentMode}
          selectedOutletArea={selectedOutletArea}
          totalCount={totalCount}
          navDrawerOpen={navDrawerOpen}
          setNavDrawerOpen={setNavDrawerOpen}
          setStep={setStep}
          setIsCartOpen={setIsCartOpen}
        />

        <div className="max-w-lg mx-auto px-4 pt-7 pb-8">
          <div className="text-center mb-7">
            <h1 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl font-semibold text-[#6E5F51] tracking-[0.03em]">
              {fulfillmentMode === 'delivery' ? 'Delivery Menu' : 'Pick Up Menu'}
            </h1>
            <p className="font-['EB_Garamond',serif] text-sm sm:text-base text-[#5C5245] mt-1">
              Select your category below.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {orderCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className="relative w-full h-32 sm:h-36 rounded-2xl overflow-hidden shadow-md group cursor-pointer text-center focus:outline-none focus:ring-2 focus:ring-[#C8B9AA]"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#211C17]/48 group-hover:bg-[#211C17]/38 transition-colors" />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
                  <span className="font-['Cormorant_Garamond',serif] text-2xl sm:text-[30px] font-bold text-[#FAF8F5] tracking-[0.04em] drop-shadow-sm">
                    {cat.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Sticky Bag Bar if items in cart */}
        {totalCount > 0 && (
          <div className="fixed bottom-4 inset-x-0 px-4 z-30 pointer-events-none">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="pointer-events-auto max-w-lg mx-auto w-full bg-[#444444] hover:bg-[#525252] text-[#FAF8F5] rounded-xl px-5 py-3.5 shadow-xl flex items-center justify-between cursor-pointer transition-colors"
            >
              <span className="font-['Cormorant_Garamond',serif] text-sm font-bold tracking-[0.14em] uppercase">
                {totalCount} {totalCount === 1 ? 'Item' : 'Items'} · ₹{subtotal.toLocaleString('en-IN')}
              </span>
              <span className="font-['Cormorant_Garamond',serif] text-xs font-bold tracking-[0.18em] uppercase">
                View Bag →
              </span>
            </button>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // STEP 4: ACCORDION CATEGORY DROPDOWNS & HORIZONTAL SPLIT ITEM CARDS (Image 5)
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#444444] pb-28">
      <OrderHeader
        fulfillmentMode={fulfillmentMode}
        selectedOutletArea={selectedOutletArea}
        totalCount={totalCount}
        navDrawerOpen={navDrawerOpen}
        setNavDrawerOpen={setNavDrawerOpen}
        setStep={setStep}
        setIsCartOpen={setIsCartOpen}
      />

      <div className="max-w-lg mx-auto px-4 pt-4">
        {/* Top Utility Bar: Search + Filter + Menu Pill */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D1C7B8]/70">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                searchOpen || menuSearchQuery
                  ? 'bg-[#C8B9AA] border-[#C8B9AA] text-[#444444]'
                  : 'bg-[#EFEAE0] border-[#D1C7B8] text-[#444444] hover:bg-[#D1C7B8]/50'
              }`}
              aria-label="Search menu items"
            >
              <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setOnlyBestsellers((prev) => !prev)}
              className={`h-10 px-3 rounded-full border flex items-center gap-1.5 cursor-pointer transition-colors text-xs font-['Cormorant_Garamond',serif] font-bold uppercase tracking-[0.12em] ${
                onlyBestsellers
                  ? 'bg-[#C8B9AA] border-[#C8B9AA] text-[#444444]'
                  : 'bg-[#EFEAE0] border-[#D1C7B8] text-[#444444] hover:bg-[#D1C7B8]/50'
              }`}
              aria-label="Filter bestsellers"
              aria-pressed={onlyBestsellers}
            >
              <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
              {onlyBestsellers && <span>Bestsellers</span>}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setStep('categories')}
            className="bg-[#444444] hover:bg-[#525252] text-[#FAF8F5] px-5 py-2 rounded-full font-['Cormorant_Garamond',serif] text-sm font-bold tracking-[0.08em] cursor-pointer transition-colors min-h-[38px]"
          >
            Menu
          </button>
        </div>

        {/* Inline Expandable Search Input */}
        {searchOpen && (
          <div className="pt-3 pb-1">
            <div className="flex items-center rounded-lg border border-[#D1C7B8] bg-white px-3 py-2">
              <input
                type="text"
                value={menuSearchQuery}
                onChange={(e) => setMenuSearchQuery(e.target.value)}
                placeholder="Search cakes, chocolate, tiramisu, coffee..."
                className="flex-1 text-sm font-['EB_Garamond',serif] text-[#444444] placeholder-[#5C5245]/70 bg-transparent focus:outline-none"
                autoFocus
              />
              {menuSearchQuery && (
                <button
                  type="button"
                  onClick={() => setMenuSearchQuery('')}
                  className="text-xs text-[#5C5245] hover:text-[#444444] px-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}

        {/* 4 Category Dropdown Accordions */}
        <div className="divide-y divide-[#D1C7B8]">
          {orderCategories.map((cat) => {
            const visibleItems = filterProducts(cat.items);
            const hasActiveSearch = menuSearchQuery.trim().length > 0 || onlyBestsellers;
            const isOpen = hasActiveSearch ? visibleItems.length > 0 : expandedCategories[cat.id];

            return (
              <section key={cat.id} className="py-1">
                <button
                  type="button"
                  onClick={() => toggleAccordion(cat.id)}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-baseline gap-2">
                    <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-[26px] font-semibold text-[#6E5F51] group-hover:text-[#444444] transition-colors">
                      {cat.title}
                    </h2>
                    <span className="font-['EB_Garamond',serif] text-sm text-[#5C5245]">
                      {cat.id === 'strawberry'
                        ? '(Seasonal)'
                        : `(${hasActiveSearch ? visibleItems.length : cat.items.length})`}
                    </span>
                  </div>

                  <svg
                    className={`w-5 h-5 stroke-[#6E5F51] fill-none transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {isOpen && (
                  <div className="pb-5 space-y-4">
                    {cat.id === 'strawberry' ? (
                      <div className="bg-white border border-[#D1C7B8] rounded-xl p-5 shadow-2xs space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-['Cormorant_Garamond',serif] text-base font-bold uppercase tracking-[0.12em] text-[#444444]">
                            Seasonal Strawberry Collection
                          </span>
                          <span className="inline-flex items-center justify-center w-3.5 h-3.5 border border-[#005243] bg-white rounded-[2px] shrink-0" title="100% Pure Vegetarian">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#005243]" />
                          </span>
                        </div>
                        <p className="font-['EB_Garamond',serif] text-sm text-[#5C5245] leading-relaxed">
                          Our fresh Mahabaleshwar strawberry entremets and chilled berry tubs rotate seasonally. For pre-orders or bespoke strawberry celebration cakes, reach out directly to our Gurugram Atelier.
                        </p>
                        <a
                          href="https://wa.me/918510015799?text=Hi%20The%20Kreme%20Cakery!%20I%20would%20like%20to%20inquire%20about%20the%20Strawberry%20Menu."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-miam-rose min-h-[40px] inline-flex items-center text-xs"
                        >
                          INQUIRE ON WHATSAPP
                        </a>
                      </div>
                    ) : visibleItems.length === 0 ? (
                      <p className="font-['EB_Garamond',serif] text-sm text-[#5C5245] py-2">
                        No matching items in {cat.title}.
                      </p>
                    ) : (
                      visibleItems.map((product) => {
                        const cartLine = getCartLineForProduct(product.id);
                        return (
                          <div
                            key={product.id}
                            className="bg-white border border-[#D1C7B8]/90 rounded-xl overflow-hidden shadow-2xs grid grid-cols-12 min-h-[155px]"
                          >
                            {/* Left: Product Photo + Bestseller Tag */}
                            <Link
                              href={`/product/${product.id}`}
                              className="col-span-5 relative bg-[#D1C7B8]/25 overflow-hidden block"
                            >
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                              />
                              {product.isBestseller && (
                                <span className="absolute top-0 left-0 bg-[#6E5F51] text-[#FAF8F5] text-[9px] font-['Plus_Jakarta_Sans',sans-serif] font-bold tracking-[0.14em] uppercase px-2.5 py-1 shadow-xs">
                                  BESTSELLER
                                </span>
                              )}
                            </Link>

                            {/* Right: Title, Veg Dot, Description, Price & ADD */}
                            <div className="col-span-7 p-3.5 flex flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <Link href={`/product/${product.id}`} className="group/item">
                                    <h3 className="font-['Cormorant_Garamond',serif] text-sm sm:text-base font-bold uppercase tracking-[0.06em] text-[#444444] group-hover/item:text-[#6E5F51] leading-snug">
                                      {product.name}
                                    </h3>
                                  </Link>
                                  {product.isVegetarian && (
                                    <span
                                      className="inline-flex items-center justify-center w-3.5 h-3.5 border border-[#005243] bg-white rounded-[2px] shrink-0 mt-0.5"
                                      title="100% Pure Vegetarian"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#005243]" />
                                    </span>
                                  )}
                                </div>

                                <p className="font-['EB_Garamond',serif] text-xs sm:text-[13px] text-[#5C5245] line-clamp-2 mt-1 leading-snug">
                                  {product.description}
                                </p>
                              </div>

                              <div className="pt-3 flex items-center justify-between gap-2">
                                <div>
                                  <span className="font-['Plus_Jakarta_Sans',sans-serif] text-sm sm:text-base font-bold text-[#444444]">
                                    ₹{product.price.toLocaleString('en-IN')}
                                  </span>
                                  {product.weight && (
                                    <span className="block font-['Plus_Jakarta_Sans',sans-serif] text-[10px] text-[#5C5245]">
                                      {product.weight}
                                    </span>
                                  )}
                                </div>

                                {cartLine ? (
                                  <div className="inline-flex items-center border border-[#C8B9AA] bg-[#FAF8F5] rounded-xs">
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(cartLine.id, -1)}
                                      className="px-2.5 py-1 text-sm font-bold text-[#444444] hover:bg-[#D1C7B8]/40 cursor-pointer"
                                      aria-label={`Decrease quantity of ${product.name}`}
                                    >
                                      −
                                    </button>
                                    <span className="px-2 text-xs font-['Plus_Jakarta_Sans',sans-serif] font-bold text-[#444444]">
                                      {cartLine.quantity}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(cartLine.id, 1)}
                                      className="px-2.5 py-1 text-sm font-bold text-[#444444] hover:bg-[#D1C7B8]/40 cursor-pointer"
                                      aria-label={`Increase quantity of ${product.name}`}
                                    >
                                      +
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => addToCart(product)}
                                    className="px-3.5 py-1.5 font-['Cormorant_Garamond',serif] text-xs font-bold tracking-[0.16em] uppercase text-[#6E5F51] hover:text-[#444444] hover:bg-[#FAF8F5] border border-[#D1C7B8] rounded-xs cursor-pointer transition-colors"
                                  >
                                    ADD
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>

      {/* Floating View Bag Bar */}
      {totalCount > 0 && (
        <div className="fixed bottom-4 inset-x-0 px-4 z-30 pointer-events-none">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="pointer-events-auto max-w-lg mx-auto w-full bg-[#444444] hover:bg-[#525252] text-[#FAF8F5] rounded-xl px-5 py-3.5 shadow-xl flex items-center justify-between cursor-pointer transition-colors"
          >
            <span className="font-['Cormorant_Garamond',serif] text-sm font-bold tracking-[0.14em] uppercase">
              {totalCount} {totalCount === 1 ? 'Item' : 'Items'} · ₹{subtotal.toLocaleString('en-IN')}
            </span>
            <span className="font-['Cormorant_Garamond',serif] text-xs font-bold tracking-[0.18em] uppercase">
              View Bag →
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
