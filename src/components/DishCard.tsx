import React from 'react';
import { Heart, Minus, Plus, Star } from 'lucide-react';
import { MenuItem } from '../types/food';
import { DishVisual } from './DishVisual';

interface DishCardProps {
  item: MenuItem;
  isFavorite: boolean;
  quantityInCart: number;
  distanceLabel?: string;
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
  distanceLabel,
  onToggleFavorite,
  onQuickAdd,
  onIncrement,
  onDecrement,
  onSelectDish,
  compactWidth = false,
}) => {
  return (
    <article
      className={`group bg-white rounded-[20px] p-2.5 border border-[#EFEFF3] qp-card-shadow hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between ${
        compactWidth ? 'w-[172px] sm:w-[210px] md:w-auto shrink-0' : 'w-full'
      }`}
    >
      <div>
        {/* Image Container with Floating Bottom Pill */}
        <div className="relative aspect-[4/3] rounded-2xl bg-[#F4F4F6] overflow-hidden">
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

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(item.id);
            }}
            aria-label={isFavorite ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 shadow-xs flex items-center justify-center text-[#71717A] hover:text-[#F25B24] active:scale-90 transition"
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                isFavorite ? 'fill-[#F25B24] text-[#F25B24]' : ''
              }`}
            />
          </button>

          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-white/95 shadow-sm text-[10px] sm:text-[10.5px] font-semibold text-[#141416] whitespace-nowrap pointer-events-none tabular-nums">
            {distanceLabel ?? item.prepTime}
          </span>
        </div>

        {/* Title & Metadata */}
        <button
          type="button"
          onClick={() => onSelectDish(item)}
          className="w-full text-left mt-2.5 px-0.5 focus:outline-none"
        >
          <h3 className="font-display font-bold text-[14px] sm:text-[15px] text-[#141416] leading-snug truncate">
            {item.name}
          </h3>

          <div className="flex items-center gap-1 mt-1 text-[11px] sm:text-[11.5px] text-[#71717A] tabular-nums truncate">
            <Star className="w-3 h-3 fill-[#F25B24] text-[#F25B24] shrink-0" />
            <span className="font-semibold text-[#141416]">{item.rating.toFixed(1)}</span>
            <span>({item.reviewCount})</span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#141416]">₹{item.price}</span>
            {item.originalPrice && (
              <span className="line-through text-[#A1A1AA]">₹{item.originalPrice}</span>
            )}
          </div>

          <p className="text-[11px] text-[#71717A] truncate mt-0.5">
            {item.restaurantName}
          </p>
        </button>
      </div>

      {/* Full-width Orange Pill Button matching reference */}
      <div className="mt-2.5 pt-0.5">
        {quantityInCart === 0 ? (
          <button
            type="button"
            onClick={() => onQuickAdd(item)}
            className="w-full h-9 rounded-full bg-[#F25B24] hover:bg-[#D94814] text-white font-semibold text-[12.5px] shadow-xs active:scale-[0.98] transition-all"
          >
            Add to Order
          </button>
        ) : (
          <div className="w-full h-9 rounded-full bg-[#F25B24] text-white px-2 flex items-center justify-between shadow-xs">
            <button
              type="button"
              onClick={() => onDecrement(item)}
              aria-label={`Decrease ${item.name} quantity`}
              className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center"
            >
              <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
            <span className="text-[12.5px] font-bold tabular-nums">
              {quantityInCart} in order
            </span>
            <button
              type="button"
              onClick={() => onIncrement(item)}
              aria-label={`Increase ${item.name} quantity`}
              className="w-6 h-6 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
};
