import React from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { PHOTO_ASSETS } from '../data/catalog';

interface SpecialOfferBannerProps {
  onOrderNow: () => void;
}

export const SpecialOfferBanner: React.FC<SpecialOfferBannerProps> = ({ onOrderNow }) => {
  return (
    <section
      aria-label="Special offers"
      className="relative w-full rounded-[26px] overflow-hidden qp-card-shadow bg-gradient-to-r from-[#FDF1E5] via-[#FCE5CE] to-[#F7D7B8] border border-[#F0DFCE]"
    >
      <div className="relative flex items-center justify-between min-h-[156px] sm:min-h-[188px] px-5 py-5 sm:px-8 sm:py-7">
        {/* Background Burger Studio Photo on Right */}
        <div className="absolute inset-y-0 right-0 w-[64%] sm:w-[58%] pointer-events-none">
          <img
            src={PHOTO_ASSETS.burgerPromo}
            alt="Crispy gourmet burger meal with golden fries"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FDF1E5] via-[#FCE5CE]/70 to-transparent" />
        </div>

        {/* Left Promo Typography */}
        <div className="relative z-10 max-w-[60%] sm:max-w-md">
          <div className="inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-bold text-[#B82914]">
            <span>Chef’s Deals</span>
            <Flame className="w-3.5 h-3.5 fill-[#E84B20] text-[#E84B20]" />
          </div>

          <h2 className="font-display font-extrabold text-[22px] sm:text-[30px] leading-[1.1] tracking-tight text-[#1F1815] mt-1">
            Up to 30% OFF
          </h2>

          <p className="text-[12px] sm:text-[14px] text-[#5D5049] mt-1">
            On selected platters & combos across Berhampur
          </p>

          <button
            type="button"
            onClick={onOrderNow}
            className="mt-3.5 inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-[#E84B20] hover:bg-[#CC3D16] text-white font-semibold text-[12.5px] sm:text-[13.5px] shadow-sm active:scale-95 transition-all"
          >
            <span>Order Now</span>
            <span className="w-6 h-6 rounded-full bg-white text-[#E84B20] flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        {/* Right Circular 30% OFF Seal */}
        <div className="relative z-10 self-start sm:self-center shrink-0">
          <div className="w-[62px] h-[62px] sm:w-[76px] sm:h-[76px] rounded-full bg-[#B42713] text-white flex flex-col items-center justify-center shadow-lg ring-4 ring-white/60">
            <span className="font-display font-extrabold text-[17px] sm:text-[21px] leading-none tabular-nums">
              30%
            </span>
            <span className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase mt-0.5">
              OFF
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
