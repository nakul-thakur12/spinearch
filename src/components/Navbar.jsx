import React, { useState } from 'react';
import { Menu, Search, ShoppingBag, X, Phone, MapPin } from 'lucide-react';
import { BRAND, STORE_INFO } from '../data/spinearchData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop' },
  { label: 'Pillow Finder', href: '#finder' },
  { label: 'Our Story', href: '#story' },
  { label: 'Track Order', href: '#track' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ cartCount, onOpenCart, searchQuery, onSearchChange }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const shopEl = document.getElementById('shop');
    if (shopEl) shopEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Clean Announcement Bar */}
      <div className="bg-navy-900 text-white text-xs sm:text-[13px] py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-1 text-center">
          <p className="font-medium tracking-wide text-slate-100">
            Free Shipping on Orders Above ₹999 <span className="mx-1.5 text-teal-400">•</span> Free Store Pickup at Apollo Tower, Indore
          </p>
          <div className="hidden md:flex items-center gap-4 text-slate-300">
            <a href={STORE_INFO.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-teal-400" />
              {STORE_INFO.phone}
            </a>
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-teal-400" />
              M.G. Road, Indore
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Glass Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger + Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-navy-900 hover:bg-slate-100 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <a href="#home" className="flex items-center gap-2.5 shrink-0">
              <img
                src={BRAND.logo}
                alt="SpineArch Orthopedic Pillows"
                className="h-9 sm:h-11 w-auto object-contain"
              />
            </a>
          </div>

          {/* Desktop 6-Item Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions: Search + Clean Cart Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Toggle product search"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="p-2.5 rounded-full text-slate-700 hover:bg-slate-100 hover:text-navy-900 transition-colors"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <button
              type="button"
              aria-label="Open shopping cart"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-navy-900 text-white hover:bg-navy-800 transition-colors shadow-sm"
            >
              <ShoppingBag className="w-4 h-4 text-teal-400" />
              <span className="text-xs sm:text-sm font-semibold">Cart</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-teal-600 text-white text-xs font-bold tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-slate-100 bg-slate-50/90 px-4 py-3">
            <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search wedge pillow, cervical neck pillow, coccyx cushion..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}
      </nav>

      {/* Clean Mobile Drawer (Only 6 Primary Links + Store Contact) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-navy-950/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                <img src={BRAND.logo} alt="SpineArch" className="h-9 w-auto" />
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3.5 py-3 rounded-xl text-base font-semibold text-navy-900 hover:bg-teal-50 hover:text-teal-700 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Indore Flagship Store
              </p>
              <p className="text-slate-600 text-xs leading-relaxed">{STORE_INFO.shortAddress}</p>
              <a
                href={STORE_INFO.phoneHref}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-navy-900 text-white font-semibold"
              >
                <Phone className="w-4 h-4 text-teal-400" />
                Call {STORE_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
