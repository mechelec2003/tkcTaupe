import { ShowcaseCard } from './types';

/**
 * Seasonal Christmas & New Year celebration cards tailored for The Kreme Cakery (TKC):
 * 1. CHRISTMAS GRANDEUR (Winter Nut Confections, Pure Butter Cakes & Belgian Pralines)
 * 2. YULETIDE CHERRY & NOIR (German Black Forest Gâteaux & Dark Cherry Compote)
 * 3. WINTER GIFT BOXES (Caramelized Biscoff Pastries & Belgian Chocolate Tres Leches)
 * 4. NEW YEAR SOIRÉE (Hazelnut & Dark Chocolate Midnight Centerpieces)
 *
 * Each card features dedicated Soft Ecru handmade paper background flatlays
 * that merge seamlessly with the antique French deckle paper section.
 */
export const DEFAULT_FESTIVE_CARDS: ShowcaseCard[] = [
  {
    id: 'christmas-grandeur',
    titleLine1: 'CHRISTMAS GRANDEUR',
    subtitle: 'Roasted Hazelnuts, Pure Butter Cakes & Belgian Pralines',
    description: 'Curated Christmas keepsake hampers delivered chilled across Delhi NCR.',
    buttonText: 'ORDER CHRISTMAS HAMPER',
    buttonLink: '/gifting',
    bgImage: '/assets/festive/christmas_soft_ecru_bg.jpg',
    titleColor: 'text-[#211C17]',
    accentTextColor: 'text-[#6E5F51]',
    descColor: 'text-[#4A4036]',
    buttonBg: 'bg-[#211C17]',
    buttonTextColor: 'text-[#FAF8F5]',
    buttonHoverBg: 'hover:bg-[#B8B6A9] hover:text-[#211C17]',
    imageSrc: '/assets/festive/christmas_hamper_hero.jpg',
    imageAlt: 'The Kreme Cakery Luxury Christmas Keepsake Hamper Trunk with Signature Cakes',
    badge: 'LIMITED HOLIDAY EDITION',
    badgeColor: 'text-[#211C17]',
    badgeTextColor: 'text-[#211C17]',
  },
  {
    id: 'yuletide-noir',
    titleLine1: 'YULETIDE CHERRY & NOIR',
    subtitle: 'Belgian Dark Cocoa, Ruby Cherry Compote & Gold Leaf',
    description: '100% pure vegetarian winter centerpiece cakes baked fresh daily.',
    buttonText: 'SHOP HOLIDAY CAKES',
    buttonLink: '/store?category=Cakes',
    bgImage: '/assets/festive/yuletide_cherry_ecru_bg.jpg',
    titleColor: 'text-[#211C17]',
    accentTextColor: 'text-[#6E5F51]',
    descColor: 'text-[#4A4036]',
    buttonBg: 'bg-[#211C17]',
    buttonTextColor: 'text-[#FAF8F5]',
    buttonHoverBg: 'hover:bg-[#B8B6A9] hover:text-[#211C17]',
    imageSrc: '/assets/festive/christmas_black_forest_featured.jpg',
    imageAlt: 'The Kreme Cakery German Black Forest Cake Styled for Christmas',
    badge: '100% EGGLESS HOLIDAY CAKE',
    badgeColor: 'text-[#211C17]',
    badgeTextColor: 'text-[#211C17]',
  },
  {
    id: 'winter-gift-boxes',
    titleLine1: 'WINTER GIFT BOXES',
    subtitle: 'Caramelized Biscoff Pastries & Belgian Chocolate Tres Leches',
    description: 'Spiced patisserie gift boxes tied with hazelnut satin ribbon for effortless holiday gifting.',
    buttonText: 'EXPLORE GIFT BOXES',
    buttonLink: '/store?category=Pastries',
    bgImage: '/assets/festive/winter_biscoff_ecru_bg.jpg',
    titleColor: 'text-[#211C17]',
    accentTextColor: 'text-[#6E5F51]',
    descColor: 'text-[#4A4036]',
    buttonBg: 'bg-[#211C17]',
    buttonTextColor: 'text-[#FAF8F5]',
    buttonHoverBg: 'hover:bg-[#B8B6A9] hover:text-[#211C17]',
    imageSrc: '/assets/festive/winter_biscoff_featured.jpg',
    imageAlt: 'Curated Winter Patisserie Gift Box with Chocolate Biscoff Pastries and Chocolate Tres Leches',
    badge: 'WINTER HOLIDAY SELECTION',
    badgeColor: 'text-[#211C17]',
    badgeTextColor: 'text-[#211C17]',
  },
  {
    id: 'new-year-soiree',
    titleLine1: 'NEW YEAR SOIRÉE',
    subtitle: '54% Belgian Noir, Roasted Hazelnut Praline & Midnight Centerpieces',
    description: 'Architectural celebration cakes crafted to welcome the New Year in grand style.',
    buttonText: 'ORDER NEW YEAR CAKE',
    buttonLink: '/custom-cakes',
    bgImage: '/assets/festive/milestone_soft_ecru_bg.jpg',
    titleColor: 'text-[#211C17]',
    accentTextColor: 'text-[#6E5F51]',
    descColor: 'text-[#4A4036]',
    buttonBg: 'bg-[#211C17]',
    buttonTextColor: 'text-[#FAF8F5]',
    buttonHoverBg: 'hover:bg-[#B8B6A9] hover:text-[#211C17]',
    imageSrc: '/assets/festive/new_year_soiree_featured.jpg',
    imageAlt: 'The Kreme Cakery Hazelnut Dark Chocolate Cake Styled for New Year Soirée',
    badge: 'MIDNIGHT GALA EDITION',
    badgeColor: 'text-[#211C17]',
    badgeTextColor: 'text-[#211C17]',
  },
];
