"use client";

import { useEffect, useState } from "react";

interface Variant {
  id: string;
  number: string;
  name: string;
  fullName: string;
  tagline: string;
  plates: string;
  orp: string;
  settings: string;
  spectrum: string;
  material: string;
  activePh: string;
  accentColor: string;
  benefits: string[];
}

const VARIANTS: Variant[] = [
  {
    id: "platinum-5-8",
    number: "01",
    name: "Platinum 5.8",
    fullName: "Jal Amrrut Platinum 5.8",
    tagline: "Everyday Family Health",
    plates: "5 Plates",
    orp: "ORP ~ -500 mV",
    settings: "8 Alkaline & 6 Acidic Presets",
    spectrum: "4.0 - 10.5",
    material: "Medical Grade Titanium with Platinum Coating",
    activePh: "Active pH 8.5",
    accentColor: "#0ea5e9",
    benefits: [
      "Perfect for small to medium families",
      "Provides daily antioxidant-rich alkaline drinking water",
      "Produces beauty acidic water for skin care",
      "Compact space-saving premium metal design",
    ],
  },
  {
    id: "platinum-7-8",
    number: "02",
    name: "Platinum 7.8",
    fullName: "Jal Amrrut Platinum 7.8",
    tagline: "Enhanced Wellness Shield",
    plates: "7 Plates",
    orp: "ORP ~ -600 mV",
    settings: "8 Alkaline & 6 Acidic Presets",
    spectrum: "3.5 - 11.0",
    material: "Medical Grade Titanium with Platinum Coating",
    activePh: "Active pH 9.0",
    accentColor: "#0284c7",
    benefits: [
      "Ideal for medium to large health-conscious families",
      "Stronger negative ORP for enhanced antioxidant defense",
      "Generates 11.0 pH water for pesticide removal on produce",
      "High-efficiency electrolysis with consistent mineral balance",
    ],
  },
  {
    id: "platinum-9-8",
    number: "03",
    name: "Platinum 9.8",
    fullName: "Jal Amrrut Platinum 9.8",
    tagline: "Ultimate Therapeutic Power",
    plates: "9 Plates",
    orp: "ORP ~ -700 mV",
    settings: "8 Alkaline & 6 Acidic Presets",
    spectrum: "3.0 - 11.5",
    material: "Medical Grade Titanium with Platinum Coating",
    activePh: "Active pH 9.5",
    accentColor: "#2563eb",
    benefits: [
      "Maximum ionization power for large households and clinics",
      "Deepest micro-clustering and dissolved hydrogen output",
      "Full pH spectrum from 3.0 acidic sanitizing to 11.5 alkaline",
      "Flagship 9-plate durability built for 15+ years of service",
    ],
  },
];

