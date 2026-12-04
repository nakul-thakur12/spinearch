import React, { useState } from 'react';
import { PILLOW_FINDER_GOALS, PRODUCTS } from '../data/spinearchData';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

export default function PillowFinder({ onQuickView, onAddToCart }) {
  const [selectedGoalId, setSelectedGoalId] = useState(PILLOW_FINDER_GOALS[0].id);

  const activeGoal = PILLOW_FINDER_GOALS.find((g) => g.id === selectedGoalId) || PILLOW_FINDER_GOALS[0];
  const recommendedProducts = activeGoal.recommendedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <section id="finder" className="py-16 lg:py-20 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-teal-400 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Interactive Sleep Match
            </span>
            <h2 className="font-display text-3xl sm:text-4xl mt-2">
              Where Do You Feel Strain or Discomfort?
            </h2>
            <p className="text-slate-300 mt-2 text-sm sm:text-base">
              Select your primary goal below and instantly match with the orthopedic SpineArch cushion engineered for that exact posture.
            </p>
          </div>
        </div>

        {/* Interactive Pain / Goal Selector Pills */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
          {PILLOW_FINDER_GOALS.map((goal) => {
            const active = goal.id === selectedGoalId;
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => setSelectedGoalId(goal.id)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  active
                    ? 'bg-teal-600/20 border-teal-400 ring-1 ring-teal-400'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-bold text-sm sm:text-base text-white">{goal.title}</p>
                  {active && (
                    <span className="w-5 h-5 rounded-full bg-teal-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{goal.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Recommended Matches */}
        <div className="grid md:grid-cols-3 gap-6">
          {recommendedProducts.map((product) => {
            const discount = Math.round(
              ((product.regularPrice - product.price) / product.regularPrice) * 100
            );
            return (
              <div
                key={product.id}
                className="rounded-2xl bg-white text-navy-900 overflow-hidden shadow-xl flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy-900 text-white text-xs font-bold">
                    -{discount}% OFF
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-teal-600 text-white text-[11px] font-semibold">
                    Best Match
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-teal-700">{product.categoryLabel}</p>
                    <h3 className="font-bold text-base text-navy-900 mt-1 leading-snug">
                      {product.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{product.dimensions}</p>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-xl font-extrabold text-navy-900">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-slate-400 line-through">
                        ₹{product.regularPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition-colors"
                      >
                        Add to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-navy-900 text-navy-900 text-sm font-semibold inline-flex items-center gap-1"
                      >
                        View <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
