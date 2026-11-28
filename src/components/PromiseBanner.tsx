import React, { useState } from 'react';
import { CheckCircle2, Info, Leaf, ShieldCheck, Snowflake, HandCoins } from 'lucide-react';

interface PromiseItem {
  label: string;
  desc: string;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
  themeColor: string;
  badgeText: string;
  image: string;
  imageAlt: string;
  detail: string;
  chips: string[];
  metricLabel: string;
  heroMetric: string;
}

const promiseItems: PromiseItem[] = [
  {
    label: 'Grass-Fed Cattle',
    desc: 'Freely grazing in open fields on dedicated farm-grown crops',
    icon: Leaf,
    themeColor: '#059669',
    badgeText: 'Free-Range Grazing',
    image: '/images/promise-grass-fed.jpg',
    imageAlt: 'Healthy cattle grazing freely in green farm-grown fodder fields',
    detail:
      'Our cattle graze freely in open green fields on dedicated fodder crops—such as Napier grass, lucerne, and maize—cultivated specifically for their natural nutrition.',
    chips: ['Open Field Grazing', 'Farm-Grown Fodder', 'Zero Artificial Feed'],
    metricLabel: 'Natural Pasture Diet',
    heroMetric: '100%',
  },
  {
    label: 'Zero Hormones',
    desc: 'No oxytocin or BST',
    icon: ShieldCheck,
    themeColor: '#0276FD',
    badgeText: 'Hormone-Free Purity',
    image: '/images/product-milk.jpg',
    imageAlt: 'Pure farm-fresh milk poured into a clear glass bottle',
    detail:
      'We strictly prohibit oxytocin, synthetic BST, or growth injections. Milk is produced naturally at each animal’s own pace, keeping every drop safe and wholesome for your family.',
    chips: ['No Oxytocin', 'No Synthetic BST', 'Antibiotic Tested'],
    metricLabel: 'Synthetic Hormones',
    heroMetric: '0.00%',
  },
  {
    label: 'Chilled in 2 Hrs',
    desc: '4°C instant cooling',
    icon: Snowflake,
    themeColor: '#0284c7',
    badgeText: 'Nutrient Lock Cooling',
    image: '/images/freshness-card.jpg',
    imageAlt: 'Stainless-steel dairy chiller cooling milk to 4 degrees Celsius',
    detail:
      'Fresh milk rapidly loses nutrition if left warm. By chilling it to 4°C within 2 hours—well inside the 4-hour golden window—we preserve beneficial good bacteria, enzymes, and natural vitamins.',
    chips: ['Within 4-Hr Window', 'Preserves Good Bacteria', 'Locks Nutrients'],
    metricLabel: 'Chilling Temperature',
    heroMetric: '4°C',
  },
  {
    label: 'Fair Farmer Pay',
    desc: 'Direct bank transfer',
    icon: HandCoins,
    themeColor: '#d97706',
    badgeText: 'Direct Rural Impact',
    image: '/images/promise-farmer.png',
    imageAlt: 'Indian dairy farmer receiving direct transparent bank payment',
    detail:
      'We eliminate middlemen and pay partner farmers directly into their bank accounts based on transparent quality testing—empowering rural families to care even better for their cattle.',
    chips: ['Zero Middlemen', 'Direct Bank Transfer', 'Transparent Rates'],
    metricLabel: 'Direct to Farmers',
    heroMetric: '100%',
  },
];

