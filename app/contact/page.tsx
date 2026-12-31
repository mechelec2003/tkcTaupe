'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('Custom Cake Consultation');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 4500);
  };

  const flagshipAtelier = {
    city: 'GURUGRAM ATELIER',
    sub: 'DLF Super Mart - 1 · DLF City Phase 4',
    address: 'B-234, DLF Super Mart - 1, DLF City Phase 4, Gurugram, Haryana, 122002',
    timing: 'Open Daily: 1:00 PM – 11:00 PM',
    mapUrl: 'https://maps.app.goo.gl/84aYFPqxcU7HTiEk7',
  };

  return (
    <div
      className="bg-[#C0BCB6] bg-cover bg-center bg-no-repeat text-[#444444] min-h-screen"
      style={{ backgroundImage: "url('/assets/hero/hero_tabletop_bg.jpg')" }}
    >
      
      {/* ========================================================
          1. HERO HEADER BANNER (Smooth Slate Surface)
          ======================================================== */}
      <section className="relative w-full py-16 sm:py-24 overflow-hidden flex items-center justify-center border-b border-[#444444]/12">
        <h1 className="relative z-10 px-4 text-center font-['Cormorant_Garamond',serif] text-3xl sm:text-5xl font-bold uppercase tracking-[0.18em] sm:tracking-[0.20em] text-[#444444]">
          CONTACT US
        </h1>
      </section>

      {/* ========================================================
          2. FOUR QUICK CONTACT CARDS (2x2 on mobile, 4-col horizontal on desktop)
          ======================================================== */}
      <section className="py-10 sm:py-14 px-4 sm:px-12 border-b border-[#444444]/10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-8 text-center">
          
          {/* Phone */}
          <div className="flex flex-col items-center space-y-1.5 sm:space-y-2">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FAF8F5]/25 border border-[#444444]/12 flex items-center justify-center text-[#444444] shadow-2xs mb-1 transition-transform hover:scale-105">
              <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <a
              href="tel:+919456000512"
              className="font-['Cormorant_Garamond',serif] lining-nums [font-feature-settings:'lnum'_1] text-sm sm:text-lg font-bold tracking-[0.06em] sm:tracking-[0.08em] text-[#444444] hover:text-[#525252] transition-colors"
            >
              +91 94560 00512
            </a>
            <span className="font-['EB_Garamond',serif] text-xs sm:text-sm text-[#525252] leading-normal font-normal">
              Atelier Order Hotline
            </span>
          </div>

          {/* WhatsApp */}
          <div className="flex flex-col items-center space-y-1.5 sm:space-y-2">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FAF8F5]/25 border border-[#444444]/12 flex items-center justify-center text-[#444444] shadow-2xs mb-1 transition-transform hover:scale-105">
              <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
            </div>
            <a
              href="https://wa.me/919456000512"
              target="_blank"
              rel="noreferrer"
              className="font-['Cormorant_Garamond',serif] text-sm sm:text-lg font-bold tracking-[0.10em] sm:tracking-[0.14em] uppercase underline text-[#444444] hover:text-[#525252] transition-colors"
            >
              Chat on WhatsApp
            </a>
            <span className="font-['EB_Garamond',serif] text-xs sm:text-sm text-[#525252] leading-normal font-normal">
              Instant Concierge (<span className="lining-nums [font-feature-settings:'lnum'_1]">+91 94560 00512</span>)
            </span>
          </div>

          {/* Email */}
          <div className="flex flex-col items-center space-y-1.5 sm:space-y-2">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FAF8F5]/25 border border-[#444444]/12 flex items-center justify-center text-[#444444] shadow-2xs mb-1 transition-transform hover:scale-105">
              <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <a
              href="mailto:concierge@thekremecakery.com"
              className="font-['Cormorant_Garamond',serif] text-xs sm:text-sm lg:text-base font-bold tracking-[0.04em] sm:tracking-[0.08em] uppercase underline text-[#444444] hover:text-[#525252] transition-colors break-all"
            >
              concierge@thekremecakery.com
            </a>
            <span className="font-['EB_Garamond',serif] text-xs sm:text-sm text-[#525252] leading-normal font-normal">
              Bespoke & Corporate Inquiries
            </span>
          </div>

          {/* Instagram */}
          <div className="flex flex-col items-center space-y-1.5 sm:space-y-2">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FAF8F5]/25 border border-[#444444]/12 flex items-center justify-center text-[#444444] shadow-2xs mb-1 transition-transform hover:scale-105">
              <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </div>
            <a
              href="https://www.instagram.com/thekremecakery/"
              target="_blank"
              rel="noreferrer"
              className="font-['Cormorant_Garamond',serif] text-sm sm:text-lg font-bold tracking-[0.08em] sm:tracking-[0.12em] underline text-[#444444] hover:text-[#525252] transition-colors"
            >
              @thekremecakery
            </a>
            <span className="font-['EB_Garamond',serif] text-xs sm:text-sm text-[#525252] leading-normal font-normal">
              Follow Our Creations
            </span>
          </div>

        </div>
      </section>

      {/* ========================================================
          3. FLAGSHIP ATELIER LOCATION CARD
          ======================================================== */}
      <section className="py-12 sm:py-16 px-4 sm:px-12 max-w-5xl mx-auto" id="atelier">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl font-bold tracking-[0.20em] uppercase text-[#444444] mb-2">
            OUR ATELIER
          </h2>
          <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#525252] font-normal leading-relaxed">
            Visit our Gurugram pâtisserie atelier or order with guaranteed 2-hour express dispatch across Delhi NCR.
          </p>
        </div>

        <div className="bg-[#FAF8F5]/25 rounded-none shadow-xs hover:shadow-md transition-shadow duration-300 overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Left: Flagship Address & Map CTA */}
          <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6 text-center md:text-left">
            <div>
              <span className="inline-block text-[11px] font-['Cormorant_Garamond',serif] font-bold uppercase tracking-[0.22em] text-[#525252] mb-2">
                Flagship Pâtisserie Atelier
              </span>
              <h3 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-3xl font-bold tracking-[0.18em] uppercase text-[#444444] mb-1">
                {flagshipAtelier.city}
              </h3>
              <p className="text-xs sm:text-sm text-[#525252] font-['Cormorant_Garamond',serif] font-bold uppercase tracking-[0.16em] mb-5">
                {flagshipAtelier.sub}
              </p>

              <div className="flex items-start justify-center md:justify-start gap-2.5 text-[#444444]">
                <svg className="w-4 h-4 stroke-[#525252] fill-none shrink-0 mt-1" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#444444] leading-relaxed max-w-md">
                  {flagshipAtelier.address}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={flagshipAtelier.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-miam-rect !bg-white hover:!bg-[#C0BCB6]/25 !text-[#444444] !border-[#444444]/25 text-xs inline-flex items-center justify-center min-h-[44px] w-full sm:w-auto px-8 shadow-2xs"
              >
                VIEW ON GOOGLE MAPS
              </a>
            </div>
          </div>

          {/* Right: Atelier Hours & Services */}
          <div className="md:col-span-5 bg-[#B5B1AB]/25 border-t md:border-t-0 md:border-l border-[#444444]/10 p-7 sm:p-10 flex flex-col justify-center space-y-5 text-center md:text-left">
            <div>
              <span className="block text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#525252] mb-1">
                Atelier Hours
              </span>
              <p className="font-['EB_Garamond',serif] text-base text-[#444444] font-medium">
                {flagshipAtelier.timing}
              </p>
            </div>

            <div className="border-t border-[#444444]/10 pt-4">
              <span className="block text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#525252] mb-1">
                Atelier Visits &amp; Pickups
              </span>
              <p className="font-['EB_Garamond',serif] text-sm sm:text-base text-[#525252] leading-relaxed">
                Daily handcrafted vitrine, celebration cake pickups, and bespoke tasting consultations.
              </p>
            </div>

            <div className="border-t border-[#444444]/10 pt-4">
              <span className="block text-[11px] font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#525252] mb-1">
                Express Dispatch
              </span>
              <p className="font-['EB_Garamond',serif] text-sm sm:text-base text-[#525252] leading-relaxed">
                Dedicated express delivery across Gurugram &amp; Delhi NCR.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3.5 BESPOKE CUSTOM CAKES REDIRECT
          ======================================================== */}
      <section className="pb-14 sm:pb-16 px-4 sm:px-12 max-w-5xl mx-auto">
        <div className="bg-[#FAF8F5]/25 rounded-none p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left shadow-xs">
          <div className="space-y-1.5 max-w-xl">
            <span className="inline-block text-[11px] font-['Cormorant_Garamond',serif] font-bold uppercase tracking-[0.22em] text-[#525252]">
              Bespoke Celebration Tiers
            </span>
            <h3 className="font-['Cormorant_Garamond',serif] text-xl sm:text-3xl font-bold uppercase tracking-[0.14em] text-[#444444]">
              Planning a Custom Cake?
            </h3>
            <p className="font-['EB_Garamond',serif] text-sm sm:text-base text-[#525252] leading-relaxed">
              Explore our custom celebration styles for weddings, birthdays, and milestones crafted 100% eggfree to your table.
            </p>
          </div>
          <Link
            href="/custom-cakes"
            className="btn-miam-rect !bg-white hover:!bg-[#C0BCB6]/25 !text-[#444444] !border-[#444444]/25 shrink-0 min-h-[44px] inline-flex items-center justify-center shadow-2xs"
          >
            EXPLORE CUSTOM CAKES
          </Link>
        </div>
      </section>

      {/* ========================================================
          4. "GET IN TOUCH" CONTACT FORM (Continuous Slate Backdrop)
          ======================================================== */}
      <section className="text-[#444444] py-16 sm:py-24 px-6 sm:px-12 border-t border-[#444444]/12">
        <div className="max-w-2xl mx-auto">
          
          <div className="text-center mb-12 space-y-3">
            <h2 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-5xl font-bold uppercase tracking-[0.18em] text-[#444444]">
              GET IN TOUCH
            </h2>
            <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#444444]/90 font-normal leading-relaxed">
              We’d love to hear from you. Send us a message and our pastry concierge will respond promptly.
            </p>
          </div>

          {submitted ? (
            <div className="bg-[#FAF8F5]/30 p-8 rounded-none text-center space-y-3 shadow-xs animate-in fade-in zoom-in-95 duration-200">
              <svg className="w-12 h-12 stroke-[#005243] fill-none mx-auto" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <h3 className="font-['Cormorant_Garamond',serif] text-2xl font-bold uppercase tracking-[0.16em] text-[#444444]">
                Message Received with Pleasure!
              </h3>
              <p className="font-['EB_Garamond',serif] text-sm text-[#525252]">
                Our head pastry concierge will contact you within 2 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-['Cormorant_Garamond',serif] tracking-[0.18em] uppercase font-bold text-[#444444] mb-1.5">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full bg-transparent border-2 border-[#444444]/75 rounded-2xl px-4 py-2.5 text-base sm:text-xs text-[#444444] placeholder:text-[#444444]/70 outline-none hover:border-[#444444] focus:border-[#444444] focus:bg-[#444444]/5 min-h-[44px] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-['Cormorant_Garamond',serif] tracking-[0.18em] uppercase font-bold text-[#444444] mb-1.5">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-transparent border-2 border-[#444444]/75 rounded-2xl px-4 py-2.5 text-base sm:text-xs text-[#444444] placeholder:text-[#444444]/70 outline-none hover:border-[#444444] focus:border-[#444444] focus:bg-[#444444]/5 min-h-[44px] transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-['Cormorant_Garamond',serif] tracking-[0.18em] uppercase font-bold text-[#444444] mb-1.5">
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-transparent border-2 border-[#444444]/75 rounded-2xl px-4 py-2.5 text-base sm:text-xs text-[#444444] placeholder:text-[#444444]/70 outline-none hover:border-[#444444] focus:border-[#444444] focus:bg-[#444444]/5 min-h-[44px] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-reason" className="block text-xs font-['Cormorant_Garamond',serif] tracking-[0.18em] uppercase font-bold text-[#444444] mb-1.5">
                    Reach Out To Us *
                  </label>
                  <select
                    id="contact-reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full bg-transparent border-2 border-[#444444]/75 rounded-2xl px-4 py-2.5 text-base sm:text-xs text-[#444444] outline-none hover:border-[#444444] focus:border-[#444444] focus:bg-[#444444]/5 min-h-[44px] transition-all"
                  >
                    <option value="Custom Cake Consultation" className="bg-[#FAF8F5] text-[#444444]">Custom Cake Consultation</option>
                    <option value="Christmas & New Year Gifting" className="bg-[#FAF8F5] text-[#444444]">Christmas &amp; New Year Gifting</option>
                    <option value="Corporate Bulk Order" className="bg-[#FAF8F5] text-[#444444]">Corporate Bulk Order</option>
                    <option value="Workshop & Training Inquiry" className="bg-[#FAF8F5] text-[#444444]">Workshop & Training Inquiry</option>
                    <option value="Feedback & Inquiries" className="bg-[#FAF8F5] text-[#444444]">General Feedback & Inquiries</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-['Cormorant_Garamond',serif] tracking-[0.18em] uppercase font-bold text-[#444444] mb-1.5">
                  Message Details
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your event date, preferred flavors, or guest count..."
                  className="w-full bg-transparent border-2 border-[#444444]/75 rounded-2xl px-4 py-3 text-base sm:text-xs text-[#444444] placeholder:text-[#444444]/70 outline-none hover:border-[#444444] focus:border-[#444444] focus:bg-[#444444]/5 resize-none transition-all"
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  className="btn-miam-rect !bg-white hover:!bg-[#FAF8F5] !text-[#444444] !border-[#444444]/25 w-full sm:w-auto px-10 cursor-pointer min-h-[44px] shadow-xs"
                >
                  SEND MESSAGE
                </button>
              </div>

            </form>
          )}

        </div>
      </section>

    </div>
  );
}
