'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS, type Product } from '../../data/inventory';
import { useCart } from '../../context/CartContext';

type OrderStep = 'welcome' | 'location' | 'categories' | 'menu';
type FulfillmentMode = 'delivery' | 'pickup';
type CityChoice = 'Gurugram' | 'Delhi NCR';
type OrderCategoryId =
  | 'cakes'
  | 'strawberry'
  | 'pudding-tubs'
  | 'tres-leches'
  | 'cheese-cakes'
  | 'tea-cakes'
  | 'swiss-rolls'
  | 'small-serves';

interface OrderCategory {
  id: OrderCategoryId;
  title: string;
  image: string;
  items: Product[];
  seasonalNote?: {
    heading: string;
    description: string;
    whatsappMessage: string;
  };
}

const GURUGRAM_AREAS = [
  'DLF Phase 4 (Super Mart 1)',
  'DLF Phase 1, 2 & 3',
  'Golf Course Road & Sector 42',
  'Sushant Lok Phase 1',
  'DLF Cyber City & Phase 5',
  'Nirvana Country & Sector 50',
];

const DELHI_NCR_AREAS = [
  'South Delhi (GK, Defence Colony & Hauz Khas)',
  'Vasant Kunj & Saket',
  'Lutyens & Central Delhi',
  'West Delhi & Punjabi Bagh',
  'Noida & NCR',
];

const SESSION_PREFS_KEY = 'tkc_order_prefs_v1';

function getOrderCategoryForProduct(product: Product): OrderCategoryId {
  if (
    product.id === 'cake-chocolate-strawberry' ||
    product.id === 'cake-strawberry-charlotte'
  ) {
    return 'strawberry';
  }
  if (product.category === 'Cakes') return 'cakes';
  if (product.category === 'Tresleches') return 'tres-leches';
  if (product.category === 'Mousse & Pudding') return 'pudding-tubs';
  if (product.category === 'Cheesecakes') return 'cheese-cakes';
  if (product.category === 'Swiss Rolls') return 'swiss-rolls';
  if (product.category === 'Buttercake') return 'tea-cakes';
  return 'small-serves';
}

function resolveOrderCategoryFromParam(param: string | null): OrderCategoryId | null {
  if (!param) return null;
  const normalized = param.trim().toLowerCase();
  if (normalized === 'cakes' || normalized === 'celebration cakes') return 'cakes';
  if (normalized === 'strawberry' || normalized === 'strawberry menu') return 'strawberry';
  if (
    normalized === 'pudding-tubs' ||
    normalized === 'pudding tubs' ||
    normalized === 'mousse & pudding' ||
    normalized === 'festive'
  ) {
    return 'pudding-tubs';
  }
  if (
    normalized === 'tres-leches' ||
    normalized === 'tres leches' ||
    normalized === 'tresleches'
  ) {
    return 'tres-leches';
  }
  if (
    normalized === 'cheese-cakes' ||
    normalized === 'cheese cakes' ||
    normalized === 'cheesecake' ||
    normalized === 'cheesecakes'
  ) {
    return 'cheese-cakes';
  }
  if (normalized === 'tea-cakes' || normalized === 'tea cakes' || normalized === 'buttercake') {
    return 'tea-cakes';
  }
  if (normalized === 'swiss-rolls' || normalized === 'swiss rolls') return 'swiss-rolls';
  if (
    normalized === 'small-serves' ||
    normalized === 'small serves' ||
    normalized === 'pastries'
  ) {
    return 'small-serves';
  }
  return null;
}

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
              <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-[#FAF8F5] text-[#444444] text-[10px] font-bold flex items-center justify-center shadow-xs">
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
            className="w-72 bg-[#D1C7B8] text-[#444444] h-full p-6 flex flex-col justify-between shadow-2xl border-r border-[#444444]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#444444]/15">
                <span className="font-['Cormorant_Garamond',serif] text-base font-bold tracking-[0.14em] uppercase whitespace-nowrap text-[#444444]">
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
                  className="w-full text-left py-2.5 px-2 rounded hover:bg-[#FAF8F5]/60 cursor-pointer transition-colors"
                >
                  Switch Delivery / Pick Up
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep('location');
                    setNavDrawerOpen(false);
                  }}
                  className="w-full text-left py-2.5 px-2 rounded hover:bg-[#FAF8F5]/60 cursor-pointer transition-colors"
                >
                  Change City / Area
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep('categories');
                    setNavDrawerOpen(false);
                  }}
                  className="w-full text-left py-2.5 px-2 rounded hover:bg-[#FAF8F5]/60 cursor-pointer transition-colors"
                >
                  All Categories
                </button>
                <div className="my-2 border-t border-[#444444]/15" />
                <Link href="/" className="block py-2.5 px-2 rounded hover:bg-[#FAF8F5]/60 transition-colors">
                  Home
                </Link>
                <Link href="/custom-cakes" className="block py-2.5 px-2 rounded hover:bg-[#FAF8F5]/60 transition-colors">
                  Custom Cakes
                </Link>
                <Link href="/about" className="block py-2.5 px-2 rounded hover:bg-[#FAF8F5]/60 transition-colors">
                  About Us
                </Link>
                <Link href="/contact" className="block py-2.5 px-2 rounded hover:bg-[#FAF8F5]/60 transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="text-xs font-['EB_Garamond',serif] text-[#5C5245] border-t border-[#444444]/15 pt-3">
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

function ProductCardGallery({
  product,
  onOpenModal,
}: {
  product: Product;
  onOpenModal: () => void;
}) {
  const gallery =
    product.images && product.images.length > 0 ? product.images : [product.image];
  const [idx, setIdx] = useState(0);

  return (
    <div className="col-span-5 relative bg-[#D1C7B8]/25 overflow-hidden">
      <button
        type="button"
        onClick={onOpenModal}
        className="w-full h-full block cursor-pointer text-left"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={gallery[idx]}
          alt={product.name}
          className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </button>

      {gallery.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
            }}
            aria-label={`Previous photo of ${product.name}`}
            className="absolute left-1.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FAF8F5]/85 hover:bg-white text-[#444444] flex items-center justify-center shadow-xs cursor-pointer"
          >
            <svg className="w-3 h-3 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIdx((prev) => (prev + 1) % gallery.length);
            }}
            aria-label={`Next photo of ${product.name}`}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FAF8F5]/85 hover:bg-white text-[#444444] flex items-center justify-center shadow-xs cursor-pointer"
          >
            <svg className="w-3 h-3 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
          <span className="pointer-events-none absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-[#211C17]/65 text-[#FAF8F5] text-[10px] font-['Plus_Jakarta_Sans',sans-serif] font-semibold">
            {idx + 1}/{gallery.length}
          </span>
        </>
      )}
    </div>
  );
}

