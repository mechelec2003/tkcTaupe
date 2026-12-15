'use client';

import React from 'react';
import { CartProvider } from '../context/CartContext';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';

function InnerShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col font-['Isidora_Sans_Alt',Poppins,sans-serif] bg-[#F8F6F0] text-[#211C17]">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}

export function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <InnerShell>{children}</InnerShell>
    </CartProvider>
  );
}
