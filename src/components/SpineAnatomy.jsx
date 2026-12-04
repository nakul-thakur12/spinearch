import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND, PRODUCTS } from '../data/spinearchData';

const LAYERS = [
  {
    id: 'cover',
    num: '01',
    title: 'Air-Mesh Cooling Outer Cover',
    desc: 'Breathable, skin-friendly knitted jacquard fabric with a concealed zipper—easy to remove and machine wash.',
    stat: '360° Airflow Weave',
  },
  {
    id: 'core',
    num: '02',
    title: 'High-Density Slow-Rebound Core',
    desc: 'Molds smoothly to your head, neck, or tailbone contours in seconds without sinking flat like cotton or fiberfill.',
    stat: 'Zero-Sag Foam Density',
  },
  {
    id: 'geometry',
    num: '03',
    title: 'Clinical Dual-Angle Geometry',
    desc: 'Calibrated slopes (30° wedge incline / S-curve cervical ridge / U-cutout coccyx) keep vertebrae neutral.',
    stat: 'C1–C7 & L1–L5 Support',
  },
  {
    id: 'finish',
    num: '04',
    title: 'Multi-Surface Everyday Durability',
    desc: 'Anti-skid base options for office chairs and car seats, tested for daily 8+ hour ergonomic load.',
    stat: 'Built for Daily Relief',
  },
];

