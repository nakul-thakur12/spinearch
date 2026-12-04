import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryStrip from './components/CategoryStrip';
import SpineAnatomy from './components/SpineAnatomy';
import PillowFinder from './components/PillowFinder';
import ShopCatalog from './components/ShopCatalog';
import BrandStoryAndMedia from './components/BrandStoryAndMedia';
import TrackAndContact from './components/TrackAndContact';
import FooterAndPolicies from './components/FooterAndPolicies';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import { CheckCircle2 } from 'lucide-react';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [toast, setToast] = useState(null);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (product, qty = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { ...product, qty }];
    });

    setToast(`${product.title} added to cart`);
    setTimeout(() => {
      setToast((current) => (current === `${product.title} added to cart` ? null : current));
    }, 2600);
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCartItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: nextQty } : i)));
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-navy-900">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1">
        <Hero
          onQuickView={setQuickViewProduct}
          onAddToCart={(p) => handleAddToCart(p, 1)}
        />

        <CategoryStrip
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <SpineAnatomy onQuickView={setQuickViewProduct} />

        <PillowFinder
          onQuickView={setQuickViewProduct}
          onAddToCart={(p) => handleAddToCart(p, 1)}
        />

        <ShopCatalog
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onQuickView={setQuickViewProduct}
          onAddToCart={(p) => handleAddToCart(p, 1)}
        />

        <BrandStoryAndMedia />

        <TrackAndContact />
      </main>

      <FooterAndPolicies />

      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Non-blocking Add-to-Cart Toast */}
      {toast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 sm:bottom-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-navy-900 text-white text-xs sm:text-sm font-semibold shadow-2xl border border-white/10">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span className="truncate max-w-[240px] sm:max-w-xs">{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setCartOpen(true);
            }}
            className="ml-1 text-teal-400 hover:underline shrink-0"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
