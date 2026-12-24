'use client';

import React, { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function StoreRedirectInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const query = searchParams.toString();
    router.replace(query ? `/order?${query}` : '/order');
  }, [router, searchParams]);

  return (
    <div className="min-h-screen bg-[#C8B9AA] flex items-center justify-center font-['Cormorant_Garamond',serif] text-lg text-[#444444]">
      Taking you to our Atelier Ordering Menu...
    </div>
  );
}

export default function StoreRedirectPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#C8B9AA] flex items-center justify-center font-['Cormorant_Garamond',serif] text-lg text-[#444444]">
          Loading Atelier Ordering...
        </div>
      }
    >
      <StoreRedirectInner />
    </Suspense>
  );
}
