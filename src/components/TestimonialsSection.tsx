import React from 'react';
import { Sprout, HeartHandshake, MessageSquareHeart, ShieldCheck } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      badge: '100% Honest',
      title: 'Zero Fake or Paid Reviews',
      desc: 'We are a young, growing dairy brand. Rather than displaying made-up ratings, we are earning real trust one morning delivery at a time.',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      icon: Sprout,
      badge: 'Taste First',
      title: 'Judge Us in Your Kitchen',
      desc: 'Try our 5-Day or 7-Day Trail Pack first—boil it, taste the natural cream, and experience farm-fresh purity before committing.',
      color: 'text-[#0276FD] bg-blue-50 border-blue-100',
    },
    {
      icon: MessageSquareHeart,
      badge: 'Founding Families',
      title: 'Your Feedback Shapes MilkZo',
      desc: 'As one of our early families, your honest thoughts directly help us improve our morning routes, packaging, and farmer support.',
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
  ];

  return (
    <section className="py-10 sm:py-14 lg:py-16 xl:py-20 bg-gradient-to-b from-[#F9FBFC] to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/60 mb-2.5">
            <HeartHandshake className="w-3.5 h-3.5 text-[#0276FD]" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0276FD]">
              Freshly Launched • Founding Families
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] xl:text-[38px] font-black text-[#0A1E3F] tracking-tight">
            Earning Your Trust, Honestly
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            We’re a young farm-to-home dairy brand—too new to claim thousands of reviews, and committed to proving our purity in every glass.
          </p>
        </div>

        {/* 3 Honest Early-Brand Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_32px_rgba(2,118,253,0.08)] hover:border-blue-100 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${item.color}`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={2.2} />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#0A1E3F] tracking-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
