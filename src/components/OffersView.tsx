import React, { useState } from 'react';
import { Check, Copy, Sparkles, Tag } from 'lucide-react';
import { MenuItem, PromoOffer } from '../types/food';
import { DishCard } from './DishCard';
import { SpecialOfferBanner } from './SpecialOfferBanner';

interface OffersViewProps {
  offers: PromoOffer[];
  discountedDishes: MenuItem[];
  onApplyPromoToCart: (code: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  getItemQuantity: (id: string) => number;
  onQuickAdd: (item: MenuItem) => void;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (item: MenuItem) => void;
  onSelectDish: (item: MenuItem) => void;
}

export const OffersView: React.FC<OffersViewProps> = ({
  offers,
  discountedDishes,
  onApplyPromoToCart,
  favorites,
  onToggleFavorite,
  getItemQuantity,
  onQuickAdd,
  onIncrement,
  onDecrement,
  onSelectDish,
}) => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    onApplyPromoToCart(code);
    window.setTimeout(() => setCopiedCode(null), 1800);
  };

  return (
    <div className="space-y-7 pb-8">
      <div>
        <h2 className="font-display font-extrabold text-[22px] sm:text-[26px] text-[#1F1815]">
          Berhampur Deals & Promo Codes
        </h2>
        <p className="text-[13.5px] text-[#786860] mt-0.5">
          Tap any promo code to apply instant savings to your platter.
        </p>
      </div>

      <SpecialOfferBanner onOrderNow={() => onApplyPromoToCart('BERHAMPUR30')} />

      {/* Promo Codes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {offers.map((offer) => {
          const isCopied = copiedCode === offer.code;
          return (
            <div
              key={offer.id}
              className="bg-white rounded-[22px] p-4 sm:p-5 qp-card-shadow flex flex-col justify-between space-y-4"
            >
              <div>
                <span className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-[#E84B20]">
                  <Sparkles className="w-3 h-3" />
                  {offer.tag}
                </span>
                <h3 className="font-display font-bold text-[17px] text-[#1F1815] mt-1">
                  {offer.title}
                </h3>
                <p className="text-[12.5px] text-[#786860] mt-1 leading-relaxed">
                  {offer.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-dashed border-[#EBDAD0]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF4E8] font-display font-extrabold text-[13px] text-[#1F1815] tracking-wide">
                  <Tag className="w-3.5 h-3.5 text-[#E84B20]" />
                  {offer.code}
                </span>

                <button
                  type="button"
                  onClick={() => handleCopy(offer.code)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-bold transition-colors ${
                    isCopied
                      ? 'bg-[#1B8A3C] text-white'
                      : 'bg-[#E84B20] hover:bg-[#CC3D16] text-white'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Applied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Apply Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Discounted Platters */}
      <section className="space-y-4">
        <h3 className="font-display font-extrabold text-[19px] text-[#1F1815]">
          Value Combos & Savings
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {discountedDishes.map((item) => (
            <DishCard
              key={item.id}
              item={item}
              isFavorite={favorites.includes(item.id)}
              quantityInCart={getItemQuantity(item.id)}
              onToggleFavorite={onToggleFavorite}
              onQuickAdd={onQuickAdd}
              onIncrement={onIncrement}
              onDecrement={onDecrement}
              onSelectDish={onSelectDish}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
