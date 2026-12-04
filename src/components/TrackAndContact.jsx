import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Package, Phone, Send, Truck, AlertCircle } from 'lucide-react';
import { SAMPLE_ORDERS, STORE_INFO } from '../data/spinearchData';

const TRACKING_STEPS = ['Order Confirmed', 'Packed in Indore', 'In Transit', 'Delivered'];

export default function TrackAndContact() {
  const [orderInput, setOrderInput] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(SAMPLE_ORDERS['SA-1024']);
  const [trackError, setTrackError] = useState('');

  const [contactForm, setContactForm] = useState({ name: '', phone: '', concern: 'Neck & Cervical Pain', message: '' });
  const [contactSent, setContactSent] = useState(false);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    const code = orderInput.trim().toUpperCase();
    if (!code) {
      setTrackError('Please enter your SpineArch Order ID (e.g., SA-1024).');
      return;
    }
    const found = SAMPLE_ORDERS[code];
    if (!found) {
      setTrackError(`No shipment found for "${code}". Try sample IDs: SA-1024, SA-1088, or SA-1102.`);
      setTrackedOrder(null);
      return;
    }
    setTrackError('');
    setTrackedOrder(found);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSent(true);
  };

  return (
    <section className="py-16 lg:py-20 bg-cream border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Inline Shipment Tracker (Replaces Raw Browser alert() & Default Gray Button) */}
        <div id="track" className="rounded-3xl bg-white p-6 sm:p-10 shadow-sm border border-slate-200/80">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-700">
                <Truck className="w-4 h-4" /> Real-Time Shipment Status
              </span>
              <h2 className="font-display text-3xl text-navy-900">Track Your Order</h2>
              <p className="text-sm text-slate-600">
                Enter your Order ID to inspect dispatch status or Indore store pickup readiness.
              </p>

              <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  id="track-order-id"
                  name="orderId"
                  type="text"
                  value={orderInput}
                  onChange={(e) => setOrderInput(e.target.value)}
                  placeholder="Enter Order ID (e.g. SA-1024)"
                  aria-label="Order ID"
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-colors"
                >
                  Track Order
                </button>
              </form>

              {/* Quick Demo IDs */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400">Try demo IDs:</span>
                {Object.keys(SAMPLE_ORDERS).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setOrderInput(id);
                      setTrackError('');
                      setTrackedOrder(SAMPLE_ORDERS[id]);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-teal-50 text-navy-900 font-semibold transition-colors"
                  >
                    {id}
                  </button>
                ))}
              </div>

              {trackError && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{trackError}</span>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              {trackedOrder ? (
                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-teal-700 uppercase tracking-wider">
                        Order #{trackedOrder.id}
                      </p>
                      <h3 className="font-bold text-base sm:text-lg text-navy-900 mt-0.5">
                        {trackedOrder.item}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        {trackedOrder.destination} • {trackedOrder.courier}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-teal-600 text-white text-xs font-bold">
                      {trackedOrder.status}
                    </span>
                  </div>

                  {/* 4-Step Visual Progress Bar */}
                  <div className="grid grid-cols-4 gap-2 pt-2">
                    {TRACKING_STEPS.map((label, idx) => {
                      const active = idx + 1 <= trackedOrder.step;
                      return (
                        <div key={label} className="space-y-2">
                          <div
                            className={`h-2 rounded-full ${
                              active ? 'bg-teal-600' : 'bg-slate-200'
                            }`}
                          />
                          <p
                            className={`text-[11px] sm:text-xs font-semibold ${
                              active ? 'text-navy-900' : 'text-slate-400'
                            }`}
                          >
                            {label}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 pt-2 border-t border-slate-200">
                    <Package className="w-4 h-4 text-teal-600" />
                    <span>{trackedOrder.eta}</span>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                  Enter a valid Order ID on the left to view live timeline milestones.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Indore Flagship Store & Contact Section (Single Consistent Address, Working mailto:/tel:) */}
        <div id="contact" className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Visit or Reach Out
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-navy-900 mt-1">
                Apollo Tower Store, Indore
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Need help picking the right loft or density for cervical or lumbar pain? Speak with our Indore sleep specialists or visit us in person.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Store Address</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                    {STORE_INFO.address}
                  </p>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-1.5 text-xs font-semibold text-teal-700 hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Phone &amp; WhatsApp Desk</h3>
                  <div className="mt-1 space-y-1">
                    {STORE_INFO.supportLines.map((line) => (
                      <a
                        key={line.number}
                        href={line.href}
                        className="block text-xs sm:text-sm text-slate-700 hover:text-teal-700 font-medium"
                      >
                        {line.label}: <span className="font-bold text-navy-900">{line.number}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Email &amp; Hours</h3>
                  <a
                    href={STORE_INFO.emailHref}
                    className="text-xs sm:text-sm font-semibold text-teal-700 hover:underline block mt-0.5"
                  >
                    {STORE_INFO.email}
                  </a>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {STORE_INFO.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Request Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200/80">
            <h3 className="font-display text-2xl text-navy-900">Book a Free Posture &amp; Pillow Consultation</h3>
            <p className="text-sm text-slate-500 mt-1">
              Share your comfort concern and our Indore store advisor will call you back with exact size recommendations.
            </p>

            {contactSent ? (
              <div className="mt-6 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="font-bold text-navy-900">Thank you, {contactForm.name || 'Friend'}!</p>
                <p className="text-sm text-slate-600">
                  Your consultation request has been received. Our SpineArch Indore specialist will reach out on{' '}
                  <span className="font-semibold">{contactForm.phone || 'your phone'}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactSent(false);
                    setContactForm({ name: '', phone: '', concern: 'Neck & Cervical Pain', message: '' });
                  }}
                  className="mt-2 px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-semibold"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">Your Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Rohan Sharma"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">Phone / WhatsApp Number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-concern" className="block text-xs font-semibold text-slate-700 mb-1.5">Primary Concern</label>
                  <select
                    id="contact-concern"
                    name="concern"
                    value={contactForm.concern}
                    onChange={(e) => setContactForm({ ...contactForm, concern: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                  >
                    <option>Neck &amp; Cervical Pain</option>
                    <option>Lower Back &amp; Lumbar Strain</option>
                    <option>Tailbone / Coccyx Office Sitting</option>
                    <option>Acid Reflux / Wedge Support</option>
                    <option>Pregnancy &amp; Maternity Comfort</option>
                    <option>Bulk / White-Label Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1.5">Message (Optional)</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Tell us your sleeping position (side / back) or preferred store visit time..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-colors"
                >
                  <Send className="w-4 h-4" /> Request Callback
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
