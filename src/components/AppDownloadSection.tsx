import React, { useState } from 'react';
import {
  Smartphone,
  Truck,
  Percent,
  ShieldCheck,
  PauseCircle,
  PlayCircle,
  Plus,
  Minus,
  CheckCircle2,
  MapPin,
} from 'lucide-react';

export const AppDownloadSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [pouches, setPouches] = useState(2);

  const appFeatures = [
    {
      icon: Smartphone,
      title: 'Easy Daily Subscriptions',
      desc: 'Pause, edit, or modify deliveries in one tap',
    },
    {
      icon: Truck,
      title: 'Live Doorstep Tracking',
      desc: 'Real-time GPS alerts when delivery leaves the hub',
    },
    {
      icon: Percent,
      title: 'Exclusive Member Perks',
      desc: 'Save up to 15% with flexible monthly milk plans',
    },
    {
      icon: ShieldCheck,
      title: 'Guaranteed 4°C Freshness',
      desc: 'Tamper-evident cold seal on every delivery',
    },
  ];

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#E5F1FC] via-[#edf5fd] to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-10 items-center">
          {/* Left Column: Heading & Store Badges */}
          <div className="lg:col-span-5 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-blue-200/80 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-bold text-[#0A1E3F]">
                Smart Morning Milk App • iOS &amp; Android
              </span>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] font-black text-[#0A1E3F] tracking-tight leading-tight">
                Get MilkZo <br className="hidden sm:inline" />
                on the Go
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto lg:mx-0 leading-relaxed font-medium">
              Manage your morning milk schedule, track delivery live, and pause anytime when you go on vacation.
            </p>

            {/* App Store & Google Play Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#app-store"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#0A1E3F] hover:bg-[#0276FD] text-white rounded-2xl shadow-md transition-all duration-200 active:scale-95 group"
              >
                <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.85-.9.04-2.02.6-2.66 1.34-.56.64-1.06 1.71-.93 2.73 1.02.08 2.05-.49 2.67-1.22z" />
                </svg>
                <div className="text-left">
                  <span className="block text-[8px] uppercase tracking-wider text-blue-200 leading-none font-semibold">
                    Download on the
                  </span>
                  <span className="block text-xs font-bold leading-tight">App Store</span>
                </div>
              </a>

              <a
                href="#google-play"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#0A1E3F] hover:bg-[#0276FD] text-white rounded-2xl shadow-md transition-all duration-200 active:scale-95 group"
              >
                <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a1.99 1.99 0 01-.61-1.42V3.234c0-.54.22-1.054.61-1.42zm11.3 9.07l2.87-2.87-12.7-7.33 9.83 10.2zm0 2.232L5.078 23.316l12.7-7.33-2.87-2.87zm1.118-1.116l3.355 1.938c.954.55.954 1.454 0 2.004l-3.355 1.938-2.073-2.073 2.073-2.073z" />
                </svg>
                <div className="text-left">
                  <span className="block text-[8px] uppercase tracking-wider text-blue-200 leading-none font-semibold">
                    GET IT ON
                  </span>
                  <span className="block text-xs font-bold leading-tight">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Center Column: Interactive Live Phone UI Mockup */}
          <div className="lg:col-span-4 flex items-center justify-center relative">
            <div className="relative w-[256px] sm:w-[272px]">
              {/* Ambient blue glow behind phone */}
              <div className="absolute -inset-4 bg-[#0276FD]/20 rounded-full filter blur-2xl pointer-events-none" />

              {/* Sleek Phone Frame */}
              <div className="relative z-10 rounded-[2.5rem] border-[6px] border-[#0A1E3F] bg-[#F8FAFC] shadow-2xl shadow-blue-950/25 overflow-hidden">
                {/* Dynamic Island Notch */}
                <div className="bg-white pt-2.5 pb-2 px-4 flex items-center justify-between border-b border-slate-100">
                  <span className="text-[10px] font-bold text-[#0A1E3F]">7:45</span>
                  <div className="w-16 h-4 rounded-full bg-[#0A1E3F]" />
                  <span className="text-[9px] font-extrabold text-emerald-600">4°C</span>
                </div>

                {/* App Body */}
                <div className="p-3.5 space-y-3">
                  {/* Brand Row */}
                  <div className="flex items-center justify-between">
                    <img
                      src="/images/logo.png"
                      alt="MilkZo App"
                      className="h-6 w-auto object-contain"
                    />
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold ${
                        isPaused
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isPaused ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse'
                        }`}
                      />
                      {isPaused ? 'Paused' : 'Active'}
                    </span>
                  </div>

                  {/* Next Delivery Card */}
                  <div className="rounded-2xl bg-gradient-to-br from-[#0B2147] to-[#041024] p-3.5 text-white shadow-md">
                    <div className="flex items-center justify-between text-[10px] text-blue-200 mb-1">
                      <span>Tomorrow Morning</span>
                      <span className="font-bold text-emerald-400">By 8:00 AM</span>
                    </div>
                    <p className="text-xs font-extrabold">
                      Farm Fresh Milk ({pouches * 500} ml)
                    </p>

                    {/* Quantity Stepper */}
                    <div className="mt-2.5 flex items-center justify-between bg-white/10 rounded-xl px-2.5 py-1.5">
                      <span className="text-[10px] font-semibold text-blue-100">
                        500 ml Pouches
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPouches((p) => Math.max(1, p - 1))}
                          aria-label="Decrease pouches"
                          className="w-5 h-5 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-black w-3 text-center">{pouches}</span>
                        <button
                          type="button"
                          onClick={() => setPouches((p) => Math.min(6, p + 1))}
                          aria-label="Increase pouches"
                          className="w-5 h-5 rounded-full bg-[#0276FD] hover:bg-blue-500 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Live Tracking Pill */}
                  <div className="rounded-xl bg-white p-2.5 border border-slate-200/80 flex items-center gap-2.5 shadow-2xs">
                    <div className="w-7 h-7 rounded-lg bg-blue-50 text-[#0276FD] flex items-center justify-center shrink-0">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-extrabold text-[#0A1E3F] leading-tight">
                        Cold-Chain Chilled • 4°C
                      </p>
                      <p className="text-[9px] text-slate-500 truncate">
                        Silent doorstep drop before 8 AM
                      </p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  </div>

                  {/* One-Tap Pause Toggle */}
                  <button
                    type="button"
                    onClick={() => setIsPaused((v) => !v)}
                    className={`w-full py-2 px-3 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      isPaused
                        ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                        : 'bg-blue-50 hover:bg-blue-100 text-[#0276FD] border border-blue-200/70'
                    }`}
                  >
                    {isPaused ? (
                      <>
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>Resume Morning Delivery</span>
                      </>
                    ) : (
                      <>
                        <PauseCircle className="w-3.5 h-3.5" />
                        <span>Pause for Vacation (1-Tap)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Feature List */}
          <div className="lg:col-span-3 flex justify-center lg:justify-start">
            <div className="flex flex-col gap-3.5 sm:gap-4 w-full max-w-sm">
              {appFeatures.map((feat, idx) => {
                const IconComponent = feat.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 p-3 rounded-2xl bg-white/70 backdrop-blur-xs border border-blue-100/80 shadow-2xs hover:bg-white hover:shadow-xs transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/60 text-[#0276FD] flex items-center justify-center shrink-0 mt-0.5">
                      <IconComponent className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold text-[#0A1E3F] leading-tight">
                        {feat.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
