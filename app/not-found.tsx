import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 text-center bg-[#D1C7B8] text-[#444444]">
      <span className="font-['Cormorant_Garamond',serif] text-6xl sm:text-8xl italic font-semibold text-[#C8B9AA] mb-2">
        404
      </span>
      <h1 className="font-['Cormorant_Garamond',serif] text-3xl sm:text-5xl font-bold uppercase tracking-[0.16em] mb-4">
        Page Not Found
      </h1>
      <p className="font-['Cormorant_Garamond',serif] text-base sm:text-lg italic text-[#444444] max-w-md mx-auto mb-8 font-medium">
        The pastry creation or atelier room you are searching for is unavailable or has been relocated.
      </p>
      <Link
        href="/store"
        className="px-6 py-3 rounded-xs bg-[#C1BFB3] hover:bg-[#C8B9AA] text-[#444444] border border-[#C8B9AA] font-['Cormorant_Garamond',serif] uppercase tracking-widest text-xs font-bold transition-all shadow-xs"
      >
        Return to Atelier Store
      </Link>
    </div>
  );
}
