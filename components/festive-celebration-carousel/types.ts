import React from 'react';

/**
 * Individual panoramic card specification for the celebration showcase.
 */
export interface ShowcaseCard {
  /** Unique card identifier */
  id: string;
  /** Primary headline line */
  titleLine1: string;
  /** Optional second headline line */
  titleLine2?: string;
  /** Editorial subtitle / sensory caption */
  subtitle?: string;
  /** Sensory description or promotional summary */
  description: string;
  /** Call-to-action button label (e.g. "Order Festive Hamper") */
  buttonText: string;
  /** Target URL, path, or route */
  buttonLink: string;
  /** Background photographic image path or URL */
  bgImage?: string;
  /** Background CSS class or fallback gradient/color (used when bgImage is omitted) */
  bgClass?: string;
  /** Optional inline background color (e.g. '#211C17') */
  bgColor?: string;
  /** Primary title text color class or CSS color string (e.g. 'text-white' or '#ffffff') */
  titleColor?: string;
  /** Accent title highlight text color class or CSS color string (e.g. 'text-[#C8B9AA]' or '#C8B9AA') */
  accentTextColor?: string;
  /** Description text color class or CSS color string (e.g. 'text-white/90' or 'rgba(255,255,255,0.9)') */
  descColor?: string;
  /** CTA button background class or CSS color (e.g. 'bg-[#C1BFB3]' or '#C1BFB3') */
  buttonBg?: string;
  /** CTA button text color class or CSS color (e.g. 'text-[#444444]' or '#211C17') */
  buttonTextColor?: string;
  /** CTA button hover background class or CSS color */
  buttonHoverBg?: string;
  /** Showcase culinary/product image path or URL */
  imageSrc: string;
  /** Accessible alt text for showcase image */
  imageAlt: string;
  /** Optional badge pill label (e.g. "✦ PURE VEGETARIAN ATELIER ✦") */
  badge?: string;
  /** Optional badge pill styling */
  badgeColor?: string;
  badgeTextColor?: string;
}

/**
 * Theme configuration to align the carousel with any parent website design system.
 * Supports both Tailwind utility classes (e.g. 'bg-[#D1C7B8]') and raw CSS values (e.g. '#D1C7B8').
 */
export interface ShowcaseTheme {
  /** Theme display name (e.g. 'TKC Haute Hazelnut & Sand') */
  name?: string;
  /** Section container background color or Tailwind class */
  sectionBg?: string;
  /** Section top/bottom border style */
  sectionBorder?: string;
  /** Active pagination dot color */
  activeDotColor?: string;
  /** Inactive pagination dot color */
  inactiveDotColor?: string;
  /** Left/Right arrow circle button background */
  arrowBg?: string;
  /** Left/Right arrow icon color */
  arrowColor?: string;
  /** Left/Right arrow hover background */
  arrowHoverBg?: string;
  /** Left/Right arrow border color */
  arrowBorder?: string;
  /** Card outer elevation/shadow class */
  cardShadow?: string;
  /** Card border-radius class */
  cardRadius?: string;
  /** Headline font family style or Tailwind class */
  titleFont?: string;
  /** Body/description font family */
  bodyFont?: string;
  /** Default CTA button background class or CSS color */
  defaultButtonBg?: string;
  /** Default CTA button text color class or CSS color */
  defaultButtonTextColor?: string;
  /** Default CTA button hover background class or CSS color */
  defaultButtonHoverBg?: string;
}

/**
 * Component props for FestiveShowcaseCarousel.
 */
export interface FestiveShowcaseCarouselProps {
  /** Array of celebration cards. Defaults to the 4 authentic festive cards if omitted. */
  cards?: ShowcaseCard[];
  /** Theme styling configuration or one of the pre-built presets. */
  theme?: ShowcaseTheme;
  /** Auto-scroll interval in milliseconds. Set to 0 to disable automatic loop. Default: 4500 */
  autoplayInterval?: number;
  /**
   * Custom Link renderer for zero-friction integration with Next.js, React Router, Remix, or vanilla HTML.
   */
  renderLink?: (props: {
    to: string;
    className: string;
    children: React.ReactNode;
    card: ShowcaseCard;
  }) => React.ReactNode;
  /** Callback fired when a card CTA button is clicked */
  onCardAction?: (card: ShowcaseCard) => void;
  /** Optional section header title */
  sectionTitle?: string;
  /** Optional section header subtitle */
  sectionSubtitle?: string;
  /** Optional additional CSS class name for the wrapper `<section>` element */
  className?: string;
  /** Disable infinite loop wrap (stops at end) if true. Default: false */
  disableInfiniteLoop?: boolean;
}
