import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Sparkles, ShieldAlert, ShieldCheck, Droplets, Clock, Flame, ChevronLeft, ChevronRight, Info, FlaskConical } from 'lucide-react';

export const MilkComparisonSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredMetric, setHoveredMetric] = useState<number | null>(null);
  const [pinnedMetric, setPinnedMetric] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const pos = Math.max(5, Math.min(95, (x / rect.width) * 100));
      setSliderPosition(pos);
    },
    []
  );

  const handleMouseDown = () => setIsDragging(true);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (isDragging && e.touches.length > 0) handleMove(e.touches[0].clientX);
    };
    const onEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('touchend', onEnd);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isDragging, handleMove]);

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-white via-[#f4f9ff] to-white relative overflow-hidden">
      {/* Background ambient elements */}
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 mb-3 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0276FD]" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0276FD]">
              Interactive Purity Comparison
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0A1E3F] tracking-tight leading-tight">
            See What Goes Into Your Cup
          </h2>
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#0A1E3F] via-[#0B2A5B] to-[#0276FD] text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-blue-900/15 border border-blue-400/30">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>
              Not Just Milk — <span className="text-amber-300 font-black tracking-wide">It&apos;s MILKZO.</span>
            </span>
          </div>
          <p className="mt-2 text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed font-medium">
            Drag the interactive slider below to uncover the stark contrast between factory-processed supermarket milk and 100% farm-fresh MilkZo.
          </p>

          {/* Quick Preset Buttons */}
          <div className="flex items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setSliderPosition(20)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                sliderPosition < 35
                  ? 'bg-rose-900 text-rose-200 shadow-xs ring-2 ring-rose-400/40'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Reveal Supermarket
            </button>
            <button
              onClick={() => setSliderPosition(50)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                sliderPosition >= 35 && sliderPosition <= 65
                  ? 'bg-[#0276FD] text-white shadow-xs ring-2 ring-blue-400/40'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              50 / 50 Split
            </button>
            <button
              onClick={() => setSliderPosition(80)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                sliderPosition > 65
                  ? 'bg-emerald-600 text-white shadow-xs ring-2 ring-emerald-400/40'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Reveal MilkZo Purity
            </button>
          </div>
        </div>

        {/* Interactive Split Comparison Card */}
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
          className="relative w-full max-w-5xl mx-auto h-[490px] sm:h-[440px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white select-none cursor-ew-resize bg-slate-900"
        >
          {/* ================= RIGHT BASE LAYER: REGULAR SUPERMARKET MILK ================= */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-900 text-white p-6 sm:p-10 flex flex-col justify-between">
            {/* Top Badge: Supermarket (Right-Aligned) */}
            <div className="flex items-start justify-end">
              <div className="bg-rose-950/60 backdrop-blur-md rounded-2xl p-3 sm:px-4 sm:py-2.5 shadow-lg border border-rose-500/30 text-right">
                <div className="flex items-center justify-end gap-1.5">
                  <span className="text-xs sm:text-sm font-black text-rose-300">
                    Standard Supermarket Milk
                  </span>
                  <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                </div>
                <p className="text-[10px] text-rose-400 font-bold uppercase tracking-wider mt-0.5">
                  Factory Toned & Re-processed
                </p>
              </div>
            </div>

            {/* Supermarket Issues Grid (Right-Aligned) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-md ml-auto text-right sm:text-left">
              <div className="bg-rose-950/30 backdrop-blur-xs rounded-2xl p-3.5 border border-rose-500/20">
                <div className="flex items-center sm:justify-start justify-end gap-2 text-rose-300 font-bold text-xs sm:text-sm mb-1">
                  <Flame className="w-4 h-4 shrink-0" />
                  <span>Chemically Toned</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-tight">
                  Stripped of natural fats and padded with milk solids and skimmed powder.
                </p>
              </div>

              <div className="bg-rose-950/30 backdrop-blur-xs rounded-2xl p-3.5 border border-rose-500/20">
                <div className="flex items-center sm:justify-start justify-end gap-2 text-rose-300 font-bold text-xs sm:text-sm mb-1">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>36–48 Hours In Transit</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-tight">
                  Long transport without localized cold chain degrades fragile natural nutrients.
                </p>
              </div>

              <div className="bg-rose-950/30 backdrop-blur-xs rounded-2xl p-3.5 border border-rose-500/20">
                <div className="flex items-center sm:justify-start justify-end gap-2 text-rose-300 font-bold text-xs sm:text-sm mb-1">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Mixed Sourcing</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-tight">
                  Pooled from thousands of unverified cattle with risk of oxytocin and hormone residues.
                </p>
              </div>

              <div className="bg-rose-950/30 backdrop-blur-xs rounded-2xl p-3.5 border border-rose-500/20">
                <div className="flex items-center sm:justify-start justify-end gap-2 text-rose-300 font-bold text-xs sm:text-sm mb-1">
                  <Droplets className="w-4 h-4 shrink-0" />
                  <span>Watery Consistency</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-tight">
                  Zero natural malai layer when boiled. Lacks full-bodied rural flavor.
                </p>
              </div>
            </div>

            {/* Bottom Accent */}
            <div className="text-right">
              <span className="text-xs text-rose-300/80 font-medium">
                Multiple middleman aggregators & warehouse storage
              </span>
            </div>
          </div>

          {/* ================= LEFT CLIPPED LAYER: MILKZO 100% FARM FRESH ================= */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#0276FD] via-[#0957c3] to-[#0A1E3F] text-white p-6 sm:p-10 flex flex-col justify-between overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            {/* Top Badge: MilkZo (Left-Aligned) */}
            <div className="flex items-start justify-start">
              <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:px-4 sm:py-2.5 shadow-lg border border-white/70">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs sm:text-sm font-black text-[#0A1E3F]">
                    MilkZo Farm Fresh
                  </span>
                </div>
                <p className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider mt-0.5">
                  100% Raw, Untoned & Pure
                </p>
              </div>
            </div>

            {/* MilkZo Features Grid (Left-Aligned) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-md">
              <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-3.5 border border-white/15">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs sm:text-sm mb-1">
                  <Droplets className="w-4 h-4 shrink-0" />
                  <span>Thick Natural Malai</span>
                </div>
                <p className="text-[11px] text-blue-100/90 leading-tight">
                  Untoned & unstripped. Retains rich natural 6.5% cream layer and bioactive vitamins.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-3.5 border border-white/15">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs sm:text-sm mb-1">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Chilled in &lt; 2 Hours</span>
                </div>
                <p className="text-[11px] text-blue-100/90 leading-tight">
                  Rapid 4°C chilling at the grassroots farm stops bacterial proliferation instantly.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-3.5 border border-white/15">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs sm:text-sm mb-1">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>26+ Lab Tests Passed</span>
                </div>
                <p className="text-[11px] text-blue-100/90 leading-tight">
                  Zero urea, zero starch, zero detergent, and zero synthetic hormones.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-xs rounded-2xl p-3.5 border border-white/15">
                <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs sm:text-sm mb-1">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Doorstep by 8:00 AM</span>
                </div>
                <p className="text-[11px] text-blue-100/90 leading-tight">
                  Milked at dawn, packed in insulated vans, and delivered fresh daily.
                </p>
              </div>
            </div>

            {/* Bottom Accent */}
            <div>
              <span className="text-xs text-blue-200/90 font-medium">
                Pure Indian Cattle • Direct Grassroots Impact
              </span>
            </div>
          </div>

          {/* ================= SLIDER DIVIDER LINE & DRAG HANDLE ================= */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_15px_rgba(255,255,255,0.8)] z-30"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Center Circular Drag Pill */}
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-[#0A1E3F] shadow-2xl border-2 border-blue-500 flex items-center justify-center cursor-grab active:cursor-grabbing hover:scale-110 transition-transform">
              <div className="flex items-center text-[#0276FD]">
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 -mr-1" strokeWidth={3} />
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 -ml-1" strokeWidth={3} />
              </div>
            </div>

            {/* Tooltip on handle */}
            <div className="absolute -bottom-10 -translate-x-1/2 left-1/2 bg-[#0A1E3F] text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap shadow-md hidden sm:block">
              DRAG ME
            </div>
          </div>
        </div>

        {/* Bottom Purity Metric Stats Comparison with Hover/Tap Popups */}
        <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-6 max-w-4xl mx-auto text-center">
          {[
            {
              title: 'High Fat Values',
              goodVal: '6.5%',
              badVal: '3.0%',
              strikeBad: true,
              sublabel: 'Natural fat, never skimmed',
              icon: Droplets,
              themeColor: '#059669',
              badge: '100% Untoned',
              popupTitle: "Why We Don't Promise Fixed High Fat",
              detail:
                'Pure farm milk never has an artificially locked fat percentage. Natural fat varies gently with seasons, weather, and fresh green fodder. Unlike commercial brands that skim or standardize fat to a fixed label, we deliver 100% untoned milk—preserving every bit of its natural creaminess.',
              chips: ['Never Skimmed', 'No Artificial Fat', 'Natural Cream Layer'],
              metricLabel: 'Natural Fat Range',
              heroMetric: '5.5% – 6.5%+',
            },
            {
              title: 'Farm Chilling Speed',
              goodVal: '< 2 Hrs',
              badVal: '36+ Hrs',
              strikeBad: false,
              sublabel: 'Locks live bio-enzymes',
              icon: Clock,
              themeColor: '#0276FD',
              badge: '4°C Cold Chain',
              popupTitle: '2-Hour Rapid Farm Chilling',
              detail:
                'Warm raw milk loses nutritional quality within hours. By chilling milk to 4°C in under 2 hours—well inside the 4-hour golden window—we stop harmful bacteria while locking in beneficial good bacteria, live bio-enzymes, and natural vitamins.',
              chips: ['Inside 4-Hr Window', 'Preserves Good Bacteria', 'No Spoilage'],
              metricLabel: 'Chilling Temperature',
              heroMetric: '4°C Instant',
            },
            {
              title: 'Lab Tests Passed',
              goodVal: '26 Checks',
              badVal: 'Basic',
              strikeBad: false,
              sublabel: 'Zero chemical adulterants',
              icon: FlaskConical,
              themeColor: '#d97706',
              badge: 'Lab Verified',
              popupTitle: '26-Point Daily Purity Testing',
              detail:
                'Every single farm batch undergoes 26 strict quality checks before dispatch—screening for water dilution, urea, detergents, starch, formalin, hydrogen peroxide, antibiotics, and aflatoxins—ensuring only safe, unadulterated milk reaches your home.',
              chips: ['Zero Adulterants', 'Antibiotic Free', 'Batch Verified'],
              metricLabel: 'Adulteration Tolerance',
              heroMetric: '0.00%',
            },
          ].map((metric, idx) => {
            const MetricIcon = metric.icon;
            const isOpen = hoveredMetric === idx || pinnedMetric === idx;
            const alignClass =
              idx === 0
                ? 'left-0 sm:left-1/2 sm:-translate-x-1/2'
                : idx === 2
                ? 'right-0 sm:left-1/2 sm:right-auto sm:-translate-x-1/2'
                : 'left-1/2 -translate-x-1/2';
            const arrowAlignClass =
              idx === 0
                ? 'left-8 sm:left-1/2 sm:-translate-x-1/2'
                : idx === 2
                ? 'right-8 sm:left-1/2 sm:right-auto sm:-translate-x-1/2'
                : 'left-1/2 -translate-x-1/2';

            return (
              <div
                key={metric.title}
                className="relative"
                onMouseEnter={() => setHoveredMetric(idx)}
                onMouseLeave={() => setHoveredMetric(null)}
              >
                <button
                  type="button"
                  onClick={() => setPinnedMetric(pinnedMetric === idx ? null : idx)}
                  className={`w-full text-center bg-white rounded-2xl p-3 sm:p-4 border transition-all duration-200 cursor-pointer ${
                    isOpen
                      ? 'border-[#0276FD] ring-2 ring-[#0276FD]/20 shadow-md -translate-y-0.5'
                      : 'border-blue-100 shadow-xs hover:border-blue-200 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                      {metric.title}
                    </span>
                    <Info className="w-3 h-3 text-[#0276FD]/70 shrink-0 hidden sm:inline" />
                  </div>
                  <div className="mt-1 flex items-baseline justify-center gap-1.5 flex-wrap">
                    <span className="text-base sm:text-xl font-black text-emerald-600">
                      {metric.goodVal}
                    </span>
                    <span className="text-xs text-slate-400">vs</span>
                    <span
                      className={`text-xs sm:text-sm font-bold text-rose-500 ${
                        metric.strikeBad ? 'line-through' : ''
                      }`}
                    >
                      {metric.badVal}
                    </span>
                  </div>
                  <span className="block text-[10px] text-slate-500 mt-0.5">{metric.sublabel}</span>
                </button>

                {/* Dark Navy Hover / Tap Popover */}
                <div
                  className={`absolute bottom-full ${alignClass} mb-3 w-72 sm:w-80 p-4 bg-[#0A1E3F]/98 backdrop-blur-xl text-white rounded-2xl shadow-2xl shadow-blue-950/40 border border-blue-400/30 z-50 text-left pointer-events-none transition-all duration-250 ease-out ${
                    isOpen
                      ? 'opacity-100 visible -translate-y-1.5'
                      : 'opacity-0 invisible translate-y-1'
                  }`}
                >
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${metric.themeColor}33` }}
                      >
                        <MetricIcon
                          className="w-4 h-4 text-blue-300"
                          strokeWidth={2.4}
                        />
                      </span>
                      <span className="font-extrabold text-xs text-white tracking-tight leading-tight">
                        {metric.popupTitle}
                      </span>
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shrink-0 ml-1.5">
                      {metric.badge}
                    </span>
                  </div>

                  <p className="text-[11px] leading-relaxed text-slate-200 font-normal mb-2.5">
                    {metric.detail}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {metric.chips.map((chip) => (
                      <span
                        key={chip}
                        className="text-[9px] font-semibold px-2 py-0.5 rounded-md bg-white/10 text-blue-200 border border-white/5"
                      >
                        ✓ {chip}
                      </span>
                    ))}
                  </div>

                  <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] text-blue-300 font-medium">
                    <span>{metric.metricLabel}</span>
                    <span className="font-black text-white">{metric.heroMetric}</span>
                  </div>

                  <div
                    className={`absolute top-full ${arrowAlignClass} border-4 border-transparent border-t-[#0A1E3F]`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
