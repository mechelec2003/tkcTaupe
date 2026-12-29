'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/inventory';

export const Header: React.FC = () => {
  const { totalCount, setIsCartOpen } = useCart();
  const router = useRouter();
  const pathname = usePathname();

  // Sherwin Williams Tony Taupe (#C8B9AA), Accessible Beige (#D1C7B8) & Mindful Gray (#C1BFB3)
  const navBg = 'bg-[#C8B9AA]';
  const dropdownHover = 'hover:bg-[#C1BFB3]/35';
  const searchStroke = 'stroke-[#444444]';
  const searchTagBg = 'bg-white hover:bg-[#FAF8F5]';
  const searchTagBorder = 'border-[#444444]/15';
  const searchResultHighlight = 'hover:bg-white hover:border-[#444444]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#444444]/40';

  const [storeOpen, setStoreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const storeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setStoreOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setStoreOpen(false);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const searchResults = searchQuery.trim()
    ? PRODUCTS.filter((p) =>
        p.category !== 'Cold Coffee' &&
        (p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  return (
    <>
      <header className="w-full sticky top-0 z-40 shadow-xs">
        {/* Main Navigation Bar (Tony Taupe #C8B9AA · Luminous Ivory Text #FAF8F5) */}
        <nav className={`${navBg} text-[#FAF8F5] px-2.5 sm:px-6 lg:px-10 py-6 sm:py-7 lg:py-8 border-b border-[#FAF8F5]/20 relative z-50`}>
          <div className="w-full flex items-center justify-between gap-1.5 sm:gap-4">
            
            {/* Mobile Menu & Search Buttons (< lg) */}
            <div className="flex sm:flex-1 items-center sm:justify-start gap-1 sm:gap-2 lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-11 h-11 flex flex-col items-center justify-center gap-[5px] text-[#FAF8F5] hover:bg-[#FAF8F5]/10 active:scale-95 transition-all duration-200 cursor-pointer border-0 outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F5] select-none group rounded-xs"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
                aria-expanded={mobileMenuOpen}
              >
                <span
                  className={`block h-[2px] bg-[#FAF8F5] rounded-full transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${
                    mobileMenuOpen ? 'w-6 rotate-45 translate-y-[7px]' : 'w-6'
                  }`}
                />
                <span
                  className={`block h-[2px] bg-[#FAF8F5] rounded-full transition-all duration-200 ease-out origin-center ${
                    mobileMenuOpen ? 'w-6 opacity-0 scale-x-0' : 'w-5 group-hover:w-6 opacity-100'
                  }`}
                />
                <span
                  className={`block h-[2px] bg-[#FAF8F5] rounded-full transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${
                    mobileMenuOpen ? 'w-6 -rotate-45 -translate-y-[7px]' : 'w-4 group-hover:w-6'
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="w-11 h-11 flex items-center justify-center rounded-xs hover:bg-[#FAF8F5]/10 transition-colors cursor-pointer text-[#FAF8F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F5]"
                aria-label="Search pastries and cakes"
              >
                <svg className="w-5 h-5 fill-none" stroke="#FAF8F5" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>
            </div>

            {/* Desktop Left Navigation Links */}
            <div className="hidden lg:flex items-center flex-1 justify-start gap-2.5 xl:gap-4 2xl:gap-5 text-[11.5px] xl:text-[12.5px] 2xl:text-[13px] tracking-[0.10em] xl:tracking-[0.14em] uppercase font-['Cormorant_Garamond',serif] font-bold min-w-0 text-[#FAF8F5] [text-shadow:0_1px_2px_rgba(33,28,23,0.35)]">
              {/* Store Dropdown */}
              <div
                className="relative shrink-0"
                ref={storeMenuRef}
                onMouseEnter={() => setStoreOpen(true)}
                onMouseLeave={() => setStoreOpen(false)}
              >
                <div className="flex items-center gap-0.5 whitespace-nowrap">
                  <Link
                    href="/order"
                    className={`py-2 px-1 transition-all text-[#FAF8F5] hover:opacity-80 ${
                      pathname === '/order' || pathname === '/store' ? 'border-b-2 border-[#FAF8F5]' : ''
                    }`}
                  >
                    STORE
                  </Link>
                  <button
                    type="button"
                    onClick={() => setStoreOpen(!storeOpen)}
                    onFocus={() => setStoreOpen(true)}
                    className="p-0.5 text-[#FAF8F5] hover:opacity-80 cursor-pointer focus:outline-none"
                    aria-expanded={storeOpen}
                    aria-label="Toggle Store Submenu"
                  >
                    <svg className={`w-3.5 h-3.5 fill-none transition-transform duration-200 ${storeOpen ? 'rotate-180' : ''}`} stroke="#FAF8F5" viewBox="0 0 24 24" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </div>

                {storeOpen && (
                  <div
                    className="absolute left-0 top-full pt-2 w-64 z-50 whitespace-normal animate-in fade-in slide-in-from-top-1 duration-150"
                    onFocus={() => setStoreOpen(true)}
                  >
                    <div className="bg-[#D1C7B8] border border-[#444444]/20 shadow-2xl py-2 px-1.5 text-[#444444] text-xs font-semibold tracking-[0.11em] uppercase rounded-xs">
                      <Link
                        href="/order?category=Cakes"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors text-[#444444] font-bold`}
                      >
                        Cakes
                      </Link>
                      <Link
                        href="/order?category=Strawberry"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Strawberry Menu
                      </Link>
                      <Link
                        href="/order?category=pudding-tubs"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Pudding Tubs
                      </Link>
                      <Link
                        href="/order?category=Tresleches"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Tres Leches
                      </Link>
                      <Link
                        href="/order?category=cheese-cakes"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Cheese Cakes
                      </Link>
                      <Link
                        href="/order?category=tea-cakes"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Tea Cakes
                      </Link>
                      <Link
                        href="/order?category=swiss-rolls"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Swiss Rolls
                      </Link>
                      <Link
                        href="/order?category=small-serves"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Small Serves
                      </Link>
                      <Link
                        href="/custom-cakes"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors font-bold text-[#444444]`}
                      >
                        Customised Cakes
                      </Link>
                      <div className="my-1 border-t border-[#444444]/10"></div>
                      <Link
                        href="/order"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors font-bold text-[#444444]`}
                      >
                        Order Online →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/custom-cakes"
                className={`py-2 px-1 transition-all text-[#FAF8F5] hover:opacity-80 shrink-0 whitespace-nowrap ${
                  pathname === '/custom-cakes' ? 'border-b-2 border-[#FAF8F5]' : ''
                }`}
              >
                CUSTOM CAKES
              </Link>

              <Link
                href="/about"
                className={`py-2 px-1 transition-all text-[#FAF8F5] hover:opacity-80 shrink-0 whitespace-nowrap ${
                  pathname === '/about' ? 'border-b-2 border-[#FAF8F5]' : ''
                }`}
              >
                ABOUT US
              </Link>
            </div>

            {/* Centered Brand Logo */}
            <div className="shrink-0 text-center px-0.5 sm:px-2">
              <Link
                href="/"
                className="group inline-block px-1.5 py-1 min-[360px]:px-2 min-[360px]:py-1.5 sm:px-4 sm:py-1.5 text-center transition-opacity hover:opacity-90 shrink-0 max-w-full"
              >
                <div className="text-[15px] min-[360px]:text-[17px] min-[400px]:text-[19px] sm:text-2xl lg:text-[26px] xl:text-[30px] font-['Cormorant_Garamond',serif] font-bold tracking-[0.04em] min-[360px]:tracking-[0.06em] min-[400px]:tracking-[0.08em] sm:tracking-[0.16em] lg:tracking-[0.18em] leading-tight whitespace-nowrap text-[#FAF8F5] [text-shadow:0_1px_2px_rgba(33,28,23,0.48),0_3px_12px_rgba(33,28,23,0.18)]">
                  THE KREME CAKERY
                </div>
                <div className="h-[1px] w-4/5 mx-auto my-0.5 sm:my-1 bg-gradient-to-r from-transparent via-[#FAF8F5]/85 to-transparent" />
                <div className="text-[8px] min-[360px]:text-[9px] min-[400px]:text-[9.5px] sm:text-[11px] lg:text-xs tracking-[0.03em] min-[360px]:tracking-[0.05em] min-[400px]:tracking-[0.08em] sm:tracking-[0.18em] font-semibold uppercase whitespace-nowrap text-[#FAF8F5]/95 [text-shadow:0_1px_2px_rgba(33,28,23,0.35)]">
                  Cakery &amp; Patisserie · Gurugram
                </div>
              </Link>
            </div>

            {/* Desktop Right Navigation */}
            <div className="flex items-center flex-1 justify-end gap-1.5 sm:gap-3 xl:gap-4 text-[#FAF8F5] [text-shadow:0_1px_2px_rgba(33,28,23,0.35)] text-[11.5px] xl:text-[12.5px] 2xl:text-[13px] font-['Cormorant_Garamond',serif] tracking-[0.10em] xl:tracking-[0.14em] font-bold whitespace-nowrap">
              <Link
                href="/contact"
                className={`hidden lg:inline-block py-2 px-1 transition-all text-[#FAF8F5] hover:opacity-80 shrink-0 uppercase ${
                  pathname === '/contact' ? 'border-b-2 border-[#FAF8F5]' : ''
                }`}
              >
                CONTACT US
              </Link>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden lg:flex w-11 h-11 items-center justify-center rounded-xs hover:bg-[#FAF8F5]/10 transition-colors cursor-pointer text-[#FAF8F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F5] shrink-0"
                aria-label="Search pastries and cakes"
              >
                <svg className="w-5 h-5 fill-none" stroke="#FAF8F5" viewBox="0 0 24 24" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="w-11 h-11 flex items-center justify-center rounded-xs hover:bg-[#FAF8F5]/10 transition-colors cursor-pointer text-[#FAF8F5] relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F5] shrink-0"
                aria-label={`View Atelier Bag, ${totalCount} items`}
              >
                <svg className="w-5 h-5 fill-none" stroke="#FAF8F5" viewBox="0 0 24 24" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                {totalCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-[#FAF8F5] text-[#444444] font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs font-['Plus_Jakarta_Sans',sans-serif] [text-shadow:none]">
                    {totalCount}
                  </span>
                )}
              </button>
            </div>

          </div>
        </nav>

        {/* Fluid Animated Mobile Drawer Menu Overlay (< lg) */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 w-full z-50 overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileMenuOpen
              ? 'max-h-[760px] opacity-100 border-b border-[#444444]/20 shadow-2xl'
              : 'max-h-0 opacity-0 border-b-0 shadow-none pointer-events-none'
          }`}
        >
          <div className={`${navBg} text-[#FAF8F5] [text-shadow:0_1px_2px_rgba(33,28,23,0.3)] px-5 sm:px-6 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] font-['Cormorant_Garamond',serif] font-bold tracking-[0.16em] uppercase text-sm space-y-1`}>
            {[
              { href: '/order', label: 'Store' },
              { href: '/about', label: 'About Us' },
              { href: '/contact', label: 'Contact Us' },
            ].map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`group py-3 min-h-[48px] flex items-center justify-between border-b border-[#FAF8F5]/20 last:border-b-0 transition-all duration-300 ease-out hover:opacity-80 hover:translate-x-1.5 ${
                  mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
                }`}
                style={{
                  transitionDelay: mobileMenuOpen ? `${idx * 35}ms` : '0ms',
                }}
              >
                <span>{item.label}</span>
                <svg
                  className="w-4 h-4 stroke-current fill-none opacity-65 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </Link>
            ))}
          </div>
        </div>

        {/* Live Search Modal */}
        {searchOpen && (
          <div
            className="fixed inset-0 bg-[#211C17]/45 backdrop-blur-xs z-50 flex items-start justify-center pt-16 sm:pt-24 px-3.5 sm:px-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSearchOpen(false);
            }}
          >
            <div className="bg-[#D1C7B8] w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden border border-[#444444]/20 animate-in fade-in zoom-in-95 duration-200 lining-nums [font-feature-settings:'lnum'_1]">
              <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-b border-[#444444]/15 flex items-center gap-3 bg-[#FAF8F5]">
                <svg className={`w-5 h-5 ${searchStroke} fill-none shrink-0`} viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search celebration cakes, tres leches, swiss rolls..."
                  className="w-full bg-transparent outline-none font-['EB_Garamond',serif] text-[#444444] text-lg sm:text-xl placeholder:text-[#5C5245]/75 placeholder:italic"
                />
                {searchQuery.trim() !== '' && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="font-['Cormorant_Garamond',serif] text-[11px] font-bold uppercase tracking-[0.14em] text-[#5C5245] hover:text-[#444444] px-2 py-1 cursor-pointer shrink-0 transition-colors"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="w-10 h-10 flex items-center justify-center text-[#5C5245] hover:text-[#444444] hover:bg-[#D1C7B8]/40 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#444444]/40 shrink-0 transition-colors"
                  aria-label="Close search"
                >
                  <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-4 sm:p-5 max-h-88 overflow-y-auto">
                {searchQuery.trim() === '' ? (
                  <div className="text-center py-5">
                    <p className="font-['Cormorant_Garamond',serif] text-xs sm:text-sm font-bold uppercase tracking-[0.20em] text-[#444444]">
                      Popular Searches
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 mt-4">
                      {['Hazelnut', 'Strawberry', 'Tres Leches', 'Swiss Roll', 'Matilda Tub', 'Cheesecake'].map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(term)}
                          className={`px-4 py-1.5 min-h-[38px] ${searchTagBg} border ${searchTagBorder} rounded-full font-['Cormorant_Garamond',serif] text-xs font-bold uppercase tracking-[0.12em] text-[#444444] hover:border-[#444444]/40 transition-colors cursor-pointer inline-flex items-center shadow-2xs`}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : searchResults.length > 0 ? (
                  <div className="space-y-2">
                    {searchResults.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          router.push(`/order?product=${item.id}`);
                          setSearchOpen(false);
                        }}
                        className={`w-full text-left flex items-center gap-3.5 p-2.5 sm:p-3 min-h-[56px] rounded-xl bg-[#FAF8F5]/75 transition-all cursor-pointer border border-[#444444]/10 shadow-2xs ${searchResultHighlight}`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-13 h-13 rounded-lg object-cover border border-[#444444]/10 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-['Cormorant_Garamond',serif] font-bold text-base uppercase tracking-[0.06em] text-[#444444] truncate">
                            {item.name}
                          </div>
                          <div className="font-['EB_Garamond',serif] italic text-xs sm:text-sm text-[#5C5245]">
                            {item.category} · {item.weight}
                          </div>
                        </div>
                        <div className="font-['Cormorant_Garamond',serif] font-bold text-base text-[#444444] shrink-0">
                          ₹{item.price}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 font-['EB_Garamond',serif] italic text-base text-[#5C5245]">
                    No delights found matching "{searchQuery}"
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu Backdrop Overlay (< lg) */}
      <div
        className={`lg:hidden fixed inset-0 z-30 bg-black/45 backdrop-blur-xs transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />
    </>
  );
};
