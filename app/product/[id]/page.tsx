'use client';

import React, { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function ProductRedirectPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();

  useEffect(() => {
    if (id) {
      router.replace(`/order?product=${encodeURIComponent(id)}`);
    } else {
      router.replace('/order');
    }
  }, [id, router]);

  return (
    <div className="min-h-screen bg-[#C8B9AA] flex items-center justify-center font-['Cormorant_Garamond',serif] text-lg text-[#444444]">
      Redirecting to Atelier Ordering...
    </div>
  );
}
