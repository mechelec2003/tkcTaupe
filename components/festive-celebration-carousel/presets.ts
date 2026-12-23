import { ShowcaseTheme } from './types';

/**
 * 0. The Kreme Cakery Haute Hazelnut & Sand Theme
 * Seamlessly harmonized with #C8B9AA (Hazelnut), #C1BFB3 (Sand), and #211C17 (Deep Roast Ink)
 */
export const tkcTheme: ShowcaseTheme = {
  name: 'TKC Haute Hazelnut & Sand',
  sectionBg: '#C2A27C',
  sectionBorder: 'border-none',
  activeDotColor: '#444444',
  inactiveDotColor: '#C1BFB3',
  arrowBg: 'bg-[#D1C7B8]',
  arrowColor: '#444444',
  arrowHoverBg: 'hover:bg-[#211C17] hover:text-[#FAF8F5]',
  arrowBorder: 'border-[#444444]/20',
  cardShadow: 'shadow-[0_12px_36px_rgba(33,28,23,0.08)]',
  cardRadius: 'rounded-2xl',
  titleFont: "font-['Cormorant_Garamond',serif] font-bold tracking-[0.16em]",
  bodyFont: "font-['EB_Garamond',serif]",
  defaultButtonBg: 'bg-[#211C17]',
  defaultButtonTextColor: 'text-[#FAF8F5]',
  defaultButtonHoverBg: 'hover:bg-[#C1BFB3] hover:text-[#444444]',
};

/**
 * 1. Default Atelier Theme (Warm Terracotta, Cream & Midnight Cocoa)
 * Matches The Kreme Cakery / NordBakery signature aesthetic.
 */
export const atelierTheme: ShowcaseTheme = {
  name: 'Atelier Terracotta & Cream',
  sectionBg: 'bg-[#FAF0EB]',
  sectionBorder: 'border-[#422F2B]/10',
  activeDotColor: '#444444',
  inactiveDotColor: 'rgba(33, 28, 23, 0.35)',
  arrowBg: 'bg-[#D1C7B8]',
  arrowColor: '#281315',
  arrowHoverBg: 'hover:bg-[#FAF0EB]',
  arrowBorder: 'border-black/10',
  cardShadow: 'shadow-[0_16px_36px_rgba(40,19,21,0.18)]',
  cardRadius: 'rounded-3xl',
  titleFont: "font-['Playfair_Display']",
  bodyFont: 'font-sans',
  defaultButtonBg: 'bg-[#D1C7B8]',
  defaultButtonTextColor: 'text-[#0B1528]',
  defaultButtonHoverBg: 'hover:bg-[#FAF0EB]',
};

/**
 * 2. Royal Midnight Theme (Deep Midnight Navy, Champagne Gold & Pure White)
 * Perfect for luxury jewelry, fine dining, VIP events, or dark-mode premium websites.
 */
export const royalMidnightTheme: ShowcaseTheme = {
  name: 'Royal Midnight & Gold',
  sectionBg: 'bg-[#0B132B]',
  sectionBorder: 'border-white/10',
  activeDotColor: '#FFDE59',
  inactiveDotColor: 'rgba(255, 255, 255, 0.25)',
  arrowBg: 'bg-[#1C2541]',
  arrowColor: '#FFDE59',
  arrowHoverBg: 'hover:bg-[#3A506B]',
  arrowBorder: 'border-white/15',
  cardShadow: 'shadow-[0_20px_45px_rgba(0,0,0,0.5)]',
  cardRadius: 'rounded-3xl',
  titleFont: "font-['Cinzel',serif,'Playfair_Display']",
  bodyFont: 'font-sans',
  defaultButtonBg: 'bg-[#FFDE59]',
  defaultButtonTextColor: 'text-[#0B132B]',
  defaultButtonHoverBg: 'hover:bg-[#D1C7B8]',
};

/**
 * 3. Minimalist Modern Theme (Crisp Off-White, Sleek Charcoal & Zinc)
 * Ideal for modern D2C eCommerce, tech-forward boutiques, clean Scandinavian aesthetics.
 */
export const minimalistTheme: ShowcaseTheme = {
  name: 'Minimalist Zinc & Chalk',
  sectionBg: 'bg-[#F8F9FA]',
  sectionBorder: 'border-zinc-200',
  activeDotColor: '#444444',
  inactiveDotColor: '#E4E4E7',
  arrowBg: 'bg-[#D1C7B8]',
  arrowColor: '#444444',
  arrowHoverBg: 'hover:bg-zinc-100',
  arrowBorder: 'border-zinc-200',
  cardShadow: 'shadow-[0_10px_30px_rgba(0,0,0,0.06)]',
  cardRadius: 'rounded-2xl',
  titleFont: 'font-sans tracking-tight',
  bodyFont: 'font-sans',
  defaultButtonBg: 'bg-zinc-900',
  defaultButtonTextColor: 'text-white',
  defaultButtonHoverBg: 'hover:bg-zinc-800',
};

/**
 * 4. Festive Emerald & Ruby Theme (Winter Holiday & Celebration Jewel Tones)
 * Captures Christmas Eve, New Year galas, wedding centerpieces and holiday hampers.
 */
export const festiveEmeraldTheme: ShowcaseTheme = {
  name: 'Festive Emerald & Ruby',
  sectionBg: 'bg-[#0A261D]',
  sectionBorder: 'border-[#D4AF37]/20',
  activeDotColor: '#D4AF37',
  inactiveDotColor: 'rgba(212, 175, 55, 0.3)',
  arrowBg: 'bg-[#0E3528]',
  arrowColor: '#D4AF37',
  arrowHoverBg: 'hover:bg-[#D4AF37] hover:text-[#0A261D]',
  arrowBorder: 'border-[#D4AF37]/30',
  cardShadow: 'shadow-[0_20px_45px_rgba(0,0,0,0.6)]',
  cardRadius: 'rounded-2xl',
  titleFont: "font-['Playfair_Display',serif]",
  bodyFont: 'font-sans',
  defaultButtonBg: 'bg-[#D4AF37]',
  defaultButtonTextColor: 'text-[#0A261D]',
  defaultButtonHoverBg: 'hover:bg-amber-400',
};

/**
 * 5. Blush Rose Theme (Soft Blush Rose, Strawberry & Deep Berry Noir)
 * Ideal for Valentine's, wedding cakes, dessert bars, and boutique romantic bakeries.
 */
export const blushRoseTheme: ShowcaseTheme = {
  name: 'Blush Rose & Berry',
  sectionBg: 'bg-[#FFF5F6]',
  sectionBorder: 'border-[#FFCCD5]/50',
  activeDotColor: '#D90429',
  inactiveDotColor: 'rgba(217, 4, 41, 0.2)',
  arrowBg: 'bg-[#D1C7B8]',
  arrowColor: '#D90429',
  arrowHoverBg: 'hover:bg-[#FFF0F3]',
  arrowBorder: 'border-[#FFCCD5]',
  cardShadow: 'shadow-[0_16px_36px_rgba(217,4,41,0.12)]',
  cardRadius: 'rounded-3xl',
  titleFont: "font-['Playfair_Display',serif]",
  bodyFont: 'font-sans',
  defaultButtonBg: 'bg-[#D90429]',
  defaultButtonTextColor: 'text-white',
  defaultButtonHoverBg: 'hover:bg-[#EF233C]',
};

export const THEME_PRESETS = {
  atelier: atelierTheme,
  royalMidnight: royalMidnightTheme,
  minimalist: minimalistTheme,
  festiveEmerald: festiveEmeraldTheme,
  blushRose: blushRoseTheme,
  tkc: tkcTheme,
};

