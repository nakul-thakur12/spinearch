import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Minus, Plus, ShieldCheck, Truck, X } from 'lucide-react';
import { STORE_INFO } from '../data/spinearchData';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setActiveImage(0);
    setQty(1);
  }, [product]);

  if (!product) return null;

  const images = product.gallery?.length ? product.gallery : [product.image];
  const discount = Math.round(
    ((product.regularPrice - product.price) / product.regularPrice) * 100
  );
  const whatsappOrderHref = `https://api.whatsapp.com/send/?phone=918359999039&text=${encodeURIComponent(
    `Hi SpineArch! I want to order: ${product.title} (SKU: ${product.sku}) - Qty: ${qty}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/65 backdrop-blur-sm">
      <div className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-100">
        <button
          type="button"
          aria-label="Close product details"
          onClick={onClose}
          className="sticky top-4 float-right mr-4 mt-4 z-10 p-2 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:text-navy-900 shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid md:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8">
          {/* Image Gallery */}
          <div className="md:col-span-6 space-y-3">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
              <img
                src={images[activeImage]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-bold shadow">
                -{discount}% OFF
              </span>
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      activeImage === idx
                        ? 'border-teal-600 ring-2 ring-teal-600/20'
                        : 'border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.title} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Add to Cart */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-700">
                  {product.categoryLabel}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                  In Stock
                </span>
                <span className="text-slate-400">SKU: {product.sku}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-navy-900 mt-3 leading-tight">
                {product.title}
              </h3>

              <div className="flex items-baseline gap-3 mt-4">
                <span className="text-3xl font-extrabold text-navy-900 tabular-nums">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="text-base text-slate-400 line-through tabular-nums">
                  ₹{product.regularPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  Save ₹{(product.regularPrice - product.price).toLocaleString('en-IN')}
                </span>
              </div>

              <p className="text-sm text-slate-600 mt-4 leading-relaxed">{product.description}</p>

              {/* Verified Specifications Grid */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 block">Dimensions</span>
                  <span className="font-bold text-navy-900">{product.dimensions}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Pack &amp; Weight</span>
                  <span className="font-bold text-navy-900">{product.pack} • {product.weight}</span>
                </div>
              </div>

              {/* Orthopedic Highlights */}
              {product.highlights?.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {product.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-3 text-slate-600 hover:text-navy-900"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 text-sm font-bold text-navy-900 tabular-nums">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => q + 1)}
                    className="p-3 text-slate-600 hover:text-navy-900"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, qty);
                    onClose();
                  }}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-600/20 transition-colors"
                >
                  Add to Cart — ₹{(product.price * qty).toLocaleString('en-IN')}
                </button>
              </div>

              <a
                href={whatsappOrderHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Quick Order via WhatsApp
              </a>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-1">
                <span className="inline-flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-teal-600" />
                  {product.price * qty >= STORE_INFO.freeShippingThreshold
                    ? 'Qualifies for Free Shipping'
                    : 'Free Shipping on orders ₹999+'}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                  Indore Store Pickup Available
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
