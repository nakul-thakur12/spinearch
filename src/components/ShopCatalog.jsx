import React, { useMemo, useState } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/spinearchData';
import { Eye, Plus, Search, SlidersHorizontal, X } from 'lucide-react';

export default function ShopCatalog({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onQuickView,
  onAddToCart,
}) {
  const [sortBy, setSortBy] = useState('featured');
  const [packFilter, setPackFilter] = useState('all');

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (packFilter !== 'all') {
      list = list.filter((p) => p.pack === packFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.dimensions.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'discount') {
      list.sort(
        (a, b) =>
          (b.regularPrice - b.price) / b.regularPrice -
          (a.regularPrice - a.price) / a.regularPrice
      );
    }
    if (sortBy === 'featured') {
      list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    return list;
  }, [selectedCategory, packFilter, searchQuery, sortBy]);

  const activeCategoryName =
    selectedCategory === 'all'
      ? 'Orthopedic Pillows & Cushions'
      : CATEGORIES.find((c) => c.id === selectedCategory)?.name || 'Selected Category';

  return (
    <section id="shop" className="py-16 lg:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Direct From SpineArch Catalog
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-navy-900 mt-1">
              {activeCategoryName}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Showing {filteredProducts.length} ergonomically tested {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="catalog-search"
                name="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search wedge, cervical, coccyx..."
                aria-label="Filter products"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div className="inline-flex items-center gap-2 border border-slate-200 rounded-xl px-3.5 py-2.5 bg-white">
              <SlidersHorizontal className="w-4 h-4 text-slate-500" />
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-sm font-semibold text-navy-900 focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Highest Discount</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category + Pack Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-slate-200/80">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-900'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {CATEGORIES.slice(0, 8).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-teal-600'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
            {['all', 'Pack of 1', 'Pack of 2', 'Pack of 4'].map((pack) => (
              <button
                key={pack}
                type="button"
                onClick={() => setPackFilter(pack)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  packFilter === pack
                    ? 'bg-navy-900 text-white'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {pack === 'all' ? 'All Packs' : pack}
              </button>
            ))}
          </div>
        </div>

        {/* Uniform Luxury Product Cards with Secondary Image Hover Swap */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
            <p className="text-lg font-bold text-navy-900">No matching pillows found</p>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your filters or searching for wedge, contour, coccyx, or bolster.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                setPackFilter('all');
                onSearchChange('');
              }}
              className="mt-4 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-navy-900 text-white text-sm font-semibold"
            >
              <X className="w-4 h-4" /> Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const discount = Math.round(
                ((product.regularPrice - product.price) / product.regularPrice) * 100
              );
              const secondaryImage =
                product.gallery && product.gallery.length > 1 ? product.gallery[1] : null;

              return (
                <article
                  key={product.id}
                  className="group rounded-3xl bg-white border border-slate-200/80 hover:border-teal-500/70 hover:shadow-2xl hover:shadow-navy-900/10 transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1"
                >
                  {/* Image Container with Smooth Hover Crossfade */}
                  <div
                    onClick={() => onQuickView(product)}
                    className="relative aspect-square bg-slate-50 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-all duration-500 ${
                        secondaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-105'
                      }`}
                    />
                    {secondaryImage && (
                      <img
                        src={secondaryImage}
                        alt={`${product.title} alternate view`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                    )}

                    <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-rose-600 text-white text-[11px] font-extrabold shadow-sm">
                      -{discount}% OFF
                    </span>
                    {product.badge && (
                      <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-navy-950/85 backdrop-blur text-white text-[11px] font-semibold">
                        {product.badge}
                      </span>
                    )}

                    {/* Quick View Pill on Hover */}
                    <div className="opacity-0 group-hover:opacity-100 absolute inset-x-3 bottom-3 flex justify-center transition-all duration-200 translate-y-1 group-hover:translate-y-0">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur text-navy-900 text-xs font-bold shadow-lg">
                        <Eye className="w-3.5 h-3.5 text-teal-600" /> Quick Inspect
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-teal-700 uppercase tracking-wider">
                        <span>{product.categoryLabel}</span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-semibold normal-case">
                          {product.pack}
                        </span>
                      </div>
                      <h3
                        onClick={() => onQuickView(product)}
                        className="font-bold text-[15px] text-navy-900 mt-2 leading-snug line-clamp-2 cursor-pointer hover:text-teal-700 transition-colors"
                      >
                        {product.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{product.dimensions}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <div className="flex items-baseline justify-between gap-2 mb-3">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-extrabold text-navy-900 tabular-nums">
                            ₹{product.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-slate-400 line-through tabular-nums">
                            ₹{product.regularPrice.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-emerald-700">
                          Save ₹{(product.regularPrice - product.price).toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => onAddToCart(product)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                          <Plus className="w-4 h-4" /> Add to Cart
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuickView(product)}
                          className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:border-navy-900 text-navy-900 text-xs font-bold transition-colors"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
