/**
 * The Kreme Cakery (TKC) — Systematic Theme & Design Specification
 * Extracted directly from the Landing Page Haute Pâtisserie aesthetic.
 *
 * Single Source of Truth for brand colors, typography, surfaces, borders,
 * buttons, and reusable layout class presets across all pages and components.
 */

export const tkcTheme = {
  name: 'The Kreme Cakery Tony Taupe & Mindful Gray',
  description: 'Systematic Miam Haute Pâtisserie design tokens using Sherwin Williams Tony Taupe (#BBAA9A) & Mindful Gray (#B8B6A9)',

  // Master Color Palette Tokens
  colors: {
    // Canvas & Surface Backgrounds
    canvas: {
      hazelnut: '#BBAA9A',      // Tony Taupe: Hero, Navigation, Footer, Reviews canvas
      sand: '#B8B6A9',          // Mindful Gray: Announcement bar, 3 Pillars band, action pills
      ecru: '#F8F6F0',          // Warm Ecru card surface & app body default
      soft: '#FAF8F5',          // Soft parchment / deckle paper surface
      white: '#FFFFFF',         // Crisp white card / input / review surface
      subtle: '#EFECE4',        // Secondary ecru surface
    },

    // Inks & Typography Colors
    ink: {
      primary: '#211C17',       // Deep roast espresso ink: display headlines, button text, brand logo
      muted: '#5C5245',         // Editorial taupe: subheadings, body copy, product weights, review details
      rich: '#3E352C',          // Mid roast cocoa: chapter subtitles, cloud text
      faint: '#8C8173',         // Subtle hairline text & timestamps
      inverted: '#FFFFFF',      // White text on dark vitrine / overlays
      invertedMuted: 'rgba(255, 255, 255, 0.85)',
    },

    // Accents & Badges
    accent: {
      sand: '#B8B6A9',          // Sand accent (navigation, buttons, beads, badges)
      sandHover: '#9F9D90',     // Darker sand for hover states
      hazelnut: '#BBAA9A',      // Hazelnut accent (stars, badges, button hover)
      veg: '#005243',           // 100% Pure Vegetarian emerald mark & seal
    },

    // Borders & Hairlines
    border: {
      subtle: 'rgba(33, 28, 23, 0.15)',        // Standard card border & divider line
      medium: 'rgba(33, 28, 23, 0.25)',        // Hover state card borders & active chapter borders
      strong: 'rgba(33, 28, 23, 0.35)',        // Antique cartouche oval border & prominent frames
      hazelnut: 'rgba(187, 170, 154, 0.40)',    // Subtle hazelnut outline
      sand: '#B8B6A9',                          // Sand accent border
      whiteSubtle: 'rgba(255, 255, 255, 0.20)', // Glass / dark overlay borders
    },

    // Interactive Button Color Presets
    button: {
      // Signature White Rectangular Button (.btn-miam-rect)
      rect: {
        bg: '#FFFFFF',
        text: '#211C17',
        border: 'rgba(33, 28, 23, 0.14)',
        hoverBg: '#B8B6A9',
        hoverBorder: '#211C17',
        hoverText: '#211C17',
      },
      // Card Action Button (ADD)
      cardAction: {
        bg: '#B8B6A9',
        hoverBg: '#BBAA9A',
        text: '#211C17',
        border: 'rgba(33, 28, 23, 0.15)',
      },
      // Primary Hazelnut CTA (.btn-miam-rose / .btn-miam-bronze)
      hazelnutCta: {
        bg: '#BBAA9A',
        hoverBg: '#B8B6A9',
        text: '#211C17',
        border: 'rgba(33, 28, 23, 0.20)',
      },
      // Inverted Dark Button
      dark: {
        bg: '#211C17',
        hoverBg: '#B8B6A9',
        text: '#FAF8F5',
        hoverText: '#211C17',
      },
    },

    // Badges & Status Pills
    badge: {
      bestseller: {
        bg: '#BBAA9A',
        text: '#211C17',
      },
      sandPill: {
        bg: '#B8B6A9',
        text: '#211C17',
      },
      darkGlass: {
        bg: 'rgba(33, 28, 23, 0.80)',
        text: 'rgba(255, 255, 255, 0.95)',
        border: 'rgba(255, 255, 255, 0.20)',
      },
      veg: {
        border: '#005243',
        pip: '#005243',
        bg: '#FFFFFF',
      },
    },
  },

  // Interactive Buttons (Direct interface contract from PROJECT.md § Interface Contracts)
  buttons: {
    // Signature White Rectangular Button (.btn-miam-rect)
    rect: {
      bg: '#FFFFFF',
      text: '#211C17',
      border: 'rgba(33, 28, 23, 0.14)',
      hoverBg: '#B8B6A9',
      hoverBorder: '#211C17',
      hoverText: '#211C17',
      className: 'btn-miam-rect min-h-[44px]',
    },
    // Card Action Button (ADD)
    cardAction: {
      bg: '#B8B6A9',
      hoverBg: '#BBAA9A',
      text: '#211C17',
      border: 'rgba(33, 28, 23, 0.15)',
      className: "px-3.5 sm:px-4 py-2 rounded-xs bg-[#B8B6A9] hover:bg-[#BBAA9A] text-[#211C17] border border-[#211C17]/15 transition-all shadow-xs cursor-pointer min-h-[40px] flex items-center gap-1.5 text-xs font-['Cormorant_Garamond',serif] font-bold tracking-[0.16em] uppercase",
    },
    // Primary Hazelnut CTA (.btn-miam-rose / .btn-miam-bronze)
    hazelnutCta: {
      bg: '#BBAA9A',
      hoverBg: '#B8B6A9',
      text: '#211C17',
      border: 'rgba(33, 28, 23, 0.20)',
      className: 'btn-miam-rose min-h-[44px]',
    },
    // Inverted Dark Button
    dark: {
      bg: '#211C17',
      hoverBg: '#B8B6A9',
      text: '#FAF8F5',
      hoverText: '#211C17',
      className: "px-5 py-2.5 bg-[#211C17] text-[#FAF8F5] hover:bg-[#B8B6A9] hover:text-[#211C17] transition-all font-['Cormorant_Garamond',serif] font-bold tracking-[0.16em] uppercase",
    },
  },

  // Borders alias
  borders: {
    subtle: 'rgba(33, 28, 23, 0.15)',
    medium: 'rgba(33, 28, 23, 0.25)',
    strong: 'rgba(33, 28, 23, 0.35)',
    hazelnut: 'rgba(187, 170, 154, 0.40)',
    sand: '#B8B6A9',
    whiteSubtle: 'rgba(255, 255, 255, 0.20)',
  },

  // Master Typography Specification
  typography: {
    fonts: {
      headline: "'Cormorant Garamond', Garamond, Georgia, serif",
      body: "'EB Garamond', Garamond, Georgia, serif",
      ui: "'Plus Jakarta Sans', 'Isidora Sans Alt', -apple-system, BlinkMacSystemFont, sans-serif",
      signature: "'Alex Brush', cursive",
    },

    // Standardized Tailwind CSS Class Presets
    classes: {
      h1: "font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-normal text-[#211C17] tracking-[0.14em] sm:tracking-[0.18em] uppercase leading-tight",
      h2: "font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#211C17]",
      h3: "font-['Cormorant_Garamond',serif] text-lg sm:text-2xl font-bold tracking-[0.06em] text-[#211C17]",
      h4: "font-['Cormorant_Garamond',serif] text-sm tracking-[0.22em] font-bold uppercase text-[#211C17]",
      body: "font-['EB_Garamond',serif] text-base sm:text-lg text-[#5C5245] leading-relaxed font-normal",
      bodyLead: "font-['EB_Garamond',serif] text-lg sm:text-xl text-[#211C17] leading-relaxed font-normal",
      eyebrow: "font-['Cormorant_Garamond',serif] text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em] uppercase font-bold text-[#5C5245]",
      price: "font-['Plus_Jakarta_Sans',sans-serif] text-base sm:text-lg font-bold text-[#211C17]",
      cardTitle: "font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold text-[#211C17] group-hover:text-[#B8B6A9] transition-colors leading-snug",
      buttonRect: "btn-miam-rect min-h-[44px]",
      buttonAction: "px-3.5 sm:px-4 py-2 rounded-xs bg-[#B8B6A9] hover:bg-[#BBAA9A] text-[#211C17] border border-[#211C17]/15 transition-all shadow-xs cursor-pointer min-h-[40px] flex items-center gap-1.5 text-xs font-['Cormorant_Garamond',serif] font-bold tracking-[0.16em] uppercase",
      cardSurface: "bg-[#F8F6F0] border border-[#211C17]/15 hover:border-[#211C17]/35 transition-all duration-300 hover:shadow-xl rounded-xl overflow-hidden",
      navHeader: "bg-[#B8B6A9] text-white border-b border-white/20",
    },
  },

  // Surfaces & Layout Containers
  surfaces: {
    card: "bg-[#F8F6F0] border border-[#211C17]/15 hover:border-[#211C17]/35 transition-all duration-300 hover:shadow-xl rounded-xl overflow-hidden",
    cardSoft: "bg-[#FAF8F5] border border-[#211C17]/15 hover:border-[#211C17]/35 transition-all duration-300 hover:shadow-xl rounded-xl overflow-hidden",
    whiteCard: "bg-white border border-[#211C17]/15 hover:border-[#211C17]/35 transition-all duration-300 hover:shadow-xl rounded-xl overflow-hidden",
    bannerHazelnut: "bg-[#BBAA9A] text-[#211C17]",
    bannerSand: "bg-[#B8B6A9] text-white border-b border-white/20",
    stageGradient: "bg-gradient-to-b from-[#FAF8F5] to-[#EFECE4]",
  },

  // Shadows
  shadows: {
    subtle: "0 4px 16px rgba(33, 28, 23, 0.05)",
    card: "0 12px 36px rgba(33, 28, 23, 0.08)",
    hover: "0 8px 20px rgba(187, 170, 154, 0.35)",
    sandHover: "0 8px 20px rgba(184, 182, 169, 0.35)",
  },
} as const;

export type TKCTheme = typeof tkcTheme;

// Direct named sub-token exports for clean selective imports
export const THEME_COLORS = tkcTheme.colors;
export const THEME_FONTS = tkcTheme.typography.fonts;
export const THEME_CLASSES = tkcTheme.typography.classes;
export const THEME_BUTTONS = tkcTheme.buttons;
export const THEME_BORDERS = tkcTheme.borders;
export const THEME_SURFACES = tkcTheme.surfaces;
export const THEME_SHADOWS = tkcTheme.shadows;

export default tkcTheme;
