import React, { useState } from 'react';
import { Instagram, Mail, MapPin, MessageCircle, Phone, X, Youtube } from 'lucide-react';
import { BRAND, STORE_INFO } from '../data/spinearchData';

const POLICY_CONTENT = {
  privacy: {
    title: 'Privacy Policy — SpineArch',
    body: [
      'At SpineArch, we respect your privacy and are committed to safeguarding your personal information when you browse or shop on spinearch.in.',
      'Information We Collect: We collect only the details needed to process your orders and support requests—your name, shipping address, phone number, email address, and order preferences.',
      'How We Use It: Your data is used strictly for order fulfillment, Indore store pickup coordination, shipment tracking updates, and customer support. We never sell or rent your personal details to third parties.',
      `Privacy Contact: For any data or privacy inquiries, email us at ${STORE_INFO.email} or call ${STORE_INFO.phone}.`,
    ],
  },
  refund: {
    title: 'Refund & Returns Policy — SpineArch',
    body: [
      'SpineArch offers a straightforward 7-day return & replacement window on unused orthopedic pillows and cushions in their original packaging with tags intact.',
      'Damaged or Wrong Item: If you receive a damaged or incorrect item, notify us within 48 hours of delivery with unboxing photos on WhatsApp (+91 83599 99039) or at spinearch.indore@gmail.com for a free replacement.',
      'Refund Timeline: Approved refunds are credited back to your original payment method within 5–7 business days after quality inspection.',
      'Hygiene Note: Products showing signs of prolonged use, stains, or missing outer covers are not eligible for return due to orthopedic hygiene standards.',
    ],
  },
  terms: {
    title: 'Terms & Conditions — SpineArch',
    body: [
      '1. General Information: Welcome to SpineArch. By accessing or purchasing from our website, you agree to these terms governing SpineArch orthopedic pillows, cushions, and posture care products.',
      '2. Product Guidance: Our ergonomic memory foam products are designed to support healthy posture and sleep comfort and do not substitute personalized medical diagnosis.',
      '3. Pricing & Shipping: All listed prices are in Indian Rupees (INR). Orders of ₹999 or above qualify for free standard shipping; orders below ₹999 carry a ₹118 delivery fee, or can be picked up free from our Apollo Tower, Indore store.',
      '4. Jurisdiction: Any disputes arising from orders placed with SpineArch shall be subject to the courts of Indore, Madhya Pradesh, India.',
    ],
  },
};

export default function FooterAndPolicies() {
  const [activePolicy, setActivePolicy] = useState(null);

  return (
    <>
      {/* High-Contrast Midnight Navy Footer (Zero Unreadable Teal-on-Charcoal Text, Zero House of Neelam) */}
      <footer className="bg-navy-950 text-slate-200 pt-16 pb-24 sm:pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Summary */}
            <div className="lg:col-span-4 space-y-4">
              <img
                src={BRAND.logoLight}
                alt="SpineArch"
                className="h-11 w-auto object-contain"
              />
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                SpineArch delivers ergonomic orthopedic memory foam pillows, lumbar supports, and coccyx cushions designed to bring you from pain to heal.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="SpineArch Instagram"
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-teal-600 text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={STORE_INFO.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="SpineArch YouTube"
                  className="p-2.5 rounded-xl bg-white/10 hover:bg-rose-600 text-white transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-teal-400">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#home" className="text-slate-300 hover:text-white transition-colors">Home</a></li>
                <li><a href="#shop" className="text-slate-300 hover:text-white transition-colors">Shop Pillows</a></li>
                <li><a href="#finder" className="text-slate-300 hover:text-white transition-colors">Pillow Finder</a></li>
                <li><a href="#story" className="text-slate-300 hover:text-white transition-colors">Our Story</a></li>
                <li><a href="#track" className="text-slate-300 hover:text-white transition-colors">Track Order</a></li>
                <li><a href="#contact" className="text-slate-300 hover:text-white transition-colors">Contact Store</a></li>
              </ul>
            </div>

            {/* Policies */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-teal-400">
                Customer Policies
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('privacy')}
                    className="text-slate-300 hover:text-white transition-colors text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('refund')}
                    className="text-slate-300 hover:text-white transition-colors text-left"
                  >
                    Refund &amp; Returns Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('terms')}
                    className="text-slate-300 hover:text-white transition-colors text-left"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>

            {/* Store Address & Clickable Contact Details */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-teal-400">
                Indore Flagship Store
              </h3>
              <div className="space-y-2.5 text-sm text-slate-300">
                <p className="flex items-start gap-2 leading-relaxed">
                  <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-1" />
                  <span>{STORE_INFO.address}</span>
                </p>
                <a
                  href={STORE_INFO.phoneHref}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>{STORE_INFO.phone}</span>
                </a>
                <a
                  href={STORE_INFO.emailHref}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>{STORE_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>Copyright © {new Date().getFullYear()} SpineArch. All rights reserved.</p>
            <p>Crafted for Orthopedic Comfort • Indore, India</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Pill (Positioned Cleanly, Safe Padding Above Footer Text) */}
      <a
        href={STORE_INFO.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with SpineArch on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-xl shadow-emerald-950/30 transition-all hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>

      {/* Clean SpineArch Legal Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/70 backdrop-blur-sm"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-100">
              <h3 className="font-display text-2xl text-navy-900">
                {POLICY_CONTENT[activePolicy].title}
              </h3>
              <button
                type="button"
                aria-label="Close policy modal"
                onClick={() => setActivePolicy(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {POLICY_CONTENT[activePolicy].body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
