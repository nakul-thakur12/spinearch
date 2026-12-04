import React, { useState } from 'react';
import { Award, CheckCircle2, Instagram, Play, Star, X, Youtube } from 'lucide-react';
import { BRAND, GOOGLE_REVIEWS, INSTAGRAM_POSTS, STORE_INFO, YOUTUBE_VIDEOS } from '../data/spinearchData';

export default function BrandStoryAndMedia() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <>
      {/* Editorial Wedge Wellness Banner + Founder Story */}
      <section id="story" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Full-Bleed Wedge Lifestyle Showcase */}
          <div className="relative rounded-[32px] overflow-hidden bg-navy-950 text-white shadow-2xl">
            <div className="grid lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 p-8 sm:p-12 space-y-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider">
                  Gentle Care for the Pain That Matters Most
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
                  From Acid Reflux to Post-Surgery Recovery
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Whether elevating your upper torso for calmer breathing or lifting tired legs after long shifts, SpineArch’s wedge geometry removes pressure without shifting overnight.
                </p>
                <div className="pt-2">
                  <a
                    href="#shop"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-950 font-extrabold text-sm transition-colors"
                  >
                    Shop Wedge Collection →
                  </a>
                </div>
              </div>
              <div className="lg:col-span-6 h-full bg-navy-900 flex items-center">
                <img
                  src={BRAND.bannerWedge}
                  alt="SpineArch Wedge Pillow Wellness"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* Founder Story Grid */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-[28px] overflow-hidden bg-cream p-3 shadow-xl border border-slate-200/70">
                <img
                  src={BRAND.founderPortrait}
                  alt="Sapan Chawla — Founder of SpineArch"
                  className="w-full rounded-2xl object-cover aspect-[4/5]"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-navy-950/90 backdrop-blur-md border border-white/10 text-white rounded-2xl p-4">
                  <p className="text-[11px] uppercase tracking-widest text-teal-400 font-bold">
                    Founder &amp; Visionary
                  </p>
                  <p className="font-display text-xl mt-0.5">{BRAND.founder}</p>
                  <p className="text-xs text-slate-300 mt-0.5">SpineArch — “Pain to Heal” • Indore</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
                  Our Philosophy • Pain to Heal
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-navy-900 mt-1.5 leading-tight">
                  Built in Indore to Replace Collapsing Cotton Pillows Forever
                </h2>
              </div>

              <p className="text-slate-600 text-base leading-relaxed">
                Born at Apollo Tower on M.G. Road, Indore, SpineArch was founded by <strong className="text-navy-900">{BRAND.founder}</strong> with a direct-to-consumer promise: hospital-grade orthopedic memory foam at honest everyday prices.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-cream border border-slate-200/80">
                  <Award className="w-5 h-5 text-teal-600 mb-2" />
                  <h3 className="font-bold text-navy-900 text-sm">Calibrated Orthopedic Foam</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Every curve—from cervical S-waves to U-cutout coccyx cushions—is molded for zero-sag support.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-cream border border-slate-200/80">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 mb-2" />
                  <h3 className="font-bold text-navy-900 text-sm">In-Person Comfort Trials</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    Visit our Apollo Tower showroom to test pillow height and firmness with our store specialists.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Google Reviews with Score Breakdown */}
      <section className="py-16 lg:py-20 bg-cream border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                Verified Google Customer Reviews
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-navy-900 mt-2">
                Real Relief. Real Stories.
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 max-w-xl">
                Unedited feedback from customers sleeping better and working pain-free with SpineArch cushions.
              </p>
            </div>

            {/* Score Summary Card */}
            <div className="lg:col-span-5 rounded-2xl bg-white p-5 border border-slate-200/80 shadow-sm flex items-center gap-5">
              <div className="text-center pr-5 border-r border-slate-100 shrink-0">
                <p className="font-display text-4xl text-navy-900">4.9</p>
                <div className="flex justify-center gap-0.5 text-amber-400 my-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-[11px] text-slate-500 font-semibold">24 Google Reviews</p>
              </div>
              <div className="flex-1 space-y-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-6 font-bold text-navy-900">5★</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-amber-400 w-[92%] rounded-full" />
                  </div>
                  <span className="text-slate-500 w-8 text-right">92%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 font-bold text-navy-900">4★</span>
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-amber-400 w-[8%] rounded-full" />
                  </div>
                  <span className="text-slate-500 w-8 text-right">8%</span>
                </div>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block pt-1 text-xs font-bold text-teal-700 hover:underline"
                >
                  Verify on Google Maps →
                </a>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GOOGLE_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
                      {rev.product}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">“{rev.text}”</p>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-10 h-10 rounded-full object-cover bg-slate-200"
                  />
                  <div>
                    <p className="text-sm font-bold text-navy-900 capitalize">{rev.author}</p>
                    <p className="text-xs text-slate-500">{rev.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Product Demonstrations (Modal Lightbox) */}
      <section className="py-16 lg:py-20 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-rose-400 text-xs font-bold uppercase tracking-widest">
                <Youtube className="w-4 h-4" /> SpineArch Video Guides
              </span>
              <h2 className="font-display text-3xl sm:text-4xl mt-1.5">
                See Orthopedic Support in Action
              </h2>
            </div>
            <a
              href={STORE_INFO.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-teal-400 hover:text-teal-300"
            >
              Subscribe on YouTube →
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {YOUTUBE_VIDEOS.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="group text-left rounded-2xl overflow-hidden bg-navy-900 border border-white/10 hover:border-teal-400/50 transition-all hover:-translate-y-1"
              >
                <div className="relative aspect-video overflow-hidden bg-black">
                  <img
                    src={vid.thumb}
                    alt={vid.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-navy-950/30 group-hover:bg-navy-950/10 transition-colors">
                    <span className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold text-slate-100 line-clamp-2">{vid.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Instagram Community Gallery */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <img
                src={BRAND.instaAvatar}
                alt="SpineArch Instagram"
                className="w-12 h-12 rounded-full object-cover border border-slate-200"
              />
              <div>
                <p className="font-bold text-navy-900 flex items-center gap-1.5">
                  <Instagram className="w-4 h-4 text-pink-600" />
                  {STORE_INFO.instagramHandle}
                </p>
                <p className="text-xs text-slate-500">Daily posture tips &amp; behind-the-scenes comfort</p>
              </div>
            </div>
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="self-start sm:self-auto px-4 py-2 rounded-xl border border-slate-200 hover:border-navy-900 text-xs font-semibold text-navy-900 transition-colors"
            >
              Follow @spinearch.store
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {INSTAGRAM_POSTS.map((post) => (
              <a
                key={post.id}
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-100"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="opacity-0 group-hover:opacity-100 absolute inset-0 bg-navy-950/75 p-3 flex items-end transition-opacity">
                  <p className="text-[11px] text-white leading-snug line-clamp-3">{post.caption}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-black rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close video player"
              onClick={() => setActiveVideo(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-black"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
