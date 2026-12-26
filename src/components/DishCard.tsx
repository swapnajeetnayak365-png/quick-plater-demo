import React from 'react';
import { Heart, Minus, Plus, Star } from 'lucide-react';
import { MenuItem } from '../types/food';
import { DishVisual } from './DishVisual';

interface DishCardProps {
  item: MenuItem;
  isFavorite: boolean;
  quantityInCart: number;
  onToggleFavorite: (itemId: string) => void;
  onQuickAdd: (item: MenuItem) => void;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (item: MenuItem) => void;
  onSelectDish: (item: MenuItem) => void;
  compactWidth?: boolean;
}

export const DishCard: React.FC<DishCardProps> = ({
  item,
  isFavorite,
  quantityInCart,
  onToggleFavorite,
  onQuickAdd,
  onIncrement,
  onDecrement,
  onSelectDish,
  compactWidth = false,
}) => {
  const badgeColorClass =
    item.badgeTone === 'crimson'
      ? 'bg-[#9E1C11] text-white'
      : item.badgeTone === 'amber'
        ? 'bg-[#E99B1A] text-[#1F1815]'
        : 'bg-[#E84B20] text-white';

  return (
    <article
      className={`group bg-white rounded-[22px] p-3 qp-card-shadow hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between ${
        compactWidth ? 'w-[172px] sm:w-[210px] md:w-auto shrink-0' : 'w-full'
      }`}
    >
      <div>
        {/* Image Frame */}
        <div className="relative aspect-[4/3] rounded-2xl bg-[#FAF6F2] overflow-hidden">
          <button
            type="button"
            onClick={() => onSelectDish(item)}
            className="w-full h-full text-left block"
            aria-label={`View details for ${item.name}`}
          >
            <DishVisual
              visual={item.visual}
              alt={item.name}
              roundedClass="rounded-2xl"
              className="w-full h-full"
            />
          </button>

          {item.badge && (
            <span
              className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-extrabold tracking-wide uppercase pointer-events-none ${badgeColorClass}`}
            >
              {item.badge}
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(item.id);
            }}
            aria-label={isFavorite ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
            className="absolute top-2 right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-[#786860] hover:text-[#E84B20] active:scale-90 transition"
          >
            <Heart
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                isFavorite ? 'fill-[#E84B20] text-[#E84B20]' : ''
              }`}
            />
          </button>
        </div>

        {/* Dish Text Content */}
        <button
          type="button"
          onClick={() => onSelectDish(item)}
          className="w-full text-left mt-2.5 focus:outline-none"
        >
          <div className="flex items-center gap-1.5">
            <span
              aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
              className={`w-3 h-3 rounded-[3px] border flex items-center justify-center shrink-0 ${
                item.isVeg ? 'border-[#1B8A3C]' : 'border-[#B92B1F]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  item.isVeg ? 'bg-[#1B8A3C]' : 'bg-[#B92B1F]'
                }`}
              />
            </span>
            <h3 className="font-display font-bold text-[13.5px] sm:text-[15px] text-[#1F1815] leading-snug truncate">
              {item.name}
            </h3>
          </div>

          <p className="text-[11px] sm:text-[12px] text-[#786860] truncate mt-0.5">
            {item.restaurantName} · {item.subtitle}
          </p>

          <div className="flex items-center gap-1 mt-1.5">
            <div className="flex items-center gap-0.5 text-[#EAA01A]" aria-hidden="true">
              <Star className="w-3 h-3 fill-[#EAA01A]" />
              <Star className="w-3 h-3 fill-[#EAA01A]" />
              <Star className="w-3 h-3 fill-[#EAA01A]" />
              <Star className="w-3 h-3 fill-[#EAA01A]" />
              <Star className="w-3 h-3 fill-[#EAA01A] opacity-55" />
            </div>
            <span className="text-[11px] font-semibold text-[#1F1815] tabular-nums">
              {item.rating.toFixed(1)}
            </span>
            <span className="text-[11px] text-[#786860] tabular-nums">
              ({item.reviewCount})
            </span>
          </div>
        </button>
      </div>

      {/* Price & Add Button Row */}
      <div className="flex items-center justify-between gap-2 mt-3 pt-1">
        <div className="flex items-baseline gap-1.5 min-w-0">
          <span className="font-display font-extrabold text-[16px] sm:text-[17px] text-[#1F1815] tabular-nums">
            ₹{item.price}
          </span>
          {item.originalPrice && (
            <span className="text-[11px] text-[#9A8A82] line-through tabular-nums">
              ₹{item.originalPrice}
            </span>
          )}
        </div>

        {quantityInCart === 0 ? (
          <button
            type="button"
            onClick={() => onQuickAdd(item)}
            aria-label={`Add ${item.name} to cart`}
            className="w-8 h-8 rounded-full bg-[#E84B20] hover:bg-[#CC3D16] text-white flex items-center justify-center shadow-sm active:scale-90 transition-all shrink-0"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
          </button>
        ) : (
          <div className="flex items-center gap-1.5 bg-[#E84B20] text-white rounded-full px-1.5 py-1 shadow-sm shrink-0">
            <button
              type="button"
              onClick={() => onDecrement(item)}
              aria-label={`Decrease ${item.name} quantity`}
              className="w-5 h-5 rounded-full hover:bg-black/15 flex items-center justify-center"
            >
              <Minus className="w-3 h-3 stroke-[2.5]" />
            </button>
            <span className="text-[12px] font-bold tabular-nums min-w-[14px] text-center">
              {quantityInCart}
            </span>
            <button
              type="button"
              onClick={() => onIncrement(item)}
              aria-label={`Increase ${item.name} quantity`}
              className="w-5 h-5 rounded-full hover:bg-black/15 flex items-center justify-center"
            >
              <Plus className="w-3 h-3 stroke-[2.5]" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
};
