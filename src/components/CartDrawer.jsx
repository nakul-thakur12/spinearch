import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Store, Trash2, Truck, X } from 'lucide-react';
import { STORE_INFO } from '../data/spinearchData';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearCart,
}) {
  const [deliveryMode, setDeliveryMode] = useState('delivery'); // 'delivery' | 'pickup'
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const [orderPlacedId, setOrderPlacedId] = useState(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const mrpTotal = items.reduce((sum, item) => sum + item.regularPrice * item.qty, 0);
  const productSavings = mrpTotal - subtotal;
  const couponDiscount = appliedCoupon ? Math.round(subtotal * 0.1) : 0;
  const discountedSubtotal = subtotal - couponDiscount;

  const shippingFee =
    deliveryMode === 'pickup' || discountedSubtotal >= STORE_INFO.freeShippingThreshold || items.length === 0
      ? 0
      : STORE_INFO.standardShippingFee;

  const grandTotal = discountedSubtotal + shippingFee;
  const amountToFreeShipping = Math.max(0, STORE_INFO.freeShippingThreshold - discountedSubtotal);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === 'SPINE10' || code === 'HEAL10') {
      setAppliedCoupon(code);
      setCouponError('');
    } else {
      setCouponError('Invalid coupon. Try code SPINE10 for an extra 10% off.');
    }
  };

  const handlePlaceDemoOrder = () => {
    const newId = `SA-${Math.floor(1200 + Math.random() * 800)}`;
    setOrderPlacedId(newId);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-teal-600" />
            <h2 className="font-display text-xl text-navy-900">Your Cart</h2>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-navy-900">
              {items.reduce((s, i) => s + i.qty, 0)}
            </span>
          </div>
          <button
            type="button"
            aria-label="Close cart"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {orderPlacedId ? (
            <div className="my-8 p-6 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-display text-2xl text-navy-900">Order Confirmed!</h3>
              <p className="text-sm text-slate-600">
                Your SpineArch demo order <strong className="text-navy-900">#{orderPlacedId}</strong> is ready for processing.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderPlacedId(null);
                  onClose();
                }}
                className="mt-2 px-6 py-2.5 rounded-xl bg-navy-900 text-white text-sm font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="font-bold text-navy-900">Your cart is empty</p>
              <p className="text-sm text-slate-500">
                Explore SpineArch’s orthopedic pillows and cushions to start your pain-free sleep journey.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold"
              >
                Browse Pillows
              </button>
            </div>
          ) : (
            <>
              {/* Honest Free Shipping Progress Bar */}
              <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-100 text-xs text-teal-900">
                {deliveryMode === 'pickup' ? (
                  <p className="font-semibold">Store Pickup selected — ₹0 shipping at Apollo Tower, Indore.</p>
                ) : amountToFreeShipping === 0 ? (
                  <p className="font-semibold">You unlocked FREE Pan-India Shipping!</p>
                ) : (
                  <p>
                    Add <strong>₹{amountToFreeShipping.toLocaleString('en-IN')}</strong> more for <strong>FREE Shipping</strong> (or choose free Indore store pickup).
                  </p>
                )}
              </div>

              {/* Cart Items */}
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 p-3 rounded-2xl border border-slate-200/80 bg-white"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 rounded-xl object-cover bg-slate-50 shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-bold text-navy-900 line-clamp-2 leading-snug">
                          {item.title}
                        </h4>
                        <button
                          type="button"
                          aria-label={`Remove ${item.title}`}
                          onClick={() => onRemove(item.id)}
                          className="text-slate-400 hover:text-rose-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => onUpdateQty(item.id, item.qty - 1)}
                            className="p-1.5 text-slate-600 hover:text-navy-900"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-bold tabular-nums">{item.qty}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => onUpdateQty(item.id, item.qty + 1)}
                            className="p-1.5 text-slate-600 hover:text-navy-900"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-extrabold text-navy-900 tabular-nums">
                            ₹{(item.price * item.qty).toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery vs Indore Store Pickup Toggle */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Fulfillment Method
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('delivery')}
                    className={`p-3 rounded-xl border text-left text-xs transition-all ${
                      deliveryMode === 'delivery'
                        ? 'border-teal-600 bg-teal-50/70 text-navy-900 font-semibold'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <Truck className="w-4 h-4 text-teal-600 mb-1" />
                    Home Delivery
                    <span className="block text-[11px] font-normal text-slate-500">
                      {discountedSubtotal >= STORE_INFO.freeShippingThreshold ? 'Free' : `₹${STORE_INFO.standardShippingFee}`}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryMode('pickup')}
                    className={`p-3 rounded-xl border text-left text-xs transition-all ${
                      deliveryMode === 'pickup'
                        ? 'border-teal-600 bg-teal-50/70 text-navy-900 font-semibold'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    <Store className="w-4 h-4 text-teal-600 mb-1" />
                    Indore Pickup
                    <span className="block text-[11px] font-normal text-slate-500">
                      Free • Apollo Tower
                    </span>
                  </button>
                </div>
              </div>

              {/* Accessible Coupon Code Field */}
              <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                <label htmlFor="coupon-code" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Promo Code (Try SPINE10)
                </label>
                <div className="flex gap-2">
                  <input
                    id="coupon-code"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter coupon code (SPINE10)"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-xs text-rose-600">{couponError}</p>}
                {appliedCoupon && (
                  <p className="text-xs text-emerald-700 font-semibold">
                    Code {appliedCoupon} applied — Extra 10% off!
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && !orderPlacedId && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-navy-900 tabular-nums">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Promo ({appliedCoupon})</span>
                  <span className="font-semibold tabular-nums">-₹{couponDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-semibold text-navy-900">
                  {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-navy-900 pt-2 border-t border-slate-200">
                <span>Total</span>
                <span className="tabular-nums">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
              <p className="text-[11px] text-emerald-700 font-semibold text-right">
                You save ₹{(productSavings + couponDiscount).toLocaleString('en-IN')} on this order!
              </p>
            </div>

            <button
              type="button"
              onClick={handlePlaceDemoOrder}
              className="w-full py-3.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-600/20 transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
