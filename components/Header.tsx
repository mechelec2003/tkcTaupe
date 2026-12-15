'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/inventory';

const ANNOUNCEMENTS: React.ReactNode[] = [
  'FLAGSHIP BOUTIQUE · B-234, DLF SUPER MART - 1, DLF CITY PHASE 4, GURUGRAM',
  'CHRISTMAS & NEW YEAR SPECIALS & CUSTOM CAKES AVAILABLE',
  <>
    <span className="lining-nums [font-feature-settings:'lnum'_1]">100%</span> PURE VEGETARIAN &amp; EGGLESS HAUTE PÂTISSERIE ATELIER
  </>,
];

export const Header: React.FC = () => {
  const { totalCount, setIsCartOpen } = useCart();
  const router = useRouter();
  const pathname = usePathname();

  // Sherwin Williams Tony Taupe (#BBAA9A) & Mindful Gray (#B8B6A9) with Deep Roast Ink (#211C17)
  const navBg = 'bg-[#BBAA9A]';
  const dropdownHover = 'hover:bg-[#B8B6A9]/35';
  const searchStroke = 'stroke-[#6E5F51]';
  const searchTagBg = 'bg-[#B8B6A9]/35';
  const searchTagBorder = 'border-[#211C17]/20';
  const searchResultHighlight = 'hover:border-[#BBAA9A] focus:ring-[#BBAA9A]';

  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [storeOpen, setStoreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const storeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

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
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <>
      <header className="w-full sticky top-0 z-40 shadow-xs">
        {/* Top Announcement Bar (Mindful Gray #B8B6A9 · Deep Roast Ink #211C17) */}
        <div className="bg-[#B8B6A9] text-[#211C17] text-[10px] sm:text-[11px] tracking-[0.10em] sm:tracking-[0.14em] uppercase py-1.5 sm:py-2 px-2 sm:px-6 font-['Cormorant_Garamond',serif] font-bold border-b border-[#211C17]/10">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() =>
                setAnnouncementIdx((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
              }
              className="p-1 text-[#211C17] hover:opacity-70 transition-opacity cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#211C17]"
              aria-label="Previous announcement"
            >
              <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <div className="text-center truncate px-2 select-none flex-1 min-w-0">
              {ANNOUNCEMENTS[announcementIdx]}
            </div>
            <button
              type="button"
              onClick={() => setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
              className="p-1 text-[#211C17] hover:opacity-70 transition-opacity cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#211C17]"
              aria-label="Next announcement"
            >
              <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Main Navigation Bar (Tony Taupe #BBAA9A · Deep Roast Ink #211C17) */}
        <nav className={`${navBg} text-[#211C17] px-2.5 sm:px-6 lg:px-10 py-2 sm:py-3 border-b border-[#211C17]/15 relative z-50`}>
          <div className="w-full flex items-center justify-between gap-1.5 sm:gap-4">
            
            {/* Mobile Menu & Search Buttons (< lg) */}
            <div className="flex items-center gap-1 sm:gap-2 lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-11 h-11 flex flex-col items-center justify-center gap-[5px] text-[#211C17] hover:bg-[#211C17]/10 active:scale-95 transition-all duration-200 cursor-pointer border-0 outline-none focus-visible:ring-2 focus-visible:ring-[#211C17] select-none group rounded-xs"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
                aria-expanded={mobileMenuOpen}
              >
                <span
                  className={`block h-[2px] bg-[#211C17] rounded-full transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${
                    mobileMenuOpen ? 'w-6 rotate-45 translate-y-[7px]' : 'w-6'
                  }`}
                />
                <span
                  className={`block h-[2px] bg-[#211C17] rounded-full transition-all duration-200 ease-out origin-center ${
                    mobileMenuOpen ? 'w-6 opacity-0 scale-x-0' : 'w-5 group-hover:w-6 opacity-100'
                  }`}
                />
                <span
                  className={`block h-[2px] bg-[#211C17] rounded-full transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${
                    mobileMenuOpen ? 'w-6 -rotate-45 -translate-y-[7px]' : 'w-4 group-hover:w-6'
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="w-11 h-11 flex items-center justify-center rounded-xs hover:bg-[#211C17]/10 transition-colors cursor-pointer text-[#211C17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#211C17]"
                aria-label="Search pastries and cakes"
              >
                <svg className="w-5 h-5 fill-none" stroke="#211C17" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>
            </div>

            {/* Desktop Left Navigation Links */}
            <div className="hidden lg:flex items-center flex-1 justify-start gap-2.5 xl:gap-4 2xl:gap-5 text-[11.5px] xl:text-[12.5px] 2xl:text-[13px] tracking-[0.10em] xl:tracking-[0.14em] uppercase font-['Cormorant_Garamond',serif] font-bold min-w-0 text-[#211C17]">
              {/* Store Dropdown */}
              <div
                className="relative shrink-0"
                ref={storeMenuRef}
                onMouseEnter={() => setStoreOpen(true)}
                onMouseLeave={() => setStoreOpen(false)}
              >
                <div className="flex items-center gap-0.5 whitespace-nowrap">
                  <Link
                    href="/store"
                    className={`py-2 px-1 transition-all text-[#211C17] hover:opacity-75 ${
                      pathname === '/store' ? 'border-b-2 border-[#211C17]' : ''
                    }`}
                  >
                    STORE
                  </Link>
                  <button
                    type="button"
                    onClick={() => setStoreOpen(!storeOpen)}
                    onFocus={() => setStoreOpen(true)}
                    className="p-0.5 text-[#211C17] hover:opacity-75 cursor-pointer focus:outline-none"
                    aria-expanded={storeOpen}
                    aria-label="Toggle Store Submenu"
                  >
                    <svg className={`w-3.5 h-3.5 fill-none transition-transform duration-200 ${storeOpen ? 'rotate-180' : ''}`} stroke="#211C17" viewBox="0 0 24 24" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </div>

                {storeOpen && (
                  <div
                    className="absolute left-0 top-full pt-2 w-64 z-50 whitespace-normal animate-in fade-in slide-in-from-top-1 duration-150"
                    onFocus={() => setStoreOpen(true)}
                  >
                    <div className="bg-[#F8F6F0] border border-[#211C17]/20 shadow-2xl py-2 px-1.5 text-[#211C17] text-xs font-semibold tracking-[0.11em] uppercase rounded-xs">
                      <Link
                        href="/store?category=Festive"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors text-[#211C17] font-bold`}
                      >
                        Christmas &amp; New Year
                      </Link>
                      <Link
                        href="/store?filter=bestseller"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Bestsellers
                      </Link>
                      <Link
                        href="/store?category=Cakes"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Celebration Cakes
                      </Link>
                      <Link
                        href="/custom-cakes"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors font-bold text-[#211C17]`}
                      >
                        Customized Cakes Studio
                      </Link>
                      <Link
                        href="/store?category=Pastries"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Pastries
                      </Link>
                      <Link
                        href="/store?category=Tresleches"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Tres Leches Collection
                      </Link>
                      <Link
                        href="/store?category=Mousse%20%26%20Pudding"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Mousse &amp; Puddings
                      </Link>
                      <Link
                        href="/store?category=French Toast"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Brioche French Toast
                      </Link>
                      <Link
                        href="/store?category=Buttercake"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Pure Buttercakes
                      </Link>
                      <Link
                        href="/store?category=Cold Coffee"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors`}
                      >
                        Cold Coffee &amp; Frappes
                      </Link>
                      <div className="my-1 border-t border-[#211C17]/10"></div>
                      <Link
                        href="/store"
                        className={`block px-4 py-2 ${dropdownHover} transition-colors font-bold text-[#211C17]`}
                      >
                        Shop All Delights →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/custom-cakes"
                className={`py-2 px-1 transition-all text-[#211C17] hover:opacity-75 shrink-0 whitespace-nowrap ${
                  pathname === '/custom-cakes' ? 'border-b-2 border-[#211C17]' : ''
                }`}
              >
                CUSTOM CAKES
              </Link>

              <Link
                href="/about"
                className={`py-2 px-1 transition-all text-[#211C17] hover:opacity-75 shrink-0 whitespace-nowrap ${
                  pathname === '/about' ? 'border-b-2 border-[#211C17]' : ''
                }`}
              >
                ABOUT US
              </Link>
            </div>

            {/* Centered Brand Logo */}
            <div className="shrink-0 text-center px-0.5 sm:px-2">
              <Link
                href="/"
                className="inline-block px-2 py-1 min-[360px]:px-2.5 min-[360px]:py-1.5 sm:px-4 sm:py-1.5 text-center transition-opacity hover:opacity-80 shrink-0 max-w-full"
              >
                <div className="text-[12px] min-[360px]:text-[13.5px] min-[400px]:text-[15px] sm:text-lg lg:text-[20px] xl:text-[22px] font-['Cormorant_Garamond',serif] font-bold tracking-[0.08em] min-[360px]:tracking-[0.11em] min-[400px]:tracking-[0.14em] sm:tracking-[0.20em] leading-tight whitespace-nowrap text-[#211C17]">
                  THE KREME CAKERY
                </div>
                <div className="text-[7px] min-[360px]:text-[8px] min-[400px]:text-[8.5px] sm:text-[10px] tracking-[0.04em] min-[360px]:tracking-[0.06em] min-[400px]:tracking-[0.10em] sm:tracking-[0.20em] font-semibold uppercase pt-0.5 whitespace-nowrap text-[#3E352C]">
                  Cakes, Pastries &amp; Desserts · Delhi NCR
                </div>
              </Link>
            </div>

            {/* Desktop Right Navigation */}
            <div className="flex items-center flex-1 justify-end gap-1.5 sm:gap-3 xl:gap-4 text-[#211C17] text-[11.5px] xl:text-[12.5px] 2xl:text-[13px] font-['Cormorant_Garamond',serif] tracking-[0.10em] xl:tracking-[0.14em] font-bold whitespace-nowrap">
              <Link
                href="/founders-note"
                className={`hidden xl:inline-block py-2 px-1 transition-all text-[#211C17] hover:opacity-75 shrink-0 uppercase ${
                  pathname === '/founders-note' ? 'border-b-2 border-[#211C17]' : ''
                }`}
              >
                FOUNDERS NOTE
              </Link>

              <Link
                href="/contact"
                className={`hidden lg:inline-block py-2 px-1 transition-all text-[#211C17] hover:opacity-75 shrink-0 uppercase ${
                  pathname === '/contact' ? 'border-b-2 border-[#211C17]' : ''
                }`}
              >
                CONTACT US
              </Link>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden lg:flex w-11 h-11 items-center justify-center rounded-xs hover:bg-[#211C17]/10 transition-colors cursor-pointer text-[#211C17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#211C17] shrink-0"
                aria-label="Search pastries and cakes"
              >
                <svg className="w-5 h-5 fill-none" stroke="#211C17" viewBox="0 0 24 24" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="w-11 h-11 flex items-center justify-center rounded-xs hover:bg-[#211C17]/10 transition-colors cursor-pointer text-[#211C17] relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#211C17] shrink-0"
                aria-label={`View Atelier Bag, ${totalCount} items`}
              >
                <svg className="w-5 h-5 fill-none" stroke="#211C17" viewBox="0 0 24 24" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                {totalCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-[#211C17] text-[#FAF8F5] font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-xs font-['Plus_Jakarta_Sans',sans-serif]">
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
              ? 'max-h-[760px] opacity-100 border-b border-[#211C17]/20 shadow-2xl'
              : 'max-h-0 opacity-0 border-b-0 shadow-none pointer-events-none'
          }`}
        >
          <div className={`${navBg} text-[#211C17] px-5 sm:px-6 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] font-['Cormorant_Garamond',serif] tracking-[0.16em] uppercase text-sm space-y-1`}>
            {[
              { href: '/store', label: 'Store & All Delights' },
              { href: '/custom-cakes', label: 'Customized Cakes' },
              { href: '/store?category=Festive', label: 'Christmas & New Year Menu', highlight: true },
              { href: '/about', label: 'About Us & Atelier Story' },
              { href: '/founders-note', label: 'Founders Note' },
              { href: '/contact', label: 'Contact Us & Atelier' },
            ].map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`group py-3 min-h-[48px] flex items-center justify-between border-b border-[#211C17]/12 transition-all duration-300 ease-out ${
                  item.highlight
                    ? 'font-bold text-[#211C17] bg-[#F8F6F0]/80 px-3.5 -mx-2 rounded-xs'
                    : 'hover:opacity-75 hover:translate-x-1.5'
                } ${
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

            <div
              className={`pt-3 text-[11px] font-['Plus_Jakarta_Sans',sans-serif] tracking-normal text-[#211C17] flex items-center gap-1.5 transition-all duration-400 ${
                mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
              style={{ transitionDelay: mobileMenuOpen ? '280ms' : '0ms' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#005243] shrink-0" />
              <span><strong className="uppercase tracking-wider">Chilled 4°C Dispatch:</strong> Free delivery on orders &gt; ₹499</span>
            </div>
          </div>
        </div>

        {/* Live Search Modal */}
        {searchOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-start justify-center pt-16 sm:pt-20 px-3.5 sm:px-4">
            <div className="bg-[#F8F6F0] w-full max-w-xl rounded-xl shadow-2xl overflow-hidden border border-[#211C17]/20 animate-in fade-in zoom-in-95 duration-200">
              <div className="p-3.5 sm:p-4 border-b border-[#211C17]/10 flex items-center gap-3 bg-[#F8F6F0]">
                <svg className={`w-5 h-5 ${searchStroke} fill-none shrink-0`} viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search cakes, pastries, hampers, ingredients..."
                  className="w-full bg-transparent outline-none text-[#211C17] text-base placeholder:text-[#5C5245]/75"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="w-11 h-11 flex items-center justify-center text-[#5C5245] hover:text-[#211C17] rounded-xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#211C17] shrink-0"
                  aria-label="Close search"
                >
                  <svg className="w-5 h-5 stroke-[#5C5245] fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-4 max-h-80 overflow-y-auto">
                {searchQuery.trim() === '' ? (
                  <div className="text-center py-6 text-sm text-[#5C5245]">
                    <p className="font-['Cormorant_Garamond',serif] text-base font-semibold text-[#211C17]">
                      Popular Searches
                    </p>
                    <div className="flex flex-wrap justify-center gap-2 mt-3">
                      {['Hazelnut', 'Biscoff', 'Tiramisu', 'Rose Tres Leches', 'Nutella', 'Cold Coffee'].map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSearchQuery(term)}
                          className={`px-3.5 py-2 min-h-[40px] ${searchTagBg} border ${searchTagBorder} rounded-full text-xs text-[#211C17] hover:border-[#211C17] transition-colors cursor-pointer inline-flex items-center`}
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
                          router.push(`/product/${item.id}`);
                          setSearchOpen(false);
                        }}
                        className={`w-full text-left flex items-center gap-3 p-3 min-h-[52px] rounded-lg hover:bg-white transition-colors cursor-pointer border border-transparent ${searchResultHighlight}`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-md object-cover border border-[#211C17]/10 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-['Cormorant_Garamond',serif] font-bold text-sm text-[#211C17] truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-[#5C5245]">{item.category} · {item.weight}</div>
                        </div>
                        <div className="font-bold text-sm text-[#211C17] font-['Plus_Jakarta_Sans',sans-serif]">
                          ₹{item.price}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-sm text-[#5C5245]">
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
