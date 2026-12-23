'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PRODUCTS } from '../../../data/inventory';
import { useCart } from '../../../context/CartContext';
import { ProductCard } from '../../../components/ProductCard';
export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const { addToCart, wishlist, toggleWishlist } = useCart();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const isWishlisted = wishlist.includes(product.id);

  const [quantity, setQuantity] = useState(1);
  const defaultCakeWeight = product.category === 'Cakes' ? `${product.weight || '650g'} (Standard)` : product.weight || 'Single Portion';
  const [selectedWeight, setSelectedWeight] = useState(defaultCakeWeight);

  // Related products
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, {
      weight: selectedWeight,
    });
  };

  return (
    <div className="bg-[#D1C7B8] text-[#444444] min-h-screen py-6 sm:py-14 px-3.5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Back Link */}
        <div className="mb-4 sm:mb-6">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.16em] font-bold text-[#5C5245] hover:text-[#444444] transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            <span>Back to Collection</span>
          </button>
        </div>

        {/* Product Main Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 bg-[#D1C7B8] p-5 sm:p-12 rounded-2xl border border-[#444444]/15 shadow-xl">
          
          {/* Left: Product Image */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#211C17]/10 border border-[#444444]/10">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isBestseller && (
                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-[#C8B9AA] text-[#444444] text-[11px] font-['Cormorant_Garamond',serif] font-bold tracking-[0.18em] uppercase px-3 py-1 rounded-xs shadow-xs">
                  ATELIER BESTSELLER
                </span>
              )}
            </div>

            {/* Atelier Quality Specs */}
            <div className="w-full mt-4 sm:mt-6 pt-4 sm:pt-5 border-t border-[#444444]/10 space-y-1.5 sm:space-y-2 text-sm sm:text-base font-['EB_Garamond',serif] italic text-[#5C5245] font-normal">
              <p>• 100% Pure Vegetarian & Eggless artisan patisserie</p>
              <p>• Handcrafted in small daily batches at our DLF Phase 4, Gurugram atelier</p>
              <p>• Delivered cold in temperature-controlled insulated packaging</p>
            </div>
          </div>

          {/* Right: Details & Purchase Options */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5 sm:space-y-6">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs text-[#5C5245] mb-2">
                <span className="font-['Cormorant_Garamond',serif] tracking-[0.2em] uppercase font-bold text-[#5C5245]">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 fill-[#C8B9AA] text-[#C8B9AA]" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <span className="font-bold text-[#444444]">{product.rating}</span>
                  <span className="text-[#5C5245]">({product.reviewCount})</span>
                </div>
              </div>

              {/* Title with Indian Veg Mark */}
              <div className="flex items-start gap-2.5 mb-3">
                <span className="veg-mark mt-1.5" title="100% Pure Vegetarian"></span>
                <h1 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.14em] text-[#444444] leading-tight">
                  {product.name}
                </h1>
              </div>

              {/* Price */}
              <div className="font-['Plus_Jakarta_Sans',sans-serif] text-2xl sm:text-3xl font-bold text-[#444444] mb-4 sm:mb-5 flex flex-wrap items-baseline gap-2">
                <span>₹{product.price}</span>
                <span className="font-['EB_Garamond',serif] text-sm sm:text-base font-normal text-[#5C5245] italic">
                  (Inclusive of all taxes · Express chilled packaging included)
                </span>
              </div>

              {/* Description */}
              <p className="font-['EB_Garamond',serif] text-base sm:text-lg text-[#5C5245] leading-relaxed font-normal mb-5 sm:mb-6 border-y border-[#444444]/10 py-3.5 sm:py-4">
                {product.description}
              </p>

              {/* Weight Options */}
              {product.category === 'Cakes' && (
                <div className="mb-5 sm:mb-6">
                  <label className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#444444] mb-2">
                    Select Size / Weight:
                  </label>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    {[`${product.weight || '650g'} (Standard)`, '1.0kg (Serves 8-10)', '1.5kg (Serves 12-16)'].map((w) => (
                      <button
                        key={w}
                        onClick={() => setSelectedWeight(w)}
                        className={`px-3.5 py-2.5 min-h-[44px] text-xs rounded-xs font-['Cormorant_Garamond',serif] uppercase tracking-wider font-semibold transition-all cursor-pointer inline-flex items-center ${
                          selectedWeight === w
                            ? 'bg-[#C8B9AA] text-[#444444] font-bold shadow-xs border border-[#444444]/20'
                            : 'bg-[#D1C7B8] text-[#444444] border border-[#444444]/15 hover:border-[#C8B9AA]'
                        }`}
                        aria-pressed={selectedWeight === w}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Ingredients List */}
              {product.ingredients && product.ingredients.length > 0 && (
                <div className="mb-5 sm:mb-6">
                  <label className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-[0.2em] font-bold text-[#444444] mb-2">
                    Key Ingredients & Origins:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="bg-[#C8B9AA]/20 text-[#444444] border border-[#444444]/15 px-3 py-1 rounded-xs text-xs font-['Cormorant_Garamond',serif] tracking-wider uppercase font-semibold"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions: Quantity & Add To Bag */}
            <div className="pt-4 sm:pt-6 border-t border-[#444444]/10 space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                
                <div className="flex items-center justify-between sm:justify-start gap-3">
                  {/* Quantity Stepper (with 44px hit targets) */}
                  <div className="flex items-center border border-[#444444]/20 rounded-xs bg-[#D1C7B8] px-1 py-0.5 shrink-0 min-h-[44px]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center text-[#5C5245] hover:text-[#444444] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <svg className="w-3.5 h-3.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" x2="19" y1="12" y2="12" />
                      </svg>
                    </button>
                    <span className="px-3 text-sm font-bold text-[#444444]" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center text-[#5C5245] hover:text-[#444444] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <svg className="w-3.5 h-3.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" x2="12" y1="5" y2="19" />
                        <line x1="5" x2="19" y1="12" y2="12" />
                      </svg>
                    </button>
                  </div>

                  {/* Mobile Wishlist (Artisanal Roast Blur Circular Pill) */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="sm:hidden w-11 h-11 rounded-full bg-[#211C17]/60 hover:bg-[#211C17]/90 text-white backdrop-blur-md border border-white/20 transition-all duration-200 shadow-xs cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#C1BFB3] shrink-0 group/wishlist"
                    aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                    aria-pressed={isWishlisted}
                  >
                    <svg
                      className={`w-4 h-4 transition-colors ${
                        isWishlisted ? 'fill-[#C1BFB3] stroke-[#C1BFB3]' : 'fill-none stroke-white group-hover/wishlist:stroke-[#C1BFB3]'
                      }`}
                      viewBox="0 0 24 24"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>

                {/* Add To Bag CTA (.btn-miam-rose) */}
                <button
                  onClick={handleAddToCart}
                  className="btn-miam-rose w-full sm:flex-1 py-3.5 px-4 sm:px-6 rounded-xs font-['Cormorant_Garamond',serif] tracking-[0.16em] sm:tracking-[0.2em] uppercase font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
                >
                  <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                    <path d="M3 6h18" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  <span>ADD TO ATELIER BAG (₹{product.price * quantity})</span>
                </button>

                {/* Desktop Wishlist (Artisanal Roast Blur Circular Pill) */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="hidden sm:inline-flex w-11 h-11 rounded-full bg-[#211C17]/60 hover:bg-[#211C17]/90 text-white backdrop-blur-md border border-white/20 transition-all duration-200 shadow-xs cursor-pointer items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#C1BFB3] shrink-0 group/wishlist"
                  aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                  aria-pressed={isWishlisted}
                >
                  <svg
                    className={`w-4 h-4 transition-colors ${
                      isWishlisted ? 'fill-[#C1BFB3] stroke-[#C1BFB3]' : 'fill-none stroke-white group-hover/wishlist:stroke-[#C1BFB3]'
                    }`}
                    viewBox="0 0 24 24"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Related Delights */}
        {related.length > 0 && (
          <div className="mt-16 sm:mt-24">
            <h2 className="font-['Cormorant_Garamond',serif] text-xl sm:text-2xl font-bold tracking-[0.2em] uppercase text-[#444444] mb-6">
              YOU MAY ALSO DESIRE
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
