import React from 'react';
import { Sparkles, ShoppingBag, PhoneCall } from 'lucide-react';

interface FloatingSideActionsProps {
  onOpenTrailsPack: () => void;
  onOpenOrder: () => void;
  onOpenContact: () => void;
}

export const FloatingSideActions: React.FC<FloatingSideActionsProps> = ({
  onOpenTrailsPack,
  onOpenOrder,
  onOpenContact,
}) => {
  const actions = [
    {
      label: 'Trail Pack',
      sublabel: '5 & 7-Day Trial',
      icon: Sparkles,
      onClick: onOpenTrailsPack,
      pingColor: 'bg-amber-400',
      dotColor: 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.95)]',
      iconColor: 'text-amber-400 group-hover/btn:text-white',
      borderColor: 'border-amber-400/50',
      ringGlow: 'shadow-[0_6px_22px_rgba(245,158,11,0.28)]',
      hoverBg:
        'hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-500 hover:border-amber-300 hover:shadow-[0_10px_28px_rgba(245,158,11,0.5)]',
      shimmerColor: 'via-amber-400/60',
      shimmerDelay: '0s',
    },
    {
      label: 'Order Now',
      sublabel: 'By 8:00 AM',
      icon: ShoppingBag,
      onClick: onOpenOrder,
      pingColor: 'bg-sky-400',
      dotColor: 'bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.95)]',
      iconColor: 'text-sky-400 group-hover/btn:text-white',
      borderColor: 'border-sky-400/50',
      ringGlow: 'shadow-[0_6px_22px_rgba(2,118,253,0.3)]',
      hoverBg:
        'hover:bg-gradient-to-r hover:from-[#0276FD] hover:to-[#0055cc] hover:border-sky-300 hover:shadow-[0_10px_28px_rgba(2,118,253,0.55)]',
      shimmerColor: 'via-sky-400/60',
      shimmerDelay: '0.5s',
    },
    {
      label: 'Contact Us',
      sublabel: '24/7 Support',
      icon: PhoneCall,
      onClick: onOpenContact,
      pingColor: 'bg-emerald-400',
      dotColor: 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.95)]',
      iconColor: 'text-emerald-400 group-hover/btn:text-white',
      borderColor: 'border-emerald-400/50',
      ringGlow: 'shadow-[0_6px_22px_rgba(16,185,129,0.28)]',
      hoverBg:
        'hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-600 hover:border-emerald-300 hover:shadow-[0_10px_28px_rgba(16,185,129,0.5)]',
      shimmerColor: 'via-emerald-400/60',
      shimmerDelay: '1s',
    },
  ];

  return (
    <div
      aria-label="Quick Actions"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 pr-0 group/dock"
    >
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <button
            key={action.label}
            type="button"
            onClick={action.onClick}
            className={`group/btn relative overflow-hidden flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 sm:py-3 rounded-l-2xl bg-[#0A1E3F]/85 backdrop-blur-md border-2 border-r-0 ${action.borderColor} text-white ${action.ringGlow} animate-gentle-nudge group-hover/dock:animate-none group-hover/dock:translate-x-0 group-hover/dock:bg-[#0A1E3F] hover:-translate-x-2 hover:scale-[1.03] transition-all duration-300 cursor-pointer ${action.hoverBg}`}
          >
            {/* Colored Eye-Catching Light Shimmer Sweep */}
            <span
              aria-hidden="true"
              style={{ animationDelay: action.shimmerDelay }}
              className={`pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-transparent ${action.shimmerColor} to-transparent animate-side-shimmer`}
            />

            {/* Vivid Blinking / Pulsing Live Indicator */}
            <span className="relative flex h-3 w-3 shrink-0">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full ${action.pingColor} opacity-95`}
              />
              <span
                className={`relative inline-flex rounded-full h-3 w-3 ${action.dotColor} group-hover/btn:bg-white group-hover/btn:shadow-none transition-all`}
              />
            </span>

            {/* Action Icon */}
            <Icon
              className={`w-4 h-4 shrink-0 transition-transform duration-300 group-hover/btn:scale-115 ${action.iconColor}`}
              strokeWidth={2.4}
            />

            {/* Label */}
            <div className="relative z-10 text-left leading-tight">
              <span className="block text-[11px] sm:text-xs font-extrabold tracking-tight text-white whitespace-nowrap">
                {action.label}
              </span>
              <span className="hidden sm:block text-[9px] font-semibold text-blue-200/90 group-hover/btn:text-white/95 whitespace-nowrap transition-colors">
                {action.sublabel}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
};
