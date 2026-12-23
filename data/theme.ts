/**
 * The Kreme Cakery (TKC) — Systematic Theme & Design Specification
 * Extracted directly from the Landing Page Haute Pâtisserie aesthetic.
 *
 * Single Source of Truth for brand colors, typography, surfaces, borders,
 * buttons, and reusable layout class presets across all pages and components.
 */

export const tkcTheme = {
  name: 'The Kreme Cakery Tony Taupe & Mindful Gray',
  description: 'Systematic Miam Haute Pâtisserie design tokens using Sherwin Williams Tony Taupe (#C8B9AA) & Mindful Gray (#C1BFB3)',

  // Master Color Palette Tokens
  colors: {
    // Canvas & Surface Backgrounds
    canvas: {
      hazelnut: '#C8B9AA',      // Tony Taupe: Hero, Navigation, Footer, Reviews canvas
      sand: '#C1BFB3',          // Mindful Gray: Announcement bar, 3 Pillars band, action pills
      ecru: '#D1C7B8',          // Warm Ecru card surface & app body default
      soft: '#D1C7B8',          // Soft parchment / deckle paper surface
      white: '#D1C7B8',         // Accessible Beige card / input / review surface
      subtle: '#C9BFAE',        // Secondary ecru surface
    },

    // Inks & Typography Colors
    ink: {
      primary: '#444444',       // Deep roast espresso ink: display headlines, button text, brand logo
      muted: '#5C5245',         // Editorial taupe: subheadings, body copy, product weights, review details
      rich: '#525252',          // Mid roast cocoa: chapter subtitles, cloud text
      faint: '#8C8173',         // Subtle hairline text & timestamps
      inverted: '#FFFFFF',      // White text on dark vitrine / overlays
      invertedMuted: 'rgba(255, 255, 255, 0.85)',
    },

    // Accents & Badges
    accent: {
      sand: '#C1BFB3',          // Sand accent (navigation, buttons, beads, badges)
      sandHover: '#ACA99D',     // Darker sand for hover states
      hazelnut: '#C8B9AA',      // Hazelnut accent (stars, badges, button hover)
      veg: '#005243',           // 100% Pure Vegetarian emerald mark & seal
    },

    // Borders & Hairlines
    border: {
      subtle: 'rgba(33, 28, 23, 0.15)',        // Standard card border & divider line
      medium: 'rgba(33, 28, 23, 0.25)',        // Hover state card borders & active chapter borders
      strong: 'rgba(33, 28, 23, 0.35)',        // Antique cartouche oval border & prominent frames
      hazelnut: 'rgba(200, 185, 170, 0.40)',    // Subtle hazelnut outline
      sand: '#C1BFB3',                          // Sand accent border
      whiteSubtle: 'rgba(255, 255, 255, 0.20)', // Glass / dark overlay borders
    },

    // Interactive Button Color Presets
    button: {
      // Signature Accessible Beige Rectangular Button (.btn-miam-rect)
      rect: {
        bg: '#D1C7B8',
        text: '#444444',
        border: 'rgba(68, 68, 68, 0.22)',
        hoverBg: '#C1BFB3',
        hoverBorder: '#444444',
        hoverText: '#444444',
      },
      // Card Action Button (ADD)
      cardAction: {
        bg: '#C1BFB3',
        hoverBg: '#C8B9AA',
        text: '#444444',
        border: 'rgba(33, 28, 23, 0.15)',
      },
      // Primary Hazelnut CTA (.btn-miam-rose / .btn-miam-bronze)
      hazelnutCta: {
        bg: '#C8B9AA',
        hoverBg: '#C1BFB3',
        text: '#444444',
        border: 'rgba(33, 28, 23, 0.20)',
      },
      // Inverted Dark Button
      dark: {
        bg: '#444444',
        hoverBg: '#C1BFB3',
        text: '#FAF8F5',
        hoverText: '#444444',
      },
    },

    // Badges & Status Pills
    badge: {
      bestseller: {
        bg: '#C8B9AA',
        text: '#444444',
      },
      sandPill: {
        bg: '#C1BFB3',
        text: '#444444',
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
    // Signature Accessible Beige Rectangular Button (.btn-miam-rect)
    rect: {
      bg: '#D1C7B8',
      text: '#444444',
      border: 'rgba(68, 68, 68, 0.22)',
      hoverBg: '#C1BFB3',
      hoverBorder: '#444444',
      hoverText: '#444444',
      className: 'btn-miam-rect min-h-[44px]',
    },
    // Card Action Button (ADD)
    cardAction: {
      bg: '#C1BFB3',
      hoverBg: '#C8B9AA',
      text: '#444444',
      border: 'rgba(33, 28, 23, 0.15)',
      className: "px-3.5 sm:px-4 py-2 rounded-xs bg-[#C1BFB3] hover:bg-[#C8B9AA] text-[#444444] border border-[#444444]/15 transition-all shadow-xs cursor-pointer min-h-[40px] flex items-center gap-1.5 text-xs font-['Cormorant_Garamond',serif] font-bold tracking-[0.16em] uppercase",
    },
    // Primary Hazelnut CTA (.btn-miam-rose / .btn-miam-bronze)
    hazelnutCta: {
      bg: '#C8B9AA',
      hoverBg: '#C1BFB3',
      text: '#444444',
      border: 'rgba(33, 28, 23, 0.20)',
      className: 'btn-miam-rose min-h-[44px]',
    },
    // Inverted Dark Button
    dark: {
      bg: '#444444',
      hoverBg: '#C1BFB3',
      text: '#FAF8F5',
      hoverText: '#444444',
      className: "px-5 py-2.5 bg-[#444444] text-[#FAF8F5] hover:bg-[#C1BFB3] hover:text-[#444444] transition-all font-['Cormorant_Garamond',serif] font-bold tracking-[0.16em] uppercase",
    },
  },

  // Borders alias
  borders: {
    subtle: 'rgba(33, 28, 23, 0.15)',
    medium: 'rgba(33, 28, 23, 0.25)',
    strong: 'rgba(33, 28, 23, 0.35)',
    hazelnut: 'rgba(200, 185, 170, 0.40)',
    sand: '#C1BFB3',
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
      h1: "font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-normal text-[#444444] tracking-[0.14em] sm:tracking-[0.18em] uppercase leading-tight",
      h2: "font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#444444]",
      h3: "font-['Cormorant_Garamond',serif] text-lg sm:text-2xl font-bold tracking-[0.06em] text-[#444444]",
      h4: "font-['Cormorant_Garamond',serif] text-sm tracking-[0.22em] font-bold uppercase text-[#444444]",
      body: "font-['EB_Garamond',serif] text-base sm:text-lg text-[#5C5245] leading-relaxed font-normal",
      bodyLead: "font-['EB_Garamond',serif] text-lg sm:text-xl text-[#444444] leading-relaxed font-normal",
      eyebrow: "font-['Cormorant_Garamond',serif] text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em] uppercase font-bold text-[#5C5245]",
      price: "font-['Plus_Jakarta_Sans',sans-serif] text-base sm:text-lg font-bold text-[#444444]",
      cardTitle: "font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold text-[#444444] group-hover:text-[#C1BFB3] transition-colors leading-snug",
      buttonRect: "btn-miam-rect min-h-[44px]",
      buttonAction: "px-3.5 sm:px-4 py-2 rounded-xs bg-[#C1BFB3] hover:bg-[#C8B9AA] text-[#444444] border border-[#444444]/15 transition-all shadow-xs cursor-pointer min-h-[40px] flex items-center gap-1.5 text-xs font-['Cormorant_Garamond',serif] font-bold tracking-[0.16em] uppercase",
      cardSurface: "bg-[#D1C7B8] border border-[#444444]/15 hover:border-[#444444]/35 transition-all duration-300 hover:shadow-xl rounded-xl overflow-hidden",
      navHeader: "bg-[#C1BFB3] text-white border-b border-white/20",
    },
  },

  // Surfaces & Layout Containers
  surfaces: {
    card: "bg-[#D1C7B8] border border-[#444444]/15 hover:border-[#444444]/35 transition-all duration-300 hover:shadow-xl rounded-xl overflow-hidden",
    cardSoft: "bg-[#D1C7B8] border border-[#444444]/15 hover:border-[#444444]/35 transition-all duration-300 hover:shadow-xl rounded-xl overflow-hidden",
    whiteCard: "bg-[#D1C7B8] border border-[#444444]/15 hover:border-[#444444]/35 transition-all duration-300 hover:shadow-xl rounded-xl overflow-hidden",
    bannerHazelnut: "bg-[#C8B9AA] text-[#444444]",
    bannerSand: "bg-[#C1BFB3] text-white border-b border-white/20",
    stageGradient: "bg-gradient-to-b from-[#D1C7B8] to-[#C9BFAE]",
  },

  // Shadows
  shadows: {
    subtle: "0 4px 16px rgba(33, 28, 23, 0.05)",
    card: "0 12px 36px rgba(33, 28, 23, 0.08)",
    hover: "0 8px 20px rgba(200, 185, 170, 0.35)",
    sandHover: "0 8px 20px rgba(193, 191, 179, 0.35)",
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