function ProductQuickModal({
  product,
  onClose,
  onAddToCart,
}: {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number, weight: string) => void;
}) {
  const gallery =
    product.images && product.images.length > 0 ? product.images : [product.image];
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const defaultWeight =
    product.category === 'Cakes'
      ? `${product.weight || '650g'} (Standard)`
      : product.weight || 'Single Portion';
  const [selectedWeight, setSelectedWeight] = useState(defaultWeight);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setActivePhotoIdx(0);
  }, [product.id]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#211C17]/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#D1C7B8] text-[#444444] w-full max-w-lg rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl border border-[#444444]/20 max-h-[90vh] flex flex-col lining-nums [font-feature-settings:'lnum'_1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 sm:h-64 bg-[#C1BFB3]/35 shrink-0">
          <img
            src={gallery[activePhotoIdx]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActivePhotoIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                }
                aria-label="Previous product photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FAF8F5]/90 hover:bg-white text-[#444444] flex items-center justify-center shadow-sm cursor-pointer"
              >
                <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setActivePhotoIdx((prev) => (prev + 1) % gallery.length)}
                aria-label="Next product photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FAF8F5]/90 hover:bg-white text-[#444444] flex items-center justify-center shadow-sm cursor-pointer"
              >
                <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-[#211C17]/65 text-[#FAF8F5] text-[11px] font-['Plus_Jakarta_Sans',sans-serif] font-semibold">
                {activePhotoIdx + 1} / {gallery.length}
              </span>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FAF8F5]/90 hover:bg-white text-[#444444] flex items-center justify-center shadow-sm cursor-pointer"
            aria-label="Close item details"
          >
            ✕
          </button>
        </div>

        {gallery.length > 1 && (
          <div className="px-4 py-2.5 bg-[#C8B9AA]/45 border-b border-[#444444]/15 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0">
            {gallery.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActivePhotoIdx(i)}
                className={`w-12 h-12 rounded-md overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                  activePhotoIdx === i
                    ? 'border-[#444444] scale-105'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
                aria-label={`View photo ${i + 1} of ${product.name}`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-['Cormorant_Garamond',serif] text-[11px] uppercase tracking-[0.18em] font-bold text-[#5C5245]">
                {product.category}
              </span>
              <h2 className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-bold uppercase tracking-[0.08em] text-[#444444] mt-0.5 leading-snug">
                {product.name}
              </h2>
            </div>
            {product.isVegetarian && (
              <span
                className="inline-flex items-center justify-center w-4 h-4 border border-[#005243] bg-white rounded-[2px] shrink-0 mt-1"
                title="100% Pure Vegetarian"
              >
                <span className="w-2 h-2 rounded-full bg-[#005243]" />
              </span>
            )}
          </div>

          <div className="flex items-baseline gap-2">
            <span className="font-['Cormorant_Garamond',serif] text-2xl font-bold text-[#444444]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            <span className="font-['EB_Garamond',serif] text-xs italic text-[#5C5245]">
              100% Pure Vegetarian &amp; Eggfree · Inclusive of taxes
            </span>
          </div>

          <p className="font-['EB_Garamond',serif] text-sm sm:text-base text-[#525252] leading-relaxed">
            {product.description}
          </p>

          {product.category === 'Cakes' && (
            <div>
              <div className="text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#444444] mb-2">
                Select Size / Weight
              </div>
              <div className="flex flex-wrap gap-2">
                {[`${product.weight || '650g'} (Standard)`, '1.0kg (Celebration)'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setSelectedWeight(w)}
                    className={`px-3.5 py-2 text-xs font-['Cormorant_Garamond',serif] uppercase tracking-wider font-bold rounded-xs border cursor-pointer transition-colors ${
                      selectedWeight === w
                        ? 'bg-[#C8B9AA] text-[#444444] border-[#444444]/35'
                        : 'bg-[#FAF8F5] text-[#444444] border-[#444444]/15 hover:bg-white'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.ingredients && product.ingredients.length > 0 && (
            <div>
              <div className="text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#444444] mb-1.5">
                Key Ingredients
              </div>
              <div className="flex flex-wrap gap-1.5">
                {product.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="bg-[#FAF8F5] border border-[#444444]/15 text-[#525252] px-2.5 py-0.5 rounded-xs text-[11px] font-['Cormorant_Garamond',serif] font-semibold uppercase tracking-wider"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 sm:px-6 border-t border-[#444444]/15 bg-[#C8B9AA]/45 flex items-center gap-3 shrink-0">
          <div className="inline-flex items-center border border-[#444444]/20 bg-[#FAF8F5] rounded-xs h-11">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="px-3 h-full text-base font-bold text-[#444444] hover:bg-[#D1C7B8]/40 cursor-pointer"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="px-2.5 text-sm font-['Cormorant_Garamond',serif] font-bold text-[#444444]">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="px-3 h-full text-base font-bold text-[#444444] hover:bg-[#D1C7B8]/40 cursor-pointer"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product, qty, selectedWeight)}
            className="flex-1 h-11 bg-[#FAF8F5] hover:bg-white text-[#444444] border border-[#444444]/25 rounded-xs font-['Cormorant_Garamond',serif] text-xs sm:text-sm font-bold tracking-[0.16em] uppercase cursor-pointer transition-colors shadow-2xs"
          >
            ADD TO BAG · ₹{(product.price * qty).toLocaleString('en-IN')}
          </button>
        </div>
      </div>
    </div>
  );
}

function OrderContent() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product');
  const categoryParam = searchParams.get('category');

  const { cartItems, addToCart, updateQuantity, setIsCartOpen, totalCount, subtotal } = useCart();

  const targetProduct = useMemo(
    () =>
      productParam
        ? PRODUCTS.find((p) => p.id === productParam && p.category !== 'Cold Coffee') || null
        : null,
    [productParam]
  );

  const requestedCategory = useMemo(() => {
    if (targetProduct) return getOrderCategoryForProduct(targetProduct);
    return resolveOrderCategoryFromParam(categoryParam);
  }, [targetProduct, categoryParam]);

  const hasDeepLinkTarget = Boolean(targetProduct || requestedCategory);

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
    'tres-leches': false,
    'cheese-cakes': false,
    'tea-cakes': false,
    'swiss-rolls': false,
    'small-serves': false,
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [menuSearchQuery, setMenuSearchQuery] = useState('');
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  // If user already completed Welcome + Location in this tab session and arrives via a product/category link,
  // carry their selected mode & location forward directly into the menu + target product modal.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_PREFS_KEY);
      if (saved && hasDeepLinkTarget) {
        const parsed = JSON.parse(saved) as {
          mode?: FulfillmentMode;
          city?: CityChoice;
          area?: string;
        };
        if (parsed.mode) setFulfillmentMode(parsed.mode);
        if (parsed.city) setSelectedCity(parsed.city);
        if (parsed.area) setSelectedOutletArea(parsed.area);

        const targetCat = requestedCategory || 'cakes';
        setExpandedCategories({
          cakes: targetCat === 'cakes',
          strawberry: targetCat === 'strawberry',
          'pudding-tubs': targetCat === 'pudding-tubs',
          'tres-leches': targetCat === 'tres-leches',
          'cheese-cakes': targetCat === 'cheese-cakes',
          'tea-cakes': targetCat === 'tea-cakes',
          'swiss-rolls': targetCat === 'swiss-rolls',
          'small-serves': targetCat === 'small-serves',
        });
        setStep('menu');
        if (targetProduct) {
          setModalProduct(targetProduct);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, [hasDeepLinkTarget, requestedCategory, targetProduct]);

  // Organize TKC catalog into all 8 categories
  const orderCategories: OrderCategory[] = useMemo(() => {
    const cakes = PRODUCTS.filter(
      (p) =>
        p.category === 'Cakes' &&
        p.id !== 'cake-chocolate-strawberry' &&
        p.id !== 'cake-strawberry-charlotte'
    );
    const strawberryItems = PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes('strawberry')
    );
    const puddingTubs = PRODUCTS.filter((p) => p.category === 'Mousse & Pudding');
    const tresLeches = PRODUCTS.filter((p) => p.category === 'Tresleches');
    const cheesecakes = PRODUCTS.filter((p) => p.category === 'Cheesecakes');
    const teaCakes = PRODUCTS.filter((p) => p.category === 'Buttercake');
    const swissRolls = PRODUCTS.filter((p) => p.category === 'Swiss Rolls');
    const smallServes = PRODUCTS.filter((p) => p.category === 'Pastries');

    return [
      {
        id: 'cakes',
        title: 'Cakes',
        image: '/assets/menu/german-black-forest-cake.jpg',
        items: cakes,
      },
      {
        id: 'strawberry',
        title: 'Strawberry Menu',
        image: '/assets/menu/strawberry-charlotte-cake.jpg',
        items: strawberryItems,
      },
      {
        id: 'pudding-tubs',
        title: 'Pudding Tubs',
        image: '/assets/menu/matilda-tub.jpg',
        items: puddingTubs,
      },
      {
        id: 'tres-leches',
        title: 'Tres Leches',
        image: '/assets/menu/strawberry-tres-leches.jpg',
        items: tresLeches,
      },
      {
        id: 'cheese-cakes',
        title: 'Cheese Cakes',
        image: '/assets/menu/salted-caramel-cheesecake.jpg',
        items: cheesecakes,
      },
      {
        id: 'tea-cakes',
        title: 'Tea Cakes',
        image: '/assets/menu/intense-chocolate-cake.jpg',
        items: teaCakes,
      },
      {
        id: 'swiss-rolls',
        title: 'Swiss Rolls',
        image: '/assets/menu/vanilla-berry-swiss-roll.jpg',
        items: swissRolls,
      },
      {
        id: 'small-serves',
        title: 'Small Serves',
        image: '/assets/menu/hazelnut-chocolate-pastry.jpg',
        items: smallServes,
      },
    ];
  }, []);

  const filteredAreaSuggestions = useMemo(() => {
    const list = selectedCity === 'Gurugram' ? GURUGRAM_AREAS : DELHI_NCR_AREAS;
    const q = areaQuery.trim().toLowerCase();
    if (!q) return list;
    return list.filter((area) => area.toLowerCase().includes(q));
  }, [areaQuery, selectedCity]);

  const handleSelectFulfillment = (mode: FulfillmentMode) => {
    setFulfillmentMode(mode);
    setStep('location');
    setCityModalOpen(true);
  };

  const handleSelectOutlet = (areaLabel?: string) => {
    const resolvedArea = areaLabel || 'Gurugram · DLF Phase 4';
    setSelectedOutletArea(resolvedArea);
    try {
      sessionStorage.setItem(
        SESSION_PREFS_KEY,
        JSON.stringify({
          mode: fulfillmentMode,
          city: selectedCity,
          area: resolvedArea,
        })
      );
    } catch {
      // Ignore storage write errors
    }

    if (hasDeepLinkTarget) {
      const targetCat = requestedCategory || 'cakes';
      setExpandedCategories({
        cakes: targetCat === 'cakes',
        strawberry: targetCat === 'strawberry',
        'pudding-tubs': targetCat === 'pudding-tubs',
        'tres-leches': targetCat === 'tres-leches',
        'cheese-cakes': targetCat === 'cheese-cakes',
        'tea-cakes': targetCat === 'tea-cakes',
        'swiss-rolls': targetCat === 'swiss-rolls',
        'small-serves': targetCat === 'small-serves',
      });
      setStep('menu');
      if (targetProduct) {
        setModalProduct(targetProduct);
      }
      return;
    }

    setStep('categories');
  };

  const handleSelectCategory = (catId: OrderCategoryId) => {
    setExpandedCategories({
      cakes: catId === 'cakes',
      strawberry: catId === 'strawberry',
      'pudding-tubs': catId === 'pudding-tubs',
      'tres-leches': catId === 'tres-leches',
      'cheese-cakes': catId === 'cheese-cakes',
      'tea-cakes': catId === 'tea-cakes',
      'swiss-rolls': catId === 'swiss-rolls',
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
    if (!menuSearchQuery.trim()) return items;
    const q = menuSearchQuery.toLowerCase();
    return items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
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
            className="inline-flex items-center gap-1.5 font-['Cormorant_Garamond',serif] text-xs font-bold tracking-[0.18em] uppercase text-[#FAF8F5] hover:opacity-80 transition-opacity [text-shadow:0_1px_2px_rgba(33,28,23,0.35)] min-h-[40px]"
          >
            <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
            <span>Back to Home</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative w-10 h-10 flex items-center justify-center rounded-full border border-[#FAF8F5]/55 text-[#FAF8F5] hover:bg-[#FAF8F5]/15 transition-colors cursor-pointer [text-shadow:0_1px_2px_rgba(33,28,23,0.35)]"
            aria-label="Open Atelier Bag"
          >
            <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FAF8F5] text-[#444444] text-[10px] font-bold flex items-center justify-center shadow-xs font-['Plus_Jakarta_Sans',sans-serif] [text-shadow:none]">
                {totalCount}
              </span>
            )}
          </button>
        </div>

        <div className="max-w-md w-full mx-auto flex flex-col items-center text-center my-auto py-8">
          {/* Framed Brand Wordmark Box */}
          <div className="border border-[#FAF8F5]/80 px-5 sm:px-9 py-4 sm:py-5 mb-9 max-w-full">
            <div className="font-['Cormorant_Garamond',serif] text-[17px] min-[360px]:text-[19px] min-[400px]:text-[21px] sm:text-3xl font-normal tracking-[0.12em] sm:tracking-[0.20em] uppercase whitespace-nowrap text-[#FAF8F5]">
              THE KREME CAKERY
            </div>
            <div className="mt-1.5 font-['Cormorant_Garamond',serif] text-[10px] sm:text-[11px] tracking-[0.22em] sm:tracking-[0.26em] uppercase text-[#FAF8F5]/95">
              CAKERY &amp; PATISSERIE · GURUGRAM
            </div>
          </div>

          {targetProduct && (
            <div className="mb-4 px-4 py-1.5 rounded-full bg-[#FAF8F5] border border-[#444444]/15 font-['EB_Garamond',serif] text-xs sm:text-sm text-[#444444]">
              Selected: <span className="font-semibold">{targetProduct.name}</span>
            </div>
          )}

          <h1 className="font-['Cormorant_Garamond',serif] text-[18px] min-[360px]:text-[20px] sm:text-[28px] font-bold uppercase text-[#444444] tracking-[0.05em] sm:tracking-[0.06em] mb-8 leading-snug">
            WELCOME TO{' '}
            <span className="whitespace-nowrap">THE KREME CAKERY!</span>
          </h1>

          {/* Stacked Pill Buttons: DELIVERY / PICK UP */}
          <div className="w-full max-w-[310px] flex flex-col gap-4">
            <button
              type="button"
              onClick={() => handleSelectFulfillment('delivery')}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#FAF8F5] hover:bg-white border border-[#444444]/25 text-[#444444] font-['Cormorant_Garamond',serif] text-sm font-bold tracking-[0.22em] uppercase transition-all cursor-pointer min-h-[52px] shadow-xs"
            >
              DELIVERY
            </button>

            <button
              type="button"
              onClick={() => handleSelectFulfillment('pickup')}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#FAF8F5] hover:bg-white border border-[#444444]/25 text-[#444444] font-['Cormorant_Garamond',serif] text-sm font-bold tracking-[0.22em] uppercase transition-all cursor-pointer min-h-[52px] shadow-xs"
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
              className="w-10 h-10 flex items-center justify-center text-[#FAF8F5] hover:text-[#444444] transition-colors"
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
              className="w-10 h-10 flex items-center justify-center text-[#FAF8F5] hover:text-[#444444] transition-colors"
              aria-label="Gurugram Atelier Location"
            >
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="text-center font-['EB_Garamond',serif] text-xs sm:text-sm tracking-wide text-[#444444]/85">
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
      <div className="min-h-screen bg-[#D1C7B8] text-[#444444] relative">
        <div className="max-w-lg mx-auto px-4 pt-5 pb-16">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-6">
            <button
              type="button"
              onClick={() => setStep('welcome')}
              className="inline-flex items-center gap-1.5 font-['Cormorant_Garamond',serif] text-xs font-bold tracking-[0.16em] uppercase text-[#444444] hover:opacity-75 cursor-pointer min-h-[40px]"
            >
              <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>Back</span>
            </button>

            <div className="inline-flex items-center rounded-full border border-[#444444]/20 bg-[#FAF8F5] p-0.5 text-[11px] font-['Cormorant_Garamond',serif] font-bold uppercase tracking-[0.14em] shadow-2xs">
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
            <div className="border border-[#444444]/25 bg-[#C8B9AA]/45 px-5 sm:px-7 py-3.5 text-center max-w-full shadow-2xs">
              <div className="font-['Cormorant_Garamond',serif] text-[15px] min-[360px]:text-[17px] sm:text-xl font-bold tracking-[0.14em] sm:tracking-[0.2em] uppercase whitespace-nowrap text-[#444444]">
                THE KREME CAKERY
              </div>
              <div className="font-['Cormorant_Garamond',serif] text-[9px] tracking-[0.24em] uppercase text-[#5C5245] mt-0.5 font-semibold">
                CAKERY &amp; PATISSERIE · GURUGRAM
              </div>
            </div>
          </div>

          {/* City Selector Chip */}
          <div className="mb-4">
            <button
              type="button"
              onClick={() => setCityModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#444444]/20 bg-[#FAF8F5] hover:bg-white text-sm font-['EB_Garamond',serif] text-[#444444] shadow-2xs cursor-pointer transition-colors"
            >
              <svg className="w-4 h-4 stroke-[#5C5245] fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{selectedCity}</span>
            </button>
          </div>

          {/* Building / Street / Area Search Input */}
          <div className="flex items-stretch rounded-lg border border-[#444444]/20 bg-white shadow-2xs overflow-hidden mb-5">
            <input
              type="text"
              value={areaQuery}
              onChange={(e) => setAreaQuery(e.target.value)}
              placeholder="Search for a building, street name, or area"
              className="flex-1 px-4 py-3 text-sm sm:text-base font-['EB_Garamond',serif] text-[#444444] placeholder-[#5C5245]/75 bg-transparent focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (!areaQuery.trim()) {
                  setAreaQuery(selectedCity === 'Gurugram' ? 'Gurugram' : 'Delhi');
                }
              }}
              className="px-3.5 border-l border-[#444444]/15 flex items-center justify-center hover:bg-[#FAF8F5] cursor-pointer transition-colors"
              aria-label={`Use ${selectedCity} location`}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#444444" />
                <circle cx="12" cy="9" r="2.7" fill="#FAF8F5" />
              </svg>
            </button>
          </div>

          {/* Quick Gurugram Area Suggestions if searching */}
          {areaQuery.trim().length > 0 && filteredAreaSuggestions.length > 0 && (
            <div className="mb-5 bg-white border border-[#444444]/15 rounded-xl divide-y divide-[#444444]/10 shadow-xs">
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
                  <span className="text-xs font-['Cormorant_Garamond',serif] uppercase tracking-wider font-bold text-[#5C5245]">
                    Select →
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Store Outlet Cards */}
          <div className="space-y-4">
            {(selectedCity === 'Gurugram'
              ? [
                  { id: 'gurugram', name: 'THE KREME CAKERY, GURUGRAM', city: 'Gurugram' as CityChoice },
                  { id: 'delhi', name: 'THE KREME CAKERY, DELHI', city: 'Delhi NCR' as CityChoice },
                ]
              : [
                  { id: 'delhi', name: 'THE KREME CAKERY, DELHI', city: 'Delhi NCR' as CityChoice },
                  { id: 'gurugram', name: 'THE KREME CAKERY, GURUGRAM', city: 'Gurugram' as CityChoice },
                ]
            ).map((outlet) => (
              <button
                key={outlet.id}
                type="button"
                onClick={() => {
                  setSelectedCity(outlet.city);
                  handleSelectOutlet(
                    areaQuery.trim()
                      ? `${outlet.city} · ${areaQuery.trim()}`
                      : outlet.city === 'Gurugram'
                      ? 'Gurugram'
                      : 'Delhi'
                  );
                }}
                className="w-full text-left bg-[#FAF8F5] hover:bg-white border border-[#444444]/15 hover:border-[#444444]/35 rounded-xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="min-w-0">
                  <h2 className="font-['Cormorant_Garamond',serif] text-lg sm:text-xl font-bold uppercase tracking-[0.04em] text-[#444444] group-hover:text-[#5C5245] transition-colors">
                    {outlet.name}
                  </h2>
                  <div className="mt-2 inline-flex items-center gap-2 text-xs font-['EB_Garamond',serif] text-[#5C5245] font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#005243]" />
                    <span>Open · 1:00 PM – 11:00 PM</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Select a City Modal / Bottom Sheet */}
        {cityModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#211C17]/60 backdrop-blur-[1px] flex items-end sm:items-center justify-center"
            onClick={() => setCityModalOpen(false)}
          >
            <div
              className="bg-[#D1C7B8] rounded-t-3xl sm:rounded-2xl w-full max-w-lg p-6 pb-8 shadow-2xl border border-[#444444]/20"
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

              <div className="grid grid-cols-2 divide-x divide-[#444444]/15 border border-[#444444]/20 rounded-xl overflow-hidden shadow-xs">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCity('Gurugram');
                    setCityModalOpen(false);
                  }}
                  className={`py-6 px-4 flex flex-col items-center justify-center gap-2.5 cursor-pointer transition-colors ${
                    selectedCity === 'Gurugram' ? 'bg-white' : 'bg-[#FAF8F5] hover:bg-white'
                  }`}
                >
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
                    selectedCity === 'Delhi NCR' ? 'bg-white' : 'bg-[#FAF8F5] hover:bg-white'
                  }`}
                >
                  <svg className="w-9 h-9 stroke-[#444444] fill-none" viewBox="0 0 36 36" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 30h24" />
                    <path d="M10 30V12h16v18" />
                    <path d="M15 30v-7a3 3 0 0 1 6 0v7" />
                    <path d="M8 12h20" />
                    <path d="M12 8h12v4H12z" />
                    <path d="M18 5v3" />
                  </svg>
                  <span className="font-['EB_Garamond',serif] text-base text-[#444444]">
                    Delhi NCR <span className="text-xs text-[#5C5245]">(1)</span>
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
  // STEP 3: CATEGORY BANNER MENU
  // ============================================================================
  if (step === 'categories') {
    return (
      <div className="min-h-screen bg-[#D1C7B8] text-[#444444] pb-24">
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
            <h1 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl font-bold uppercase tracking-[0.14em] text-[#444444]">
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
                className="relative w-full h-32 sm:h-36 rounded-2xl overflow-hidden shadow-md border border-[#444444]/15 group cursor-pointer text-center focus:outline-none focus:ring-2 focus:ring-[#FAF8F5]"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#211C17]/48 group-hover:bg-[#211C17]/38 transition-colors" />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
                  <span className="font-['Cormorant_Garamond',serif] text-2xl sm:text-[30px] font-bold text-[#FAF8F5] tracking-[0.06em] uppercase drop-shadow-sm">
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
              className="pointer-events-auto max-w-lg mx-auto w-full bg-[#FAF8F5] hover:bg-white text-[#444444] border border-[#444444]/25 rounded-xl px-5 py-3.5 shadow-2xl flex items-center justify-between cursor-pointer transition-colors"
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
  // STEP 4: ACCORDION CATEGORY DROPDOWNS & HORIZONTAL SPLIT ITEM CARDS
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#D1C7B8] text-[#444444] pb-28 lining-nums [font-feature-settings:'lnum'_1]">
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
        {/* Top Utility Bar: Search + Menu Pill */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#444444]/15">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-colors shadow-2xs ${
                searchOpen || menuSearchQuery
                  ? 'bg-[#C8B9AA] border-[#444444]/30 text-[#444444]'
                  : 'bg-[#FAF8F5] border-[#444444]/20 text-[#444444] hover:bg-white'
              }`}
              aria-label="Search menu items"
            >
              <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setStep('categories')}
            className="bg-[#FAF8F5] hover:bg-white text-[#444444] border border-[#444444]/25 px-5 py-2 rounded-full font-['Cormorant_Garamond',serif] text-xs font-bold uppercase tracking-[0.14em] cursor-pointer transition-colors min-h-[38px] shadow-2xs"
          >
            Menu
          </button>
        </div>

        {/* Inline Expandable Search Input */}
        {searchOpen && (
          <div className="pt-3 pb-1">
            <div className="flex items-center rounded-lg border border-[#444444]/20 bg-white px-3 py-2 shadow-2xs">
              <input
                type="text"
                value={menuSearchQuery}
                onChange={(e) => setMenuSearchQuery(e.target.value)}
                placeholder="Search cakes, chocolate, tiramisu, tea cakes..."
                className="flex-1 text-sm font-['EB_Garamond',serif] text-[#444444] placeholder-[#5C5245]/75 bg-transparent focus:outline-none"
                autoFocus
              />
              {menuSearchQuery && (
                <button
                  type="button"
                  onClick={() => setMenuSearchQuery('')}
                  className="text-xs font-['Cormorant_Garamond',serif] font-bold uppercase tracking-wider text-[#5C5245] hover:text-[#444444] px-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}

        {/* Category Dropdown Accordions */}
        <div className="divide-y divide-[#444444]/15">
          {orderCategories.map((cat) => {
            const visibleItems = filterProducts(cat.items);
            const hasActiveSearch = menuSearchQuery.trim().length > 0;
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
                    <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-[26px] font-bold uppercase tracking-[0.06em] text-[#444444] group-hover:text-[#5C5245] transition-colors">
                      {cat.title}
                    </h2>
                    <span className="font-['EB_Garamond',serif] text-sm text-[#5C5245]">
                      {cat.seasonalNote
                        ? '(Pre-Order)'
                        : `(${hasActiveSearch ? visibleItems.length : cat.items.length})`}
                    </span>
                  </div>

                  <svg
                    className={`w-5 h-5 stroke-[#444444] fill-none transition-transform duration-300 ${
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
                    {cat.seasonalNote ? (
                      <div className="bg-[#FAF8F5] border border-[#444444]/15 rounded-xl p-5 shadow-xs space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-['Cormorant_Garamond',serif] text-base font-bold uppercase tracking-[0.12em] text-[#444444]">
                            {cat.seasonalNote.heading}
                          </span>
                          <span className="inline-flex items-center justify-center w-3.5 h-3.5 border border-[#005243] bg-white rounded-[2px] shrink-0" title="100% Pure Vegetarian">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#005243]" />
                          </span>
                        </div>
                        <p className="font-['EB_Garamond',serif] text-sm text-[#5C5245] leading-relaxed">
                          {cat.seasonalNote.description}
                        </p>
                        <a
                          href={`https://wa.me/918510015799?text=${encodeURIComponent(cat.seasonalNote.whatsappMessage)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-miam-rose !bg-white hover:!bg-[#C8B9AA]/30 !text-[#444444] !border-[#444444]/25 min-h-[40px] inline-flex items-center text-xs shadow-2xs"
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
                            key={`${cat.id}-${product.id}`}
                            className="bg-[#FAF8F5] hover:bg-white border border-[#444444]/15 rounded-xl overflow-hidden shadow-xs transition-colors grid grid-cols-12 min-h-[155px]"
                          >
                            {/* Left: Product Photo -> Opens In-Flow Quick Modal */}
                            <ProductCardGallery
                              product={product}
                              onOpenModal={() => setModalProduct(product)}
                            />

                            {/* Right: Title, Veg Dot, Description, Price & ADD */}
                            <div className="col-span-7 p-3.5 flex flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setModalProduct(product)}
                                    className="group/item text-left cursor-pointer"
                                  >
                                    <h3 className="font-['Cormorant_Garamond',serif] text-sm sm:text-base font-bold uppercase tracking-[0.06em] text-[#444444] group-hover/item:text-[#5C5245] leading-snug">
                                      {product.name}
                                    </h3>
                                  </button>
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
                                  <span className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold text-[#444444]">
                                    ₹{product.price.toLocaleString('en-IN')}
                                  </span>
                                  {product.weight && (
                                    <span className="block font-['EB_Garamond',serif] text-xs italic text-[#5C5245]">
                                      {product.weight}
                                    </span>
                                  )}
                                </div>

                                {cartLine ? (
                                  <div className="inline-flex items-center border border-[#444444]/20 bg-white rounded-xs">
                                    <button
                                      type="button"
                                      onClick={() => updateQuantity(cartLine.id, -1)}
                                      className="px-2.5 py-1 text-sm font-bold text-[#444444] hover:bg-[#D1C7B8]/40 cursor-pointer"
                                      aria-label={`Decrease quantity of ${product.name}`}
                                    >
                                      −
                                    </button>
                                    <span className="px-2 text-xs font-['Cormorant_Garamond',serif] font-bold text-[#444444]">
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
                                    className="px-3.5 py-1.5 font-['Cormorant_Garamond',serif] text-xs font-bold tracking-[0.16em] uppercase bg-white hover:bg-[#C8B9AA]/35 text-[#444444] border border-[#444444]/20 rounded-xs cursor-pointer transition-colors"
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

      {/* Product Detail Sheet inside the /order Flow */}
      {modalProduct && (
        <ProductQuickModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
          onAddToCart={(prod, qty, weight) => {
            addToCart(prod, qty, { weight });
            setModalProduct(null);
          }}
        />
      )}

      {/* Floating View Bag Bar */}
      {totalCount > 0 && (
        <div className="fixed bottom-4 inset-x-0 px-4 z-30 pointer-events-none">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="pointer-events-auto max-w-lg mx-auto w-full bg-[#FAF8F5] hover:bg-white text-[#444444] border border-[#444444]/25 rounded-xl px-5 py-3.5 shadow-2xl flex items-center justify-between cursor-pointer transition-colors"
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

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#D1C7B8] flex items-center justify-center font-['Cormorant_Garamond',serif] text-lg font-bold uppercase tracking-[0.16em] text-[#444444]">
          Loading Atelier Ordering...
        </div>
      }
    >
      <OrderContent />
    </Suspense>
  );
}
