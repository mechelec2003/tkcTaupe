'use client';

import React from 'react';
import Link from 'next/link';
import { ParisianAtelierDivider } from '../../components/ParisianAtelierDivider';

export default function FoundersNotePage() {
  return (
    <div className="bg-[#D1C7B8] text-[#444444] min-h-screen py-12 sm:py-24 px-4 sm:px-12">
      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-12">
        
        {/* ========================================================
            0. ATELIER HEADER
            ======================================================== */}
        <div className="text-center pt-2 sm:pt-4">
          <h1 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.18em] text-[#444444] mb-3">
            A Note from Our Founder
          </h1>
          <div className="w-16 h-0.5 bg-[#C8B9AA] mx-auto mt-2" />
        </div>

        {/* Pull Quote Header */}
        <div className="text-center font-['Cormorant_Garamond',serif] text-xl sm:text-3xl italic font-medium text-[#444444] max-w-2xl mx-auto leading-snug">
          "One remarkable year of choosing authentic craft over convention, baking 100% vegetarian creations with unhurried precision."
        </div>

        {/* ========================================================
            2. HEARTFELT LETTER IN UPRIGHT ROMAN SERIF (Readable, No Fatigue)
            ======================================================== */}
        <div className="space-y-6 sm:space-y-7 text-left max-w-3xl mx-auto font-['EB_Garamond',serif] text-base sm:text-lg text-[#444444] leading-[1.8] sm:leading-[1.95] font-normal">
          <p>
            The Kreme Cakery began in late 2025 with a focused vision, a single oven, and a heartfelt determination to elevate 100% pure vegetarian desserts. Too often, eggless cakes were treated as an afterthought: heavy, overly sweet, and lacking depth. I wanted to prove that cakes, pastries, and layered desserts crafted completely without eggs could rival the finest patisseries anywhere, uniting airy sponges, silky ganaches, and vibrant fruit compotes.
          </p>

          <p>
            From our earliest test bakes in late 2025 to opening our flagship doors in early 2026 at DLF Super Mart - 1 in DLF City Phase 4, Gurugram, every recipe was refined batch by batch. Slowly, one birthday, anniversary, and festive table at a time, patrons across Gurugram and Delhi NCR welcomed our creations into their homes, not just because they were pure vegetarian, but because every bite felt unforgettable.
          </p>

          <p>
            Throughout this extraordinary first year, our dedicated team of pastry artisans has poured immense care into baking fresh daily batches, from slow-soaked Rose and Chocolate Tres Leches to crisp Hazelnut Praline pastries and Belgian chocolate celebration cakes. Alongside our kitchen craft, we established temperature-controlled dispatch so delicate mousse and cheesecake creations arrive just as pristine as they leave our counter.
          </p>

          <p>
            As we celebrate one full year of The Kreme Cakery, we remain proudly independent, hands-on, and rooted in honest ingredients. Thank you for welcoming our artisanal boxes onto your celebration tables throughout our very first year. Our sweetest chapters are still ahead.
          </p>
        </div>

        {/* Parisian Atelier Divider Ribbon */}
        <ParisianAtelierDivider />

        {/* ========================================================
            3. HANDWRITTEN SCRIPT SIGNATURE
            ======================================================== */}
        <div className="pt-2 sm:pt-4 text-center space-y-2">
          {/* Cursive Signature */}
          <div className="font-['Alex_Brush',cursive] text-4xl sm:text-6xl text-[#444444] tracking-wide select-none">
            Bhavvya Aggarwal
          </div>
          <div className="text-xs sm:text-sm font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#5C5245]">
            Founder &amp; Head Chef · The Kreme Cakery
          </div>
        </div>

        {/* Explore Store Button */}
        <div className="pt-8 text-center">
          <Link
            href="/store"
            className="btn-miam-rose min-h-[44px] inline-flex items-center"
          >
            EXPLORE OUR CREATIONS
          </Link>
        </div>

      </div>
    </div>
  );
}
