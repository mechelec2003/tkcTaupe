# 🎀 Festive & Celebration Carousel Component

> An autonomous, exportable, infinite bi-directional panoramic carousel built with React, TypeScript, and Tailwind CSS. Originally crafted for the 3rd section of the bakery landing page (featuring festive milestones like Diwali, Bhai Dooj, Karwa Chauth, and Milestone Celebrations).
> 
> **Designed to be 100% portable**: drop this folder into any React, Next.js, Vite, or Remix project and customize its colors, fonts, and data to match your brand.

---

## ⚡ Key Highlights

- **Zero Third-Party Slider Dependencies**: Uses clean native CSS flexbox with `snap-x` and bi-directional buffer wrapping. No bulky Swiper or Slick dependencies.
- **Zero Icon Library Requirements**: SVG chevron arrows and CTA icons are bundled inline—no need to install `lucide-react` or `react-icons`.
- **Universal Routing**: Seamlessly plugs into Next.js (`next/link`), React Router (`react-router-dom`), Remix, or plain HTML `<a>` tags via the `renderLink` prop.
- **Deep Theme Customization**: Supports both **Tailwind CSS classes** (e.g. `bg-[#FAF0EB]`) and **direct CSS color values** (e.g. `#FAF0EB`, `rgb(...)`) without breaking.
- **5 Pre-Built Theme Presets**:
  1. `atelierTheme`: Warm Terracotta, Clotted Cream & Midnight Cocoa
  2. `royalMidnightTheme`: Deep Midnight Navy, Champagne Gold & Pure White
  3. `minimalistTheme`: Crisp Off-White, Sleek Zinc & Modern Neutral
  4. `festiveEmeraldTheme`: Royal Emerald Jewel Tone, Radiant Gold & Amber
  5. `blushRoseTheme`: Soft Blush Rose, Strawberry & Deep Berry Noir
- **Self-Contained High-Res Assets**: Includes high-resolution photographic background textures and hamper imagery in the `./assets` directory.

---

## 📁 Package Structure

```text
festive-celebration-carousel/
├── assets/                          # Photographic celebration backgrounds & hamper images
│   ├── bhai_dooj_gifting_bg.jpg
│   ├── diwali_hampers_bg.jpg
│   ├── karwa_chauth_romance_bg.jpg
│   ├── hero_croissant_burst.jpg
│   ├── rose_tres_leches.jpg
│   ├── chocolate_biscoff_pastry.jpg
│   └── hero_chocolate_pour.png
├── defaultCards.ts                  # Default festive milestone card definitions
├── Demo.tsx                         # Interactive preset switcher & test playground
├── FestiveShowcaseCarousel.tsx      # Main production-ready carousel component
├── index.ts                         # Clean barrel export entry point
├── presets.ts                       # 5 pre-built designer themes
├── README.md                        # Complete integration guide & documentation
└── types.ts                         # Full TypeScript type definitions
```

---

## 🚀 30-Second Quickstart

### 1. Copy the Folder
Copy the `festive-celebration-carousel` folder into your new project's `components/` or `src/` directory:

```bash
cp -r festive-celebration-carousel /path-to-your-project/src/components/
```

### 2. Import & Render
```tsx
import React from 'react';
import { FestiveShowcaseCarousel } from './components/festive-celebration-carousel';

export default function LandingPage() {
  return (
    <main>
      <FestiveShowcaseCarousel />
    </main>
  );
}
```
*That's it! It renders the festive celebration cards with automatic bi-directional infinite loop, hover pause, responsive touch swipe, and navigation arrows.*

---

## 🎨 Theme Customization (Match Any Website)

### Option A: Use a Pre-Built Preset
```tsx
import {
  FestiveShowcaseCarousel,
  royalMidnightTheme,
} from './components/festive-celebration-carousel';

export default function LuxurySite() {
  return (
    <FestiveShowcaseCarousel
      theme={royalMidnightTheme}
      sectionTitle="Exclusive Seasonal Collections"
      sectionSubtitle="Curated gift sets crafted for discerning palates."
    />
  );
}
```

### Option B: Custom Brand Palette (Hex Colors or Tailwind)
You can override any specific color or style property:

```tsx
import { FestiveShowcaseCarousel, ShowcaseTheme } from './components/festive-celebration-carousel';

const myBrandTheme: ShowcaseTheme = {
  name: 'Matcha & Vanilla',
  sectionBg: '#F3F7F2',              // Hex color or Tailwind class 'bg-[#F3F7F2]'
  sectionBorder: '#D8E2D6',
  activeDotColor: '#2D5A27',         // Brand primary green
  inactiveDotColor: 'rgba(45, 90, 39, 0.2)',
  arrowBg: '#FFFFFF',
  arrowColor: '#2D5A27',
  cardRadius: 'rounded-2xl',
  titleFont: "font-serif",
  bodyFont: "font-sans",
  defaultButtonBg: '#2D5A27',
  defaultButtonTextColor: '#FFFFFF',
  defaultButtonHoverBg: 'hover:bg-[#1E3D1A]',
};

export default function MyBrandPage() {
  return <FestiveShowcaseCarousel theme={myBrandTheme} />;
}
```

