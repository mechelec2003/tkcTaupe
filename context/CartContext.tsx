'use client';

import React, { createContext, useContext, useState } from 'react';
import { PRODUCTS, type Product } from '../data/inventory';
import confetti from 'canvas-confetti';

export interface CartItem {
  id: string; // unique cart line id (e.g. product-id + weight)
  product: Product;
  quantity: number;
  selectedWeight?: string;
  customMessage?: string;
  deliveryDate?: string;
  price: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (
    product: Product,
    quantity?: number,
    options?: {
      weight?: string;
      customMessage?: string;
      deliveryDate?: string;
      customPrice?: number;
    }
  ) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalCount: number;
  subtotal: number;
  deliveryFee: number;
  grandTotal: number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const DEFAULT_CART_PRODUCT =
  PRODUCTS.find((p) => p.id === 'pastry-hazelnut') || PRODUCTS[0];

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: `${DEFAULT_CART_PRODUCT.id}-default`,
      product: DEFAULT_CART_PRODUCT,
      quantity: 1,
      selectedWeight: DEFAULT_CART_PRODUCT.weight,
      price: DEFAULT_CART_PRODUCT.price,
    },
  ]);

  const [wishlist, setWishlist] = useState<string[]>(['pastry-tiramisu', 'cake-hazelnut-dark']);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (
    product: Product,
    quantity = 1,
    options?: {
      weight?: string;
      customMessage?: string;
      deliveryDate?: string;
      customPrice?: number;
    }
  ) => {
    const itemPrice = options?.customPrice ?? product.price;
    const lineId = options?.weight ? `${product.id}-${options.weight}` : product.id;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === lineId);
      if (existing) {
        return prev.map((item) =>
          item.id === lineId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: lineId,
          product,
          quantity,
          selectedWeight: options?.weight || product.weight,
          customMessage: options?.customMessage,
          deliveryDate: options?.deliveryDate,
          price: itemPrice,
        },
      ];
    });

    // Directly open Atelier Cart Drawer for clean, high-end feedback
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const next = item.quantity + delta;
            return next > 0 ? { ...item, quantity: next } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 50;
  const grandTotal = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalCount,
        subtotal,
        deliveryFee,
        grandTotal,
        wishlist,
        toggleWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
