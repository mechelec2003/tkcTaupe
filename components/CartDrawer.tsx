'use client';

import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  // Unified Tony Taupe (#C8B9AA) & Mindful Gray (#C1BFB3) Drawer Theme
  const drawerBorder = 'border-[#444444]/15';
  const headerBg = 'bg-[#C8B9AA]';
  const closeHoverBg = 'hover:bg-[#C1BFB3]/45';
  const ctaBtn = 'bg-[#C1BFB3] hover:bg-[#C8B9AA] focus:ring-[#444444]';
  const inputFocus = 'focus:border-[#444444]';
  const emptyIconCircle = 'bg-[#C1BFB3]/35 text-[#444444]';
  const dispatchBox = 'bg-[#C8B9AA]/25 border-[#444444]/15';
  const qtyBtnHover = 'hover:bg-[#C1BFB3]/30';
  const orderConfirmAccent = 'text-[#6E5F51]';
  const orderConfirmBox = 'bg-[#C8B9AA]/20';
  const orderConfirmSvg = 'stroke-[#6E5F51]';

  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryFee,
    grandTotal,
    clearCart,
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'confirmed'>('cart');
  const [pipedMessage, setPipedMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('Today · 2-Hour Express Dispatch');
  
  // Checkout customer form state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI / QR Instant Dispatch');
  const [orderRef, setOrderRef] = useState('');

  if (!isCartOpen) return null;

  const handleProceedToDetails = () => {
    setCheckoutStep('details');
  };

  const handleFinalizeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedRef = `TKC-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(generatedRef);
    setCheckoutStep('confirmed');
    clearCart();
  };

  const handleResetAndClose = () => {
    setCheckoutStep('cart');
    setIsCartOpen(false);
  };

  const totalCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className={`w-screen max-w-full sm:max-w-md bg-[#D1C7B8] text-[#444444] shadow-2xl flex flex-col border-l ${drawerBorder} animate-in slide-in-from-right duration-300`}>
          
          {/* Header */}
          <div className={`p-4 sm:p-5 ${headerBg} text-[#444444] flex items-center justify-between border-b border-[#444444]/20`}>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 stroke-[#444444] fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <h3 className="font-['Cormorant_Garamond',serif] text-base sm:text-lg font-bold tracking-[0.16em] uppercase">
                {checkoutStep === 'confirmed' ? 'ORDER CONFIRMED' : `YOUR ATELIER BAG (${totalCount})`}
              </h3>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className={`w-9 h-9 flex items-center justify-center ${closeHoverBg} rounded-xs transition-colors cursor-pointer text-[#444444] focus:outline-none focus:ring-1 focus:ring-[#444444]`}
              aria-label="Close cart drawer"
            >
              <svg className="w-5 h-5 stroke-[#444444] fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            
            {/* Step: Confirmed */}
            {checkoutStep === 'confirmed' ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 bg-[#005243]/15 text-[#005243] rounded-full mx-auto flex items-center justify-center">
                  <svg className="w-8 h-8 stroke-[#005243] fill-none" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <div>
                  <span className={`text-xs uppercase font-['Cormorant_Garamond',serif] tracking-widest font-bold ${orderConfirmAccent}`}>
                    Order Placed Successfully
                  </span>
                  <h4 className="font-['Cormorant_Garamond',serif] text-2xl font-bold text-[#444444] mt-1">
                    Reference #{orderRef}
                  </h4>
                </div>

                <div className={`${orderConfirmBox} border border-[#444444]/10 p-4 rounded-xs text-left text-xs space-y-2 max-w-sm mx-auto font-['EB_Garamond',serif]`}>
                  <p className="flex items-center gap-2">
                    <svg className={`w-4 h-4 ${orderConfirmSvg} fill-none shrink-0`} viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    </svg>
                    <span><strong>Recipient:</strong> {customerName || 'Valued Guest'}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <svg className={`w-4 h-4 ${orderConfirmSvg} fill-none shrink-0`} viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    <span><strong>Tracking Phone:</strong> {customerPhone || 'On File'}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <svg className={`w-4 h-4 ${orderConfirmSvg} fill-none shrink-0`} viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                    <span className="line-clamp-2"><strong>Dispatch Address:</strong> {deliveryAddress || 'Delhi NCR Express Route'}</span>
                  </p>
                  <p className="border-t border-[#444444]/10 pt-2 text-[#005243] font-semibold flex items-center gap-1.5">
                    <svg className="w-4 h-4 stroke-[#005243] fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    <span>Chilled insulated delivery vehicle dispatched in 120 mins.</span>
                  </p>
                </div>

                <div className="pt-4">
                  <button
                    onClick={handleResetAndClose}
                    className="btn-miam-rect w-full py-3 text-xs"
                  >
                    CONTINUE EXPLORING ATELIER
                  </button>
                </div>
              </div>
            ) : checkoutStep === 'details' ? (
              /* Step: Delivery Address & Details */
              <form onSubmit={handleFinalizeOrder} className="space-y-4 font-['EB_Garamond',serif]">
                <div className={`${orderConfirmBox} p-3 rounded-xs border border-[#444444]/10 text-xs`}>
                  <span className="font-bold font-['Cormorant_Garamond',serif] uppercase tracking-wider block text-[#444444] mb-1">
                    Delivery Concierge Dispatch
                  </span>
                  <p className="text-[#5C5245]">
                    Please provide Delhi NCR delivery details for driver dispatch & WhatsApp order tracking.
                  </p>
                </div>

                <div>
                  <label htmlFor="customer-name" className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-wider font-bold text-[#444444] mb-1">
                    Recipient Full Name *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ananya Verma"
                    className={`w-full bg-[#D1C7B8] border border-[#444444]/20 rounded-xs px-3 py-2 text-xs outline-none ${inputFocus}`}
                  />
                </div>

                <div>
                  <label htmlFor="customer-phone" className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-wider font-bold text-[#444444] mb-1">
                    WhatsApp Phone Number (for Live Transit Link) *
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={`w-full bg-[#D1C7B8] border border-[#444444]/20 rounded-xs px-3 py-2 text-xs outline-none ${inputFocus}`}
                  />
                </div>

                <div>
                  <label htmlFor="customer-address" className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-wider font-bold text-[#444444] mb-1">
                    Delhi NCR Street Address / Landmark *
                  </label>
                  <textarea
                    id="customer-address"
                    rows={2}
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Flat / House No., Society / Street, Landmark, Gurugram / Delhi NCR..."
                    className={`w-full bg-[#D1C7B8] border border-[#444444]/20 rounded-xs px-3 py-2 text-xs outline-none ${inputFocus} resize-none`}
                  />
                </div>

                <div>
                  <label htmlFor="payment-preference" className="block text-xs font-['Cormorant_Garamond',serif] uppercase tracking-wider font-bold text-[#444444] mb-1">
                    Payment Method
                  </label>
                  <select
                    id="payment-preference"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className={`w-full bg-[#D1C7B8] border border-[#444444]/20 rounded-xs px-3 py-2 text-xs outline-none ${inputFocus}`}
                  >
                    <option>UPI / QR Code on Chilled Handover</option>
                    <option>Credit / Debit Card (Online Dispatch Link)</option>
                    <option>Net Banking / Corporate Invoicing</option>
                  </select>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="px-4 py-3 border border-[#444444]/20 text-[#444444] text-xs font-['Cormorant_Garamond',serif] font-bold uppercase rounded-xs hover:bg-[#D1C7B8]"
                  >
                    ← BACK
                  </button>
                  <button
                    type="submit"
                    className={`flex-1 ${ctaBtn} text-[#444444] py-3 rounded-xs font-['Cormorant_Garamond',serif] tracking-[0.16em] font-bold text-xs uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border border-[#444444]/20 focus:outline-none focus:ring-2`}
                  >
                    <span>PLACE ATELIER DISPATCH (₹{grandTotal})</span>
                    <svg className="w-4 h-4 stroke-current fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                    </svg>
                  </button>
                </div>
              </form>
            ) : cartItems.length === 0 ? (
              /* Step: Empty Cart */
              <div className="py-20 text-center space-y-4">
                <div className={`w-14 h-14 ${emptyIconCircle} rounded-full mx-auto flex items-center justify-center`}>
                  <svg className="w-7 h-7 stroke-[#444444] fill-none" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                    <path d="M3 6h18" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </div>
                <h4 className="font-['Cormorant_Garamond',serif] text-xl font-bold text-[#444444]">
                  Your Bag is Currently Empty
                </h4>
                <p className="text-xs text-[#5C5245] max-w-xs mx-auto">
                  Explore our handcrafted pastries, French entremets, festive hampers, and artisanal celebration cakes.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="btn-miam-rect text-xs mt-3 cursor-pointer min-h-[44px]"
                >
                  START EXPLORING
                </button>
              </div>
            ) : (
              /* Step: Cart Items & Customization */
              <>
                {/* 2-Hour Delivery Ribbon */}
                <div className={`${dispatchBox} p-3 rounded-xs text-xs text-[#444444] flex items-center gap-2`}>
                  <span className="text-[#444444] text-sm shrink-0">✦</span>
                  <span>
                    <strong>Express Dispatch:</strong> Guaranteed chilled transit across Delhi NCR in 120 minutes.
                  </span>
                </div>

                {/* Items List */}
                <div className="divide-y divide-[#444444]/10">
                  {cartItems.map((item) => (
                    <div key={item.id} className="py-3.5 flex gap-3 items-center">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-xs object-cover border border-[#444444]/10 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="veg-mark" title="100% Pure Vegetarian"></span>
                          <h4 className="font-['Cormorant_Garamond',serif] font-bold text-sm text-[#444444] truncate">
                            {item.product.name}
                          </h4>
                        </div>
                        <div className="text-xs text-[#5C5245] font-['Plus_Jakarta_Sans',sans-serif]">
                          {item.selectedWeight || item.product.weight || 'Single Portion'} · ₹{item.price} each
                        </div>

                        {/* Quantity Controls with Accessible Touch Hitboxes */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border border-[#444444]/20 rounded-xs bg-[#D1C7B8]">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className={`w-8 h-8 flex items-center justify-center text-[#5C5245] hover:text-[#444444] ${qtyBtnHover} cursor-pointer focus:outline-none`}
                              aria-label={`Decrease quantity of ${item.product.name}`}
                            >
                              <svg className="w-3.5 h-3.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" x2="19" y1="12" y2="12" />
                              </svg>
                            </button>
                            <span className="px-2.5 text-xs font-['Plus_Jakarta_Sans',sans-serif] font-bold text-[#444444]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className={`w-8 h-8 flex items-center justify-center text-[#5C5245] hover:text-[#444444] ${qtyBtnHover} cursor-pointer focus:outline-none`}
                              aria-label={`Increase quantity of ${item.product.name}`}
                            >
                              <svg className="w-3.5 h-3.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" x2="12" y1="5" y2="19" />
                                <line x1="5" x2="19" y1="12" y2="12" />
                              </svg>
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="w-8 h-8 flex items-center justify-center text-[#5C5245] hover:text-red-700 transition-colors cursor-pointer"
                            aria-label={`Remove ${item.product.name} from bag`}
                          >
                            <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                            </svg>
                          </button>
                        </div>
                      </div>

                      <div className="text-right font-['Plus_Jakarta_Sans',sans-serif] font-bold text-sm text-[#444444]">
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cake Message / Instructions */}
                <div className="pt-2">
                  <label htmlFor="cake-inscription" className="block text-xs font-['Cormorant_Garamond',serif] tracking-wider uppercase font-bold text-[#444444] mb-1">
                    Complimentary Cake Inscription / Message:
                  </label>
                  <input
                    id="cake-inscription"
                    type="text"
                    value={pipedMessage}
                    onChange={(e) => setPipedMessage(e.target.value)}
                    placeholder="e.g. Happy Anniversary Priya & Arjun"
                    className={`w-full bg-[#D1C7B8] border border-[#444444]/20 rounded-xs px-3 py-2 text-xs outline-none ${inputFocus}`}
                  />
                </div>

                {/* Delivery Time Selector */}
                <div>
                  <label htmlFor="delivery-slot" className="block text-xs font-['Cormorant_Garamond',serif] tracking-wider uppercase font-bold text-[#444444] mb-1">
                    Preferred Delivery Slot:
                  </label>
                  <select
                    id="delivery-slot"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className={`w-full bg-[#D1C7B8] border border-[#444444]/20 rounded-xs px-3 py-2 text-xs outline-none ${inputFocus}`}
                  >
                    <option>Today · 2-Hour Express Dispatch</option>
                    <option>Today · Evening (6:00 PM - 9:00 PM)</option>
                    <option>Tomorrow · Morning Slot (10:00 AM - 1:00 PM)</option>
                    <option>Tomorrow · Afternoon Slot (2:00 PM - 5:00 PM)</option>
                    <option>Scheduled Custom Event Date</option>
                  </select>
                </div>
              </>
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && checkoutStep === 'cart' && (
            <div className="p-5 bg-[#D1C7B8] border-t border-[#444444]/15 space-y-3 shadow-lg">
              <div className="space-y-1.5 text-xs text-[#5C5245]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-['Plus_Jakarta_Sans',sans-serif] font-bold text-[#444444]">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Express Chilled Delivery</span>
                  <span className="text-[#005243] font-bold">
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Handmade Sparkler Candle & Knife</span>
                  <span className="text-[#005243] font-semibold">Complimentary</span>
                </div>
                <div className="border-t border-[#444444]/10 pt-2 flex justify-between text-base font-bold text-[#444444]">
                  <span className="font-['Cormorant_Garamond',serif] text-lg uppercase tracking-wider">
                    Total
                  </span>
                  <span className="font-['Plus_Jakarta_Sans',sans-serif] text-xl font-bold">₹{grandTotal}</span>
                </div>
              </div>

              <button
                onClick={handleProceedToDetails}
                className={`w-full ${ctaBtn} text-[#444444] py-3.5 rounded-xs font-['Cormorant_Garamond',serif] tracking-[0.18em] font-bold text-sm uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer border border-[#444444]/20 focus:outline-none focus:ring-2`}
              >
                <span>PROCEED TO CONCIERGE DISPATCH</span>
                <svg className="w-4 h-4 stroke-current fill-none shrink-0" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
