'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface PolicyInfo {
  title: string;
  icon: React.ReactNode;
  content: string[];
}

const POLICIES: Record<string, PolicyInfo> = {
  privacy: {
    title: 'Privacy & Data Protection',
    icon: (
      <svg className="w-6 h-6 stroke-[#444444] fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    content: [
      'The Kreme Cakery strictly safeguards your personal details, phone numbers, and delivery addresses.',
      'We never monetize, trade, or distribute customer details to third-party telemarketers.',
      'Encrypted payment tokenization ensures that credit card and UPI information is securely processed via certified RBI-compliant gateways.',
    ],
  },
  shipping: {
    title: 'Express 2-Hour Chilled Dispatch',
    icon: (
      <svg className="w-6 h-6 stroke-[#444444] fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    content: [
      'Orders across Delhi, Gurgaon, and Noida are delivered using dedicated refrigerated vans to maintain an optimal 4°C temperature.',
      'Delicate multi-layered French entremets and mousse gâteaux arrive completely intact without melting or shifting.',
      'Real-time SMS and WhatsApp driver tracking links are dispatched the moment your cake leaves our atelier kitchen.',
    ],
  },
  fssai: {
    title: '100% Pure Vegetarian & FSSAI Standards',
    icon: (
      <svg className="w-6 h-6 stroke-[#005243] fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    content: [
      '100% Pure Vegetarian & Eggfree facility: We have never permitted eggs, animal gelatin, or animal-based rennet into our bakery premises.',
      'FSSAI Central License compliant with daily temperature logs, organic flour sourcing, and batch-wise shelf-life audits.',
      'Glazes utilize premium citrus pectin and Belgian cocoa butter rather than animal-derived gelatin mirrors.',
    ],
  },
  refund: {
    title: 'Refund & Milestone Guarantee',
    icon: (
      <svg className="w-6 h-6 stroke-[#444444] fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    content: [
      'Milestone Celebration Guarantee: If your centerpiece cake arrives damaged during transit, notify our concierge within 60 minutes for immediate same-day priority remaking or 100% refund.',
      'Bespoke and customized wedding cakes can be cancelled up to 48 hours prior to the scheduled delivery slot.',
      'Same-day online store orders can be cancelled or rescheduled up to 3 hours before dispatch time.',
    ],
  },
};