export const PromiseBanner: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);

  return (
    <section className="py-6 sm:py-10 lg:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#8ec7fb] via-[#a8d7fc] to-[#78befa] shadow-md border border-blue-200/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Left Content */}
            <div className="p-6 sm:p-8 lg:p-10 xl:p-12 lg:col-span-5 z-20 space-y-3 sm:space-y-4">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#004bb5] block">
                THE MILKZO PROMISE
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[32px] xl:text-[36px] font-black text-[#0A1E3F] tracking-tight leading-snug">
                From Our Farms <br className="hidden sm:inline" />
                to Your Family
              </h2>
              <p className="text-xs sm:text-sm lg:text-[14px] xl:text-base text-slate-800 max-w-md leading-relaxed font-medium">
                Wholesome dairy products, made with care, for a healthier and happier tomorrow. Supporting our hardworking rural dairy farmers.
              </p>

              {/* Trust Checkmarks Grid with Rich Hover Popups */}
              <div className="pt-2 grid grid-cols-2 gap-2 sm:gap-2.5">
                {promiseItems.map((item, i) => {
                  const ItemIcon = item.icon;
                  const isOpen = hoveredIdx === i || pinnedIdx === i;
                  const alignClass =
                    i % 2 === 0
                      ? 'left-0'
                      : 'right-0 sm:left-1/2 sm:right-auto sm:-translate-x-1/2';
                  const arrowAlignClass =
                    i % 2 === 0
                      ? 'left-8'
                      : 'right-8 sm:left-1/2 sm:right-auto sm:-translate-x-1/2';

                  return (
                    <div
                      key={item.label}
                      className="relative group"
                      onMouseEnter={() => setHoveredIdx(i)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    >
                      <button
                        type="button"
                        onClick={() => setPinnedIdx(pinnedIdx === i ? null : i)}
                        className={`w-full text-left flex items-start gap-2 bg-white/85 hover:bg-white backdrop-blur-xs p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                          isOpen
                            ? 'border-[#0276FD] ring-2 ring-[#0276FD]/25 shadow-md -translate-y-0.5'
                            : 'border-white/70 shadow-2xs hover:shadow-sm'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#004bb5] shrink-0 mt-0.5" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="block text-xs font-bold text-[#0A1E3F] leading-tight">
                              {item.label}
                            </span>
                            <Info className="w-3 h-3 text-[#0276FD]/70 shrink-0" />
                          </div>
                          <span className="block text-[10px] text-slate-600 font-medium leading-tight mt-0.5">
                            {item.desc}
                          </span>
                        </div>
                      </button>

                      {/* Dark Navy Hover / Tap Popover matching Purity Standards */}
                      <div
                        className={`absolute bottom-full ${alignClass} mb-3 w-72 sm:w-80 p-3.5 bg-[#0A1E3F]/98 backdrop-blur-xl text-white rounded-2xl shadow-2xl shadow-blue-950/40 border border-blue-400/30 z-50 pointer-events-none transition-all duration-250 ease-out ${
                          isOpen
                            ? 'opacity-100 visible -translate-y-1.5'
                            : 'opacity-0 invisible translate-y-1'
                        }`}
                      >
                        {/* Popover Header */}
                        <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-white/10">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-7 h-7 rounded-lg flex items-center justify-center"
                              style={{ backgroundColor: `${item.themeColor}33` }}
                            >
                              <ItemIcon
                                className="w-4 h-4 text-blue-300"
                                strokeWidth={2.4}
                              />
                            </span>
                            <span className="font-extrabold text-xs text-white tracking-tight">
                              {item.label}
                            </span>
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                            {item.badgeText}
                          </span>
                        </div>

                        {/* Popover Image */}
                        <div className="mb-2.5 rounded-xl overflow-hidden border border-white/10 h-28 bg-slate-900/60">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>

                        {/* Popover Description */}
                        <p className="text-[11px] leading-relaxed text-slate-200 font-normal mb-2.5">
                          {item.detail}
                        </p>

                        {/* Proof Chips */}
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {item.chips.map((chip) => (
                            <span
                              key={chip}
                              className="text-[9px] font-semibold px-2 py-0.5 rounded-md bg-white/10 text-blue-200 border border-white/5"
                            >
                              ✓ {chip}
                            </span>
                          ))}
                        </div>

                        {/* Bottom Footer Callout */}
                        <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] text-blue-300 font-medium">
                          <span>{item.metricLabel}</span>
                          <span className="font-black text-white">{item.heroMetric}</span>
                        </div>

                        {/* Tooltip Pointer Arrow */}
                        <div
                          className={`absolute top-full ${arrowAlignClass} border-4 border-transparent border-t-[#0A1E3F]`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Banner Image with High-Res Farmer & Cattle (Uncropped) */}
            <div className="lg:col-span-7 h-52 sm:h-72 lg:h-[290px] xl:h-[320px] relative overflow-hidden rounded-b-3xl lg:rounded-bl-none lg:rounded-r-3xl">
              <img
                src="/images/promise-farmer.png"
                alt="Indian dairy farmer caring for cow and buffalo on green farm"
                className="w-full h-full object-cover object-center lg:object-right scale-105"
              />
              {/* Soft gradient blend from blue background into the image */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#93cbfc] to-transparent" />
              <div className="lg:hidden absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#93cbfc] to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
