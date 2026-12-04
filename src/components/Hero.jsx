import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { PRODUCTS } from '../data/spinearchData';

const HERO_SPOTLIGHTS = [
  {
    id: 3544,
    label: '7-in-1 Wedge',
    sub: 'Full-Body Elevation',
    stat: '30° Ergonomic Incline',
  },
  {
    id: 3556,
    label: 'S-Curve Cervical',
    sub: 'Neck Alignment',
    stat: 'Dual-Height Memory Core',
  },
  {
    id: 3885,
    label: 'Donut Coccyx',
    sub: 'Tailbone Offload',
    stat: '8+ Hr Desk Relief',
  },
];

const MARQUEE_ITEMS = [
  'Orthopedic Slow-Rebound Memory Foam',
  '4.9★ Rated on Google (Indore)',
  'Zero-Sag Spinal Alignment',
  'Breathable Zip-Off Washable Covers',
  'Free Store Pickup at Apollo Tower',
  'Free Shipping Above ₹999',
  'Trusted by 1,000+ Sleepers Across India',
];

export default function Hero({ onQuickView, onAddToCart }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentMeta = HERO_SPOTLIGHTS[activeIdx];
  const activeProduct = PRODUCTS.find((p) => p.id === currentMeta.id) || PRODUCTS[0];
  const discount = Math.round(
    ((activeProduct.regularPrice - activeProduct.price) / activeProduct.regularPrice) * 100
  );

  return (
    <section id="home" className="relative overflow-hidden bg-navy-950 text-white">
      {/* Architectural Grid & Atmospheric Glows */}
      <div className="absolute inset-0 bg-grid-dark pointer-events-none" />
      <div className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-teal-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-orange-500/10 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-teal-300 text-xs sm:text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-teal-400" />
              Clinically Contoured • Engineered in Indore
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] text-white leading-[1.06] tracking-tight">
              Wake Up Without{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-teal-400 to-emerald-300">
                Neck &amp; Spine Pain.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Ordinary pillows collapse overnight and twist your spine. SpineArch’s precision-molded memory foam cushions restore natural cervical &amp; lumbar alignment from night one.
            </p>

            {/* Primary Action Row */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <a
                href="#shop"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold text-base shadow-xl shadow-orange-600/25 transition-all hover:-translate-y-0.5"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#anatomy"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-base backdrop-blur-md transition-all"
              >
                See Spine Alignment Science
              </a>
            </div>

            {/* Key Stats Trio */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/10">
              <div>
                <div className="flex items-center gap-1 text-amber-400 font-extrabold text-xl sm:text-2xl">
                  4.9 <Star className="w-4 h-4 fill-amber-400" />
                </div>
                <p className="text-xs text-slate-400 mt-0.5">Google Store Rating</p>
              </div>
              <div>
                <p className="font-extrabold text-xl sm:text-2xl text-white">15+</p>
                <p className="text-xs text-slate-400 mt-0.5">Orthopedic Shapes</p>
              </div>
              <div>
                <p className="font-extrabold text-xl sm:text-2xl text-teal-400">Up to 75%</p>
                <p className="text-xs text-slate-400 mt-0.5">Direct Factory Value</p>
              </div>
            </div>
          </div>

          {/* Right Interactive Product Stage */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] bg-gradient-to-br from-white/10 to-white/[0.03] p-3 sm:p-4 border border-white/15 backdrop-blur-xl shadow-2xl">
              {/* Interactive Spotlight Switcher Tabs */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                {HERO_SPOTLIGHTS.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`px-3 py-2.5 rounded-xl text-left transition-all ${
                        active
                          ? 'bg-white text-navy-950 shadow-lg'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <p className="text-[11px] sm:text-xs font-extrabold leading-tight">{item.label}</p>
                      <p
                        className={`hidden sm:block text-[11px] truncate ${
                          active ? 'text-teal-700 font-semibold' : 'text-slate-400'
                        }`}
                      >
                        {item.sub}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Product Visual */}
              <div className="relative rounded-2xl overflow-hidden bg-white aspect-[4/3]">
                <img
                  src={activeProduct.image}
                  alt={activeProduct.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />

                {/* Top Floating Spec Badge */}
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-950/90 backdrop-blur text-white text-xs font-semibold shadow-lg">
                  <Award className="w-3.5 h-3.5 text-teal-400" />
                  {currentMeta.stat}
                </div>

                <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-extrabold shadow-lg">
                  -{discount}% OFF
                </div>

                {/* Floating Glass Product Action Card */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-2xl bg-navy-950/90 backdrop-blur-md border border-white/15 p-3.5 sm:p-4 flex items-center justify-between gap-3 text-white shadow-2xl">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-400">
                      {activeProduct.categoryLabel}
                    </p>
                    <p className="text-sm sm:text-base font-bold truncate mt-0.5">
                      {activeProduct.title}
                    </p>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-lg font-extrabold text-white tabular-nums">
                        ₹{activeProduct.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 line-through tabular-nums">
                        ₹{activeProduct.regularPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onQuickView(activeProduct)}
                      className="hidden sm:inline-flex px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
                    >
                      Inspect
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(activeProduct)}
                      className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs sm:text-sm font-bold shadow-lg transition-colors"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Micro Assurance Footer inside Stage */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 text-[11px] text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                  {activeProduct.dimensions}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                  Try in-store at Apollo Tower, Indore
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Continuous Trust Marquee */}
      <div className="relative border-y border-white/10 bg-navy-900/90 py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-6 text-xs sm:text-sm font-semibold text-slate-200 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
