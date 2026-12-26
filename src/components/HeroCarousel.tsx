import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CuisineCategory, HeroSlide } from '../types/food';

interface HeroCarouselProps {
  slides: HeroSlide[];
  onOrderNow: (category: CuisineCategory, restaurantId?: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ slides, onOrderNow }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const current = slides[activeIndex] ?? slides[0];

  return (
    <section
      aria-label="Featured culinary promotions"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full rounded-[26px] overflow-hidden qp-card-shadow bg-[#3A0904] select-none"
    >
      <div
        className={`relative min-h-[218px] sm:min-h-[260px] lg:min-h-[300px] bg-gradient-to-r ${current.bgGradient} flex items-center`}
      >
        {/* Background / Right Food Photography */}
        <div className="absolute inset-0">
          <img
            src={current.image}
            alt={current.title}
            referrerPolicy="no-referrer"
            style={{ objectPosition: current.imageFocus ?? 'center' }}
            className="w-full h-full object-cover opacity-90 transition-opacity duration-500"
          />
          {/* Measured dark scrim on the left so headline & CTA retain >7:1 contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#220503]/95 via-[#3B0905]/80 to-transparent md:via-[#3B0905]/65" />
        </div>

        {/* Left Editorial Copy */}
        <div className="relative z-10 w-full max-w-xl px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
          <span className="inline-block px-3 py-1 rounded-full bg-[#8D1E12]/90 text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase mb-2.5">
            {current.kicker}
          </span>

          <h2 className="font-display font-extrabold text-[24px] sm:text-[32px] lg:text-[38px] leading-[1.08] tracking-tight text-white [text-wrap:balance]">
            {current.title}
          </h2>

          <p className="mt-2 text-[12px] sm:text-[14px] text-white/85 leading-relaxed max-w-[270px] sm:max-w-sm">
            {current.subtitle}
          </p>

          <div className="mt-4 sm:mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOrderNow(current.targetCategory, current.targetRestaurantId)}
              className="inline-flex items-center gap-3 pl-4 pr-1.5 py-1.5 rounded-full bg-[#E84B20] hover:bg-[#CC3D16] text-white font-semibold text-[13px] sm:text-[14px] shadow-md active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span>{current.ctaLabel}</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#E84B20] flex items-center justify-center">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Carousel Arrows */}
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)}
          aria-label="Previous slide"
          className="hidden md:flex absolute right-14 bottom-4 z-10 w-9 h-9 rounded-full bg-black/35 hover:bg-black/55 text-white items-center justify-center backdrop-blur-sm transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
          aria-label="Next slide"
          className="hidden md:flex absolute right-4 bottom-4 z-10 w-9 h-9 rounded-full bg-black/35 hover:bg-black/55 text-white items-center justify-center backdrop-blur-sm transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Bottom Pagination Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
          {slides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  active ? 'w-5 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/75'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