export default function ProductVariantsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((idx) => (idx + 1) % VARIANTS.length);
          return 0;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPaused]);

  const selectVariant = (idx: number) => {
    setActiveIndex(idx);
    setProgress(0);
  };

  const activeVariant = VARIANTS[activeIndex];

  return (
    <section id="variants" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-sky-50 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-black tracking-widest text-sky-600 bg-sky-50 rounded-full uppercase border border-sky-100/50">
            Compare Models
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-4">
            Jal Amrrut Product Variants
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto mt-4 rounded-full" />
          <p className="text-slate-500 font-light text-sm sm:text-base mt-4 leading-relaxed">
            Discover our premium lineup of restructured alkaline water ionisers,
            engineered with platinum-coated titanium plates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 flex flex-col gap-4 w-full">
            <div className="flex justify-between items-center px-2 mb-2">
              <span className="text-sm font-extrabold text-slate-400 uppercase tracking-widest">
                Select Model
              </span>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="text-[10px] font-black uppercase tracking-wider text-sky-600 hover:text-sky-800 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100 transition-colors cursor-pointer"
              >
                {isPaused ? "Resume Auto-Play" : "Pause Auto-Play"}
              </button>
            </div>

            <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-3 pb-3 lg:pb-0 scrollbar-none snap-x">
              {VARIANTS.map((variant, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => selectVariant(idx)}
                    className={`flex-none w-[280px] sm:w-[320px] lg:w-full text-left p-5 rounded-2xl border transition-all duration-300 snap-center relative overflow-hidden focus:outline-none cursor-pointer ${
                      isActive
                        ? "bg-white border-sky-200 shadow-lg -translate-y-1 lg:translate-x-2"
                        : "bg-slate-50/50 hover:bg-slate-50 border-slate-100 hover:border-slate-200"
                    }`}
                  >
                    {isActive && (
                      <div
                        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-sky-400 to-blue-500 transition-all ease-linear"
                        style={{
                          width: `${progress}%`,
                          transitionDuration: "100ms",
                        }}
                      />
                    )}
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex flex-col gap-1">
                        <span
                          className={`text-[10px] font-black tracking-widest ${
                            isActive ? "text-sky-500" : "text-slate-400"
                          }`}
                        >
                          {variant.number}
                        </span>
                        <h4
                          className={`text-base font-black tracking-tight ${
                            isActive ? "text-slate-900" : "text-slate-700"
                          }`}
                        >
                          {variant.name}
                        </h4>
                        <span className="text-sm text-slate-500 font-light mt-0.5">
                          {variant.tagline}
                        </span>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <span
                          className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase border ${
                            isActive
                              ? "bg-sky-50 text-sky-600 border-sky-100"
                              : "bg-slate-100 text-slate-500 border-slate-200"
                          }`}
                        >
                          {variant.plates}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold">
                          {variant.orp.replace("ORP ~ ", "")}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8 w-full">
            <div className="bg-slate-50/40 border border-slate-200/60 rounded-[3rem] p-6 sm:p-10 md:p-12 shadow-xl relative overflow-hidden transition-all duration-500 flex flex-col justify-between min-h-[580px] group">
              <div
                className="absolute -top-32 -right-32 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-700"
                style={{ backgroundColor: activeVariant.accentColor }}
              />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 flex flex-col gap-6 order-2 md:order-1">
                  <div>
                    <span className="inline-block text-[10px] font-black tracking-widest uppercase mb-1.5 px-3 py-1 rounded-full bg-white border border-slate-100 shadow-sm text-sky-500">
                      {activeVariant.tagline}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                      {activeVariant.fullName}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-1">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        Plate Count
                      </span>
                      <span className="text-sm font-extrabold text-slate-800">
                        {activeVariant.plates}
                      </span>
                    </div>
                    <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-1">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        Ionization Level
                      </span>
                      <span className="text-sm font-extrabold text-slate-800">
                        {activeVariant.orp}
                      </span>
                    </div>
                    <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-1">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        pH settings
                      </span>
                      <span className="text-sm font-extrabold text-slate-800">
                        {activeVariant.settings}
                      </span>
                    </div>
                    <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-1">
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        pH spectrum
                      </span>
                      <span className="text-sm font-extrabold text-slate-800">
                        {activeVariant.spectrum}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2.5 items-center p-3.5 bg-sky-500/5 rounded-2xl border border-sky-100/50">
                    <span className="w-2 h-2 rounded-full bg-sky-500 shrink-0" />
                    <span className="text-sm font-semibold text-slate-700 leading-tight">
                      {activeVariant.material}
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
                      Key Benefits
                    </span>
                    <ul className="space-y-2.5">
                      {activeVariant.benefits.map((benefit) => (
                        <li key={benefit} className="flex gap-2.5 items-start">
                          <svg
                            className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-sm text-slate-600 leading-relaxed font-light">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="md:col-span-5 flex flex-col items-center justify-center relative py-6 md:py-0 order-1 md:order-2">
                  <div className="absolute w-44 sm:w-56 h-44 sm:h-56 rounded-full border border-sky-100 animate-ping opacity-25" />
                  <div
                    className="absolute w-36 sm:w-48 h-36 sm:h-48 rounded-full opacity-10 blur-xl transition-all duration-700"
                    style={{ backgroundColor: activeVariant.accentColor }}
                  />
                  <div className="relative z-10 transition-transform duration-500 hover:scale-105 select-none">
                    <img
                      src="/assets/images/new-product-images/New-Product-1.png"
                      alt={activeVariant.fullName}
                      className="w-56 sm:w-64 h-auto object-contain drop-shadow-[0_20px_35px_rgba(14,165,233,0.18)]"
                    />
                    <div className="absolute -bottom-4 -right-2 bg-white/95 backdrop-blur border border-slate-100 py-2 px-3 rounded-xl shadow-md flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-black text-slate-700 tracking-wider">
                        {activeVariant.activePh}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-200/60 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-black uppercase text-slate-400 block tracking-wider">
                    Interested in this model?
                  </span>
                  <span className="text-sm text-slate-500 font-light">
                    Get a free home water test and product consultation.
                  </span>
                </div>
                <a
                  className="w-full sm:w-auto text-center px-8 py-3.5 font-black tracking-wide text-sm uppercase text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl shadow-lg shadow-sky-500/10 hover:shadow-sky-500/30 hover:scale-105 active:scale-95 transition-all duration-300"
                  href="#contact"
                >
                  Enquire for {activeVariant.name.replace("Platinum ", "")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