export default function SpineAnatomy({ onQuickView }) {
  const [mode, setMode] = useState('spinearch'); // 'ordinary' | 'spinearch'
  const [activeLayer, setActiveLayer] = useState('core');

  const isAligned = mode === 'spinearch';
  const sCurveProduct = PRODUCTS.find((p) => p.id === 3556);
  const wedge7in1 = PRODUCTS.find((p) => p.id === 3544);

  return (
    <section id="anatomy" className="py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Interactive Spine Alignment Comparison */}
        <div className="rounded-[32px] bg-gradient-to-br from-slate-50 via-cream to-teal-50/40 border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-700">
                <Sparkles className="w-4 h-4" /> Posture Science
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-navy-900 leading-tight">
                See What Happens to Your Spine While You Sleep
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Toggle between a standard cotton pillow and SpineArch’s contoured memory foam to compare cervical pressure and airway alignment.
              </p>

              {/* Interactive Comparison Switch */}
              <div className="inline-flex p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setMode('ordinary')}
                  className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    !isAligned
                      ? 'bg-rose-600 text-white shadow'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  Ordinary Pillow
                </button>
                <button
                  type="button"
                  onClick={() => setMode('spinearch')}
                  className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    isAligned
                      ? 'bg-teal-600 text-white shadow'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  SpineArch Orthopedic
                </button>
              </div>

              {/* Dynamic Clinical Readout */}
              <div
                className={`p-4 rounded-2xl border transition-colors ${
                  isAligned
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50/80 border-rose-200 text-rose-950'
                }`}
              >
                <div className="flex items-start gap-3">
                  {isAligned ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <p className="font-bold text-sm">
                      {isAligned
                        ? 'Neutral Cervical Curve (0° Strain)'
                        : 'Collapsed Loft & Cervical Pinch (+18° Tilt)'}
                    </p>
                    <p className="text-xs leading-relaxed opacity-85">
                      {isAligned
                        ? 'Dual-height S-curve cradles your neck gap evenly so muscles relax completely and airways stay open.'
                        : 'Cotton & loose fiber flatten under head weight, bending C1–C7 vertebrae and triggering morning stiffness.'}
                    </p>
                  </div>
                </div>
              </div>

              {sCurveProduct && (
                <button
                  type="button"
                  onClick={() => onQuickView(sCurveProduct)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-teal-700 transition-colors"
                >
                  Inspect S-Curve Cervical Pillow (₹{sCurveProduct.price})
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Interactive SVG Alignment Visualizer */}
            <div className="lg:col-span-7">
              <div className="relative rounded-3xl bg-navy-950 text-white p-6 sm:p-8 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between text-xs mb-6">
                  <span className="font-bold uppercase tracking-wider text-slate-400">
                    Side-Sleeper Spine Simulation
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full font-bold ${
                      isAligned ? 'bg-teal-500/20 text-teal-300' : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {isAligned ? 'Aligned • Optimal Support' : 'Misaligned • Pressure Hotspot'}
                  </span>
                </div>

                {/* Clean Vector Spine & Pillow Diagram */}
                <div className="relative py-4">
                  <svg viewBox="0 0 600 220" className="w-full h-auto">
                    {/* Mattress Base */}
                    <rect x="20" y="170" width="560" height="32" rx="10" fill="#152847" />
                    <text x="40" y="191" fill="#94A3B8" fontSize="11" fontWeight="600">
                      MATTRESS SURFACE
                    </text>

                    {/* Pillow Shape (Changes between flat collapsed vs contoured wave) */}
                    {isAligned ? (
                      <path
                        d="M35 170 L35 125 Q70 105 110 120 Q145 130 175 118 L175 170 Z"
                        fill="#0D9488"
                        fillOpacity="0.35"
                        stroke="#2DD4BF"
                        strokeWidth="2.5"
                      />
                    ) : (
                      <path
                        d="M35 170 L35 148 Q105 158 175 146 L175 170 Z"
                        fill="#E11D48"
                        fillOpacity="0.25"
                        stroke="#FB7185"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />
                    )}

                    {/* Head Circle */}
                    <circle
                      cx="102"
                      cy={isAligned ? 88 : 112}
                      r="34"
                      fill="#1E293B"
                      stroke={isAligned ? '#2DD4BF' : '#FB7185'}
                      strokeWidth="2.5"
                    />
                    <text
                      x="102"
                      y={isAligned ? 92 : 116}
                      textAnchor="middle"
                      fill="#F8FAFC"
                      fontSize="11"
                      fontWeight="700"
                    >
                      HEAD
                    </text>

                    {/* Vertebrae / Spine Curve */}
                    {isAligned ? (
                      <>
                        <path
                          d="M138 88 Q260 88 380 88 T540 88"
                          fill="none"
                          stroke="#2DD4BF"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />
                        {[170, 220, 270, 320, 370, 420, 470, 520].map((cx) => (
                          <circle key={cx} cx={cx} cy="88" r="6" fill="#07101F" stroke="#2DD4BF" strokeWidth="2.5" />
                        ))}
                      </>
                    ) : (
                      <>
                        <path
                          d="M138 112 Q215 138 295 102 Q395 72 540 98"
                          fill="none"
                          stroke="#FB7185"
                          strokeWidth="6"
                          strokeLinecap="round"
                        />
                        {[
                          [175, 121],
                          [225, 123],
                          [275, 108],
                          [325, 92],
                          [380, 86],
                          [435, 89],
                          [490, 94],
                        ].map(([cx, cy], i) => (
                          <circle
                            key={i}
                            cx={cx}
                            cy={cy}
                            r="6"
                            fill="#07101F"
                            stroke={i < 3 ? '#F43F5E' : '#FB7185'}
                            strokeWidth="2.5"
                          />
                        ))}
                        {/* Pain Pulse Ring */}
                        <circle cx="195" cy="122" r="18" fill="#F43F5E" fillOpacity="0.22" stroke="#F43F5E" strokeWidth="1.5" />
                      </>
                    )}

                    {/* Labels */}
                    <text x="195" y="42" fill={isAligned ? '#5EEAD4' : '#FDA4AF'} fontSize="12" fontWeight="700">
                      {isAligned ? 'C1–C7 Cervical Spine: Straight & Supported' : 'Cervical Pinch Zone (Unsupported Neck Gap)'}
                    </text>
                    <text x="410" y="138" fill="#94A3B8" fontSize="11" fontWeight="600">
                      Thoracic &amp; Lumbar Axis
                    </text>
                  </svg>
                </div>

                {/* Comparison Metrics Bar */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 text-center">
                  <div className="p-3 rounded-2xl bg-white/5">
                    <p className={`text-lg sm:text-xl font-extrabold ${isAligned ? 'text-teal-400' : 'text-rose-400'}`}>
                      {isAligned ? '-68%' : '+42%'}
                    </p>
                    <p className="text-[11px] text-slate-300 mt-0.5">Neck Muscle Load</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/5">
                    <p className={`text-lg sm:text-xl font-extrabold ${isAligned ? 'text-teal-400' : 'text-rose-400'}`}>
                      {isAligned ? '8+ Hrs' : '~90 Min'}
                    </p>
                    <p className="text-[11px] text-slate-300 mt-0.5">Loft Retention</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/5">
                    <p className={`text-lg sm:text-xl font-extrabold ${isAligned ? 'text-teal-400' : 'text-rose-400'}`}>
                      {isAligned ? 'Open' : 'Restricted'}
                    </p>
                    <p className="text-[11px] text-slate-300 mt-0.5">Breathing Posture</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: 4-Layer Engineering + Full-Width 7-in-1 Lifestyle Banner Showcase */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-700">
              <Layers className="w-4 h-4" /> Inside Every SpineArch Cushion
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-navy-900">
              4 Layers of Orthopedic Precision
            </h2>

            <div className="space-y-3">
              {LAYERS.map((layer) => {
                const active = layer.id === activeLayer;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(layer.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${
                      active
                        ? 'bg-navy-900 text-white border-navy-900 shadow-lg'
                        : 'bg-slate-50 text-navy-900 border-slate-200/80 hover:bg-white hover:border-teal-500'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs font-extrabold px-2.5 py-1 rounded-lg ${
                            active ? 'bg-teal-500 text-navy-950' : 'bg-white text-teal-700 border border-slate-200'
                          }`}
                        >
                          {layer.num}
                        </span>
                        <span className="font-bold text-sm sm:text-base">{layer.title}</span>
                      </div>
                      <span
                        className={`text-[11px] font-semibold hidden sm:inline ${
                          active ? 'text-teal-300' : 'text-slate-500'
                        }`}
                      >
                        {layer.stat}
                      </span>
                    </div>
                    {active && (
                      <p className="text-xs sm:text-sm text-slate-300 mt-2.5 pl-11 leading-relaxed">
                        {layer.desc}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 group">
              <img
                src={BRAND.banner7in1}
                alt="SpineArch 7-in-1 Multi-Position Orthopedic Pillow"
                className="w-full aspect-video object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="bg-navy-950 text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-400">
                    Versatile Recovery
                  </p>
                  <p className="font-display text-xl sm:text-2xl mt-0.5">
                    7-in-1 Multi-Angle Wedge System
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    One modular pillow for sitting, acid reflux, leg elevation &amp; deep rest.
                  </p>
                </div>
                {wedge7in1 && (
                  <button
                    type="button"
                    onClick={() => onQuickView(wedge7in1)}
                    className="shrink-0 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-4 h-4" /> View 7-in-1
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
