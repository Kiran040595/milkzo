import React, { useState } from 'react';
import {
  CalendarCheck,
  SlidersHorizontal,
  PauseCircle,
  Truck,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Clock,
} from 'lucide-react';
import type { TrialOrderData } from './TrailsPackSection';

interface MonthlyPlanSectionProps {
  onStartSubscription: (planData: TrialOrderData) => void;
}

type MilkVariant = 'fresh' | 'cream' | 'a2';
type DailyQty = '500ml' | '1L';
type Frequency = 'daily' | 'alternate';

export const MonthlyPlanSection: React.FC<MonthlyPlanSectionProps> = ({
  onStartSubscription,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<MilkVariant>('fresh');
  const [selectedQty, setSelectedQty] = useState<DailyQty>('500ml');
  const [frequency, setFrequency] = useState<Frequency>('daily');

  const variants: Record<
    MilkVariant,
    {
      label: string;
      name: string;
      sub: string;
      perDay: Record<DailyQty, { price: number; original: number }>;
    }
  > = {
    fresh: {
      label: 'Fresh Milk',
      name: 'Farm Fresh Milk (Monthly)',
      sub: 'Untoned 6.5%',
      perDay: {
        '500ml': { price: 34, original: 38 },
        '1L': { price: 65, original: 72 },
      },
    },
    cream: {
      label: 'Thick Cream',
      name: 'Pure Thick Cream Milk (Monthly)',
      sub: 'Rich & Thick',
      perDay: {
        '500ml': { price: 38, original: 42 },
        '1L': { price: 73, original: 80 },
      },
    },
    a2: {
      label: 'A2 Pure Milk',
      name: 'Indigenous A2 Milk (Monthly)',
      sub: 'Vedic Pure',
      perDay: {
        '500ml': { price: 47, original: 52 },
        '1L': { price: 90, original: 100 },
      },
    },
  };

  const daysCount = frequency === 'daily' ? 30 : 15;
  const currentVariant = variants[selectedVariant];
  const dayRate = currentVariant.perDay[selectedQty];
  const totalMonthlyPrice = dayRate.price * daysCount;
  const totalOriginalPrice = dayRate.original * daysCount;
  const monthlySavings = totalOriginalPrice - totalMonthlyPrice;

  const processSteps = [
    {
      step: '01',
      title: 'Pick Your Milk & Frequency',
      desc: 'Select your preferred milk variant, daily quantity (500 ml or 1 L), and choose Daily or Alternate-day delivery.',
      icon: SlidersHorizontal,
      color: 'text-[#0276FD] bg-blue-50 border-blue-100',
    },
    {
      step: '02',
      title: 'Set Start Date & Morning Slot',
      desc: 'Pick when you want deliveries to begin. Your order is locked in for silent morning delivery before 8:00 AM.',
      icon: CalendarCheck,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      step: '03',
      title: 'Pause or Modify Anytime',
      desc: 'Travelling or need extra milk for guests? Pause, skip, or change tomorrow’s quantity up to 11:00 PM with zero fees.',
      icon: PauseCircle,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
    {
      step: '04',
      title: 'Doorstep Delivery & Auto-Care',
      desc: 'Chilled 4°C milk arrives at your doorstep by 8:00 AM every scheduled morning, backed by transparent monthly billing.',
      icon: Truck,
      color: 'text-purple-600 bg-purple-50 border-purple-100',
    },
  ];

  const handleSubscribe = () => {
    const start = new Date();
    start.setDate(start.getDate() + 1);
    const end = new Date(start);
    end.setDate(end.getDate() + 29);

    onStartSubscription({
      planDays: 7,
      milkType: selectedVariant,
      milkTypeName: `${currentVariant.name} • ${frequency === 'daily' ? 'Daily (30 Deliveries)' : 'Alternate Days (15 Deliveries)'}`,
      quantityPerDay: selectedQty === '500ml' ? '500 ml' : '1 Litre',
      startDate: start.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0],
      price: totalMonthlyPrice,
      originalPrice: totalOriginalPrice,
      bonusItem: 'Priority 8:00 AM Slot + Free Insulated Bag',
    });
  };

  return (
    <section
      id="monthly-plan"
      className="scroll-mt-20 py-14 sm:py-20 bg-gradient-to-b from-white via-[#F5F9FF] to-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#0276FD] text-xs font-extrabold uppercase tracking-wider mb-3 border border-blue-200/60">
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Monthly Subscription Process</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#0A1E3F] tracking-tight">
            Set It Once. Fresh Milk Every Morning.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            Our Monthly Plan gives you priority 8:00 AM doorstep delivery, guaranteed subscriber savings, and full control to pause or adjust anytime.
          </p>
        </div>

        {/* 4-Step Monthly Subscription Process */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-12">
          {processSteps.map((item) => {
            const StepIcon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${item.color}`}
                  >
                    <StepIcon className="w-5 h-5" strokeWidth={2.2} />
                  </div>
                  <span className="text-xs font-black text-slate-300 tracking-widest">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#0A1E3F] tracking-tight mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Monthly Plan Builder */}
        <div className="bg-white rounded-3xl border border-blue-100 shadow-xl shadow-blue-900/5 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#0276FD]">
                    Customize Your Monthly Plan
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0A1E3F] mt-0.5">
                    Build Your 30-Day Routine
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  <Sparkles className="w-3.5 h-3.5" />
                  Save ₹{monthlySavings}/month
                </span>
              </div>

              {/* 1. Milk Variant */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                  1. Select Milk Variant
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(Object.keys(variants) as MilkVariant[]).map((key) => {
                    const v = variants[key];
                    const active = selectedVariant === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedVariant(key)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#0276FD] bg-blue-50 text-[#0276FD] shadow-xs'
                            : 'border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="block text-xs sm:text-sm font-extrabold leading-tight">
                          {v.label}
                        </span>
                        <span className="block text-[10px] text-slate-500 mt-0.5">
                          {v.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Quantity & Frequency */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                    2. Daily Quantity
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['500ml', '1L'] as DailyQty[]).map((qty) => (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setSelectedQty(qty)}
                        className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                          selectedQty === qty
                            ? 'border-[#0276FD] bg-blue-50 text-[#0276FD] font-extrabold shadow-xs'
                            : 'border-slate-200 text-slate-700 font-bold hover:border-slate-300'
                        }`}
                      >
                        <span className="block text-xs sm:text-sm">
                          {qty === '500ml' ? '500 ml' : '1 Litre'}
                        </span>
                        <span className="block text-[10px] text-slate-500 font-medium mt-0.5">
                          ₹{currentVariant.perDay[qty].price}/delivery
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-2">
                    3. Delivery Schedule
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setFrequency('daily')}
                      className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                        frequency === 'daily'
                          ? 'border-[#0276FD] bg-blue-50 text-[#0276FD] font-extrabold shadow-xs'
                          : 'border-slate-200 text-slate-700 font-bold hover:border-slate-300'
                      }`}
                    >
                      <span className="block text-xs sm:text-sm">Every Day</span>
                      <span className="block text-[10px] text-slate-500 font-medium mt-0.5">
                        30 Deliveries
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('alternate')}
                      className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                        frequency === 'alternate'
                          ? 'border-[#0276FD] bg-blue-50 text-[#0276FD] font-extrabold shadow-xs'
                          : 'border-slate-200 text-slate-700 font-bold hover:border-slate-300'
                      }`}
                    >
                      <span className="block text-xs sm:text-sm">Alternate</span>
                      <span className="block text-[10px] text-slate-500 font-medium mt-0.5">
                        15 Deliveries
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Subscriber Perks */}
              <div className="pt-2 flex flex-wrap gap-3 text-xs text-slate-600 font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Zero delivery charges
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#0276FD]" />
                  Pause/modify till 11 PM
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  Free insulated doorstep bag
                </span>
              </div>
            </div>

            {/* Right Navy Summary Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#0B2147] via-[#081B3B] to-[#041024] p-6 sm:p-8 lg:p-10 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#0276FD]/20 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Priority 8:00 AM Dispatch</span>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                    Your Monthly Summary
                  </p>
                  <h4 className="text-xl font-black text-white mt-1">
                    {currentVariant.label} • {selectedQty === '500ml' ? '500 ml' : '1 Litre'}
                  </h4>
                  <p className="text-xs text-blue-200/80 mt-0.5">
                    {frequency === 'daily'
                      ? 'Delivered every morning (30 deliveries / month)'
                      : 'Delivered on alternate days (15 deliveries / month)'}
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2 text-xs">
                  <div className="flex justify-between text-blue-100">
                    <span>Rate per delivery</span>
                    <span className="font-bold text-white">₹{dayRate.price}</span>
                  </div>
                  <div className="flex justify-between text-blue-100">
                    <span>Total deliveries</span>
                    <span className="font-bold text-white">{daysCount} days</span>
                  </div>
                  <div className="flex justify-between text-emerald-300 font-semibold">
                    <span>Subscriber savings</span>
                    <span>-₹{monthlySavings}</span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex items-baseline justify-between">
                    <span className="text-sm font-bold text-white">Monthly Total</span>
                    <div className="text-right">
                      <span className="text-2xl font-black text-white">
                        ₹{totalMonthlyPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="ml-2 text-xs text-slate-400 line-through">
                        ₹{totalOriginalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubscribe}
                className="relative z-10 mt-6 w-full py-3.5 px-6 rounded-2xl bg-[#0276FD] hover:bg-[#0060d6] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 active:scale-98 transition-all cursor-pointer"
              >
                <span>Start Monthly Plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
