'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { CartProvider } from '../context/CartContext';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';

function InnerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isOrderFlow = pathname?.startsWith('/order');

  return (
    <div className="min-h-screen flex flex-col font-['Isidora_Sans_Alt',Poppins,sans-serif] bg-[#D1C7B8] text-[#444444]">
      {!isOrderFlow && <Header />}
      <main className="flex-1">
        {children}
      </main>
      {!isOrderFlow && <Footer />}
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