---

## 🗂 Customizing Cards Data

Replace the default cards with your own celebrations, product launches, or seasonal campaigns:

```tsx
import { FestiveShowcaseCarousel, ShowcaseCard } from './components/festive-celebration-carousel';

const customCards: ShowcaseCard[] = [
  {
    id: 'mothers-day-special',
    titleLine1: 'Mother’s Day',
    titleLine2: 'Florals & Petits Fours',
    description: 'Delicate elderflower sponge infused with organic strawberries and gold foil.',
    buttonText: 'Order Hamper',
    buttonLink: '/shop/mothers-day',
    badge: 'Limited Edition',
    badgeColor: 'bg-rose-500/20',
    badgeTextColor: 'text-rose-200',
    // Background photo or color fallback:
    bgImage: '/images/floral-bg.jpg',
    bgColor: '#4A1525',
    titleColor: '#FFFFFF',
    accentTextColor: '#FFD1DC',
    descColor: 'rgba(255, 255, 255, 0.9)',
    buttonBg: '#FFFFFF',
    buttonTextColor: '#4A1525',
    // Product focal image:
    imageSrc: '/images/strawberry-box.jpg',
    imageAlt: 'Artisanal Mother’s Day Box',
  },
  {
    id: 'corporate-gifting',
    titleLine1: 'Executive Treats',
    titleLine2: 'Bespoke Corporate Boxes',
    description: 'Custom embossed tins filled with single-origin dark chocolate florentines.',
    buttonText: 'Request Catalogue',
    buttonLink: '/corporate',
    badge: 'Bulk Enquiries',
    bgColor: '#0F172A',
    titleColor: '#FFFFFF',
    accentTextColor: '#38BDF8',
    imageSrc: '/images/corporate-hamper.jpg',
    imageAlt: 'Corporate gift box',
  },
];

export default function CorporatePage() {
  return <FestiveShowcaseCarousel cards={customCards} />;
}
```

---

## 🔗 Custom Router Integration (Next.js / React Router)

By default, the component renders standard `<a href="...">` links. If your framework uses client-side routing, pass the `renderLink` prop:

### Next.js (App or Pages Router)
```tsx
import Link from 'next/link';
import { FestiveShowcaseCarousel } from './components/festive-celebration-carousel';

export default function Page() {
  return (
    <FestiveShowcaseCarousel
      renderLink={({ to, className, children }) => (
        <Link href={to} className={className}>
          {children}
        </Link>
      )}
    />
  );
}
```

### React Router (v6 / v7)
```tsx
import { Link } from 'react-router-dom';
import { FestiveShowcaseCarousel } from './components/festive-celebration-carousel';

export default function HomePage() {
  return (
    <FestiveShowcaseCarousel
      renderLink={({ to, className, children }) => (
        <Link to={to} className={className}>
          {children}
        </Link>
      )}
    />
  );
}
```

---

## ⚙️ Component Props Reference

| Prop Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `cards` | `ShowcaseCard[]` | `DEFAULT_FESTIVE_CARDS` | Array of celebration cards to display in the carousel. |
| `theme` | `ShowcaseTheme` | `atelierTheme` | Styling and color configuration for section, cards, dots, and arrows. |
| `autoplayInterval` | `number` | `4000` | Autoplay advance interval in milliseconds. Set to `0` to disable auto-scroll. |
| `disableInfiniteLoop` | `boolean` | `false` | When `true`, disables bi-directional wrapping and stops at the end of the array. |
| `renderLink` | `(props) => ReactNode` | Standard `<a>` | Custom callback to render framework-specific link components (`next/link`, `Link`). |
| `onCardAction` | `(card) => void` | `undefined` | Callback invoked whenever a user clicks a card's CTA button. |
| `sectionTitle` | `string` | `undefined` | Optional top headline displayed above the carousel track. |
| `sectionSubtitle` | `string` | `undefined` | Optional explanatory paragraph below the headline. |
| `className` | `string` | `''` | Extra CSS class names applied to the wrapping `<section>` element. |

---

## 🖼 Handling Assets & Image Paths

The cards in `defaultCards.ts` reference images located in `./assets/` (or your project's `public/` directory).

If you are using Next.js or Vite:
1. You can copy the files in `festive-celebration-carousel/assets/` into your public folder (e.g. `/public/festive/`), or
2. Keep them relative and import them directly if your bundler supports local asset imports, or
3. Replace the `bgImage` and `imageSrc` strings with remote CDN URLs (e.g. Cloudinary, AWS S3, Unsplash).

---

## 🧪 Interactive Demo Playground

To visually preview the 5 preset themes and test animations, mount the bundled demo component:

```tsx
import { FestiveCarouselDemo } from './components/festive-celebration-carousel';

export default function DemoPage() {
  return <FestiveCarouselDemo />;
}
```
