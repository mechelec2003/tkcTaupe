'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Atelier application error:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 text-center bg-[#F8F6F0] text-[#211C17]">
      <span className="font-['Cormorant_Garamond',serif] text-5xl sm:text-7xl italic font-semibold text-[#BBAA9A] mb-2">
        Pâtisserie Atelier
      </span>
      <h1 className="font-['Cormorant_Garamond',serif] text-2xl sm:text-4xl font-bold uppercase tracking-[0.16em] mb-4">
        Something Went Wrong
      </h1>
      <p className="font-['EB_Garamond',serif] text-base sm:text-lg italic text-[#5C5245] max-w-md mx-auto mb-8 font-medium">
        We encountered an unexpected moment in our atelier kitchen. Please refresh or return to the main collection.
      </p>
      <div className="flex items-center gap-4">
        <button
          onClick={() => reset()}
          className="btn-miam-rect hover:scale-105"
        >
          TRY AGAIN
        </button>
        <Link
          href="/"
          className="px-6 py-3 rounded-xs bg-[#BBAA9A] hover:bg-[#B8B6A9] text-[#211C17] font-['Cormorant_Garamond',serif] uppercase tracking-widest text-xs font-bold transition-all shadow-xs"
        >
          RETURN HOME
        </Link>
      </div>
    </div>
  );
}