export const Footer: React.FC = () => {
  const [activePolicy, setActivePolicy] = useState<string | null>(null);

  return (
    <footer className="bg-[#C8B9AA] text-[#444444] pt-12 sm:pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-10">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 pb-10 sm:pb-12">
          
          {/* Brand Wordmark on Left (matching Header styling, no box) */}
          <div className="sm:col-span-2 lg:col-span-4 min-w-0 flex flex-col items-start">
            <Link
              href="/"
              className="group inline-block py-1 text-center mb-4 sm:mb-5 transition-opacity hover:opacity-90 max-w-full"
            >
              <div className="text-[22px] sm:text-2xl lg:text-[21px] xl:text-[26px] 2xl:text-[30px] font-['Cormorant_Garamond',serif] font-bold tracking-[0.10em] xl:tracking-[0.14em] leading-tight whitespace-nowrap text-[#FAF8F5] [text-shadow:0_1px_2px_rgba(33,28,23,0.48),0_3px_12px_rgba(33,28,23,0.18)]">
                THE KREME CAKERY
              </div>
              <div className="h-[1px] w-4/5 mx-auto my-1 sm:my-1.5 bg-gradient-to-r from-transparent via-[#FAF8F5]/85 to-transparent" />
              <div className="text-[10px] sm:text-[11px] lg:text-[9.5px] xl:text-[11px] tracking-[0.09em] xl:tracking-[0.14em] font-semibold uppercase whitespace-nowrap text-[#F8F6F0]/90 [text-shadow:0_1px_2px_rgba(33,28,23,0.35)]">
                Cakes, Pastries &amp; Desserts · Delhi NCR
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#444444]/85 leading-relaxed max-w-sm font-['EB_Garamond',serif] font-normal italic">
              "Crafting modern French patisserie rooted in technique, seasonal harvests, and pure vegetarian integrity for all your milestone celebrations."
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 min-w-0">
            <h4 className="font-['Cormorant_Garamond',serif] text-sm tracking-[0.22em] font-bold uppercase text-[#444444] mb-2.5 sm:mb-3">
              QUICK LINKS
            </h4>
            <ul className="space-y-1 text-xs sm:text-sm text-[#444444]/85 font-['EB_Garamond',serif] font-normal">
              <li>
                <Link href="/about" className="hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block">
                  About Us & Atelier Story
                </Link>
              </li>
              <li>
                <Link href="/order" className="hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block">
                  Online Patisserie Store
                </Link>
              </li>
              <li>
                <Link href="/custom-cakes" className="hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block">
                  Customized Cakes &amp; Tiers
                </Link>
              </li>
              <li>
                <Link href="/order?category=pudding-tubs" className="hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block">
                  Pudding Tubs
                </Link>
              </li>
              <li>
                <Link href="/order?category=Tresleches" className="hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block">
                  Tres Leches
                </Link>
              </li>
              <li>
                <Link href="/order?category=Cakes" className="hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block">
                  Signature Celebration Cakes
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="lg:col-span-2 min-w-0">
            <h4 className="font-['Cormorant_Garamond',serif] text-sm tracking-[0.22em] font-bold uppercase text-[#444444] mb-2.5 sm:mb-3">
              INFORMATION
            </h4>
            <ul className="space-y-1 text-xs sm:text-sm text-[#444444]/85 font-['EB_Garamond',serif] font-normal">
              <li>
                <Link href="/contact" className="hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block">
                  Contact Us &amp; Atelier
                </Link>
              </li>
              <li>
                <Link href="/founders-note" className="hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block">
                  Founder's Note
                </Link>
              </li>
              <li>
                <Link href="/contact#atelier" className="hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block">
                  B-234, DLF Super Mart - 1, Phase 4, Gurugram
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href="https://instagram.com/thekremecakery"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#444444] hover:opacity-80 transition-opacity py-0.5"
                  aria-label="Follow The Kreme Cakery on Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span className="text-xs font-['Plus_Jakarta_Sans',sans-serif] font-semibold">@thekremecakery</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Interactive Policies (Real Modals, eliminating dead AI links) */}
          <div className="sm:col-span-2 lg:col-span-3 min-w-0">
            <h4 className="font-['Cormorant_Garamond',serif] text-sm tracking-[0.22em] font-bold uppercase text-[#444444] mb-2.5 sm:mb-3">
              POLICIES & ASSURANCE
            </h4>
            <ul className="space-y-1 text-xs sm:text-sm text-[#444444]/85 font-['EB_Garamond',serif] font-normal">
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('privacy')}
                  className="cursor-pointer hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block text-left"
                >
                  Privacy Policy & Data Rights
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('shipping')}
                  className="cursor-pointer hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block text-left"
                >
                  Shipping & 2-Hour Express Transit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('fssai')}
                  className="cursor-pointer hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block text-left"
                >
                  Pure Vegetarian & FSSAI Standards
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActivePolicy('refund')}
                  className="cursor-pointer hover:text-[#444444] hover:underline underline-offset-4 transition-colors py-0.5 inline-block text-left"
                >
                  Refund & Milestone Celebration Guarantee
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="border-t border-[#444444]/15 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#444444]/80 font-['Cormorant_Garamond',serif] tracking-wider">
          <div>
            © 2026 The Kreme Cakery Patisserie Atelier. All rights reserved.
          </div>
          <div className="mt-2 sm:mt-0 flex items-center gap-1.5 font-medium">
            <span>Handcrafted with precision in Delhi NCR, India</span>
          </div>
        </div>

      </div>

      {/* Policy Details Modal */}
      {activePolicy && POLICIES[activePolicy] && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-[#D1C7B8] text-[#444444] w-full max-w-lg rounded-md border border-[#444444]/20 shadow-2xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200 relative">
            <button
              onClick={() => setActivePolicy(null)}
              className="absolute top-3.5 right-3.5 w-11 h-11 flex items-center justify-center text-[#5C5245] hover:text-[#444444] rounded-xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#444444]"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5 stroke-[#444444] fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" x2="6" y1="6" y2="18" />
                <line x1="6" x2="18" y1="6" y2="18" />
              </svg>
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-[#C1BFB3]/30 rounded-xs border border-[#444444]/15">
                {POLICIES[activePolicy].icon}
              </div>
              <h3 className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-bold uppercase tracking-wider text-[#444444]">
                {POLICIES[activePolicy].title}
              </h3>
            </div>

            <div className="space-y-3 font-['EB_Garamond',serif] text-sm sm:text-base text-[#5C5245] leading-relaxed mb-6">
              {POLICIES[activePolicy].content.map((p, idx) => (
                <p key={idx} className="border-l-2 border-[#C8B9AA] pl-3 py-0.5">
                  {p}
                </p>
              ))}
            </div>

            <div className="text-right">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="btn-miam-rose text-xs px-6 py-2"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
