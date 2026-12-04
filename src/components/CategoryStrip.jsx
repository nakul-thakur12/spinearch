import React from 'react';
import { CATEGORIES } from '../data/spinearchData';

export default function CategoryStrip({ selectedCategory, onSelectCategory }) {
  const handlePick = (catId) => {
    onSelectCategory(catId);
    const shopEl = document.getElementById('shop');
    if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-14 lg:py-16 bg-cream border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
              15 Specialized Orthopedic Ranges
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-navy-900 mt-1">
              Shop by Comfort Need
            </h2>
          </div>
          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="self-start sm:self-auto px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-teal-700 hover:border-teal-600 transition-colors"
            >
              View All Categories
            </button>
          )}
        </div>

        {/* Clean 5x3 Responsive Grid on Desktop with Real Product Count Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handlePick(cat.id)}
                className={`group text-left rounded-2xl p-3 bg-white border transition-all duration-200 hover:-translate-y-1 ${
                  active
                    ? 'border-teal-600 ring-2 ring-teal-600/20 shadow-lg'
                    : 'border-slate-200/80 hover:border-teal-500/70 hover:shadow-lg hover:shadow-navy-900/5'
                }`}
              >
                <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-50 mb-3">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-white/95 backdrop-blur text-[10px] font-bold text-navy-900 shadow-sm">
                    {cat.count} items
                  </span>
                </div>
                <p className="font-bold text-sm text-navy-900 group-hover:text-teal-700 transition-colors line-clamp-1">
                  {cat.name}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{cat.tagline}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
