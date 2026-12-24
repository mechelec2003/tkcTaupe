'use client';

import React from 'react';
import Link from 'next/link';
import type { Product } from '../data/inventory';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const isWishlisted = wishlist.includes(product.id);

  const starColor = 'fill-[#C8B9AA] text-[#C8B9AA]';
  const titleHoverColor = 'group-hover/title:text-[#C1BFB3]';
  const wishlistFocus = 'focus:ring-[#C1BFB3]';
  const wishlistSvgColor = isWishlisted
    ? 'fill-[#C1BFB3] stroke-[#C1BFB3]'
    : 'fill-none stroke-white group-hover/wishlist:stroke-[#C1BFB3]';
  const btnColor = 'bg-[#C1BFB3] hover:bg-[#C8B9AA] focus:ring-[#C1BFB3]';

  return (
    <div className="group flex flex-col bg-[#D1C7B8] border border-[#444444]/15 hover:border-[#444444]/35 transition-all duration-300 hover:shadow-xl rounded-xl overflow-hidden relative">
      
      {/* Product Image Frame (Zero white background leak, dark neutral underlay) */}
      <div className="relative aspect-square w-full bg-[#211C17]/10 overflow-hidden">
        <Link href={`/order?product=${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
        </Link>

        {/* Top Badges (Restored Original Bestseller Badge & Compact Pure Veg Logo Only) */}
        <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 flex flex-col gap-1 sm:gap-1.5 items-start z-10 pointer-events-none">
          {product.isBestseller && (
            <span className="bg-[#C8B9AA] text-[#444444] text-[9.5px] sm:text-[11px] font-['Cormorant_Garamond',serif] font-bold tracking-[0.12em] sm:tracking-[0.16em] uppercase px-1.5 sm:px-2.5 py-0.5 rounded-xs shadow-xs">
              BESTSELLER
            </span>
          )}
          {product.isVegetarian && (
            <span
              className="inline-flex items-center justify-center w-3 h-3 sm:w-3.5 sm:h-3.5 border border-[#005243] bg-white rounded-[2px] shadow-xs shrink-0"
              title="100% Pure Vegetarian"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#005243]" />
            </span>
          )}
        </div>

        {/* Wishlist Button - Artisanal Roast Blur Pill, Zero White Border */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#211C17]/60 hover:bg-[#211C17]/90 text-white backdrop-blur-md border border-white/20 transition-all duration-200 z-10 shadow-xs cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 ${wishlistFocus} group/wishlist`}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        >
          <svg
            className={`w-3.5 h-3.5 transition-colors ${wishlistSvgColor}`}
            viewBox="0 0 24 24"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Card Details (Harmonious Artisan Ecru Background #D1C7B8) */}
      <div className="p-3.5 sm:p-4.5 flex-1 flex flex-col justify-between bg-[#D1C7B8]">
        <div>
          <div className="flex items-center justify-between text-xs text-[#444444] mb-1.5">
            <span className="font-['Cormorant_Garamond',serif] text-[11px] sm:text-xs tracking-[0.16em] uppercase font-bold text-[#5C5245]">
              {product.category}
            </span>
            <span className="flex items-center gap-1 shrink-0 font-['Plus_Jakarta_Sans',sans-serif] text-xs font-semibold text-[#444444]">
              <svg className={`w-3.5 h-3.5 ${starColor}`} viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span>{product.rating}</span>
              <span className="text-[11px] text-[#5C5245] font-normal">({product.reviewCount})</span>
            </span>
          </div>

          <Link href={`/order?product=${product.id}`} className="block group/title">
            <h3 className={`font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold text-[#444444] ${titleHoverColor} leading-snug line-clamp-2 min-h-[2.4rem] sm:min-h-[2.8rem] transition-colors mb-2`}>
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price & Action Row */}
        <div className="pt-2.5 sm:pt-3 border-t border-[#444444]/10 flex items-center justify-between gap-2">
          <div>
            <div className="font-['Plus_Jakarta_Sans',sans-serif] text-base sm:text-lg font-bold text-[#444444] leading-none">
              ₹{product.price}
            </div>
            {product.weight && (
              <div className="font-['Plus_Jakarta_Sans',sans-serif] text-[11px] sm:text-xs text-[#5C5245] font-medium pt-1">
                {product.weight}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => addToCart(product)}
              className={`px-3.5 sm:px-4 py-2 rounded-xs ${btnColor} text-[#444444] border border-[#444444]/15 transition-all shadow-xs cursor-pointer min-h-[40px] flex items-center gap-1.5 text-xs font-['Cormorant_Garamond',serif] font-bold tracking-[0.16em] uppercase focus:outline-none focus:ring-2 active:scale-95`}
              aria-label={`Add ${product.name} to bag`}
            >
              <svg className="w-3.5 h-3.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>ADD</span>
            </button>

            <Link
              href={`/order?product=${product.id}`}
              className="hidden sm:inline-flex px-2 py-2 min-h-[40px] items-center text-xs font-['Cormorant_Garamond',serif] tracking-[0.14em] uppercase font-bold text-[#5C5245] hover:text-[#444444] transition-colors"
              aria-label={`View details for ${product.name}`}
            >
              DETAILS →
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};
