import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CuisineCategory, HeroSlide } from '../types/food';

interface HeroCarouselProps {
  slides: HeroSlide[];
  onOrderNow: (category: CuisineCategory, restaurantId?: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ slides, onOrderNow }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) {
      setIsPaused(false);
      return;
    }
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = touchStartX.current - endX;
    if (deltaX > 40) {
      handleNext();
    } else if (deltaX < -40) {
      handlePrev();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  return (
    <section
      aria-label="Featured promotions"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="w-full space-y-2.5 select-none"
    >
      <div className="relative w-full rounded-[22px] overflow-hidden qp-card-shadow bg-[#0E0E11]">
        {/* Sliding Track */}
        <div
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`relative w-full shrink-0 min-h-[168px] sm:min-h-[220px] lg:min-h-[250px] bg-gradient-to-r ${slide.bgGradient} flex items-center`}
              >
                {/* Right-side Food Photography */}
                <div className="absolute inset-y-0 right-0 w-[56%] sm:w-[52%]">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: slide.imageFocus ?? 'center' }}
                    className={`w-full h-full object-cover opacity-95 transition-transform duration-700 ease-out ${
                      isActive ? 'scale-100' : 'scale-105'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E11] via-[#0E0E11]/60 to-transparent" />
                </div>

                {/* Left Copy & White Pill CTA with Orange Arrow Circle */}
                <div
                  className={`relative z-10 w-full max-w-[65%] sm:max-w-lg px-5 py-5 sm:px-8 sm:py-7 transition-all duration-500 ${
                    isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-3'
                  }`}
                >
                  <h2 className="font-display font-bold text-[19px] sm:text-[28px] lg:text-[34px] leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                    {slide.title}
                  </h2>

                  <p className="mt-1.5 text-[11.5px] sm:text-[13.5px] text-[#A1A1AA] leading-relaxed max-w-[235px] sm:max-w-sm">
                    {slide.subtitle}
                  </p>

                  <div className="mt-3.5 sm:mt-4">
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => onOrderNow(slide.targetCategory, slide.targetRestaurantId)}
                      className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-white hover:bg-[#F4F4F6] text-[#141416] font-bold text-[12px] sm:text-[13.5px] shadow-md active:scale-[0.98] transition-all whitespace-nowrap"
                    >
                      <span>{slide.ctaLabel}</span>
                      <span className="w-6 h-6 rounded-full bg-[#F25B24] text-white flex items-center justify-center">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Carousel Arrows */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="hidden md:flex absolute right-14 bottom-4 z-20 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center backdrop-blur-xs transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="hidden md:flex absolute right-4 bottom-4 z-20 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white items-center justify-center backdrop-blur-xs transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Centered Dash Indicators */}
      <div className="flex items-center justify-center gap-1.5">
        {slides.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show slide ${idx + 1}: ${slide.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1 rounded-full transition-all duration-300 ${
                active ? 'w-4 bg-[#F25B24]' : 'w-2 bg-[#DCDCE2] hover:bg-[#B4B4BE]'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
};
