import React from 'react';
import { Star } from 'lucide-react';
import { Restaurant } from '../types/food';
import { DishVisual } from './DishVisual';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onSelect: (restaurant: Restaurant) => void;
  compactWidth?: boolean;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  onSelect,
  compactWidth = false,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(restaurant)}
      className={`group text-left bg-white rounded-[20px] p-2.5 border border-[#EFEFF3] qp-card-shadow hover:-translate-y-0.5 transition-all duration-200 flex flex-col ${
        compactWidth ? 'w-[228px] sm:w-[258px] md:w-auto shrink-0' : 'w-full'
      }`}
    >
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#F4F4F6]">
        <DishVisual
          visual={restaurant.visual}
          alt={restaurant.name}
          roundedClass="rounded-2xl"
          className="w-full h-full"
        />
        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 shadow-xs text-[10px] font-bold inline-flex items-center gap-1 text-[#141416]">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              restaurant.isOpen ? 'bg-[#1B8A3C]' : 'bg-[#71717A]'
            }`}
          />
          {restaurant.isOpen ? 'Open now' : 'Closed'}
        </span>
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-white/95 shadow-sm text-[10.5px] font-semibold text-[#141416] whitespace-nowrap tabular-nums">
          {restaurant.distanceKm.toFixed(1)}km · {restaurant.deliveryTime}
        </span>
      </div>

      <div className="mt-2.5 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display font-bold text-[14.5px] sm:text-[15.5px] text-[#141416] truncate group-hover:text-[#F25B24] transition-colors">
            {restaurant.name}
          </h3>
          {restaurant.isPureVeg && (
            <span className="text-[10px] font-semibold text-[#1B8A3C] shrink-0">
              Veg
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 mt-0.5 text-[11.5px] text-[#71717A] tabular-nums truncate">
          <Star className="w-3 h-3 fill-[#F25B24] text-[#F25B24] shrink-0" />
          <span className="font-semibold text-[#141416]">{restaurant.rating.toFixed(1)}</span>
          <span>({restaurant.reviewCount})</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#F25B24]">Free delivery ₹299+</span>
        </div>

        <p className="text-[11.5px] text-[#71717A] truncate mt-0.5">
          {restaurant.cuisines.join(', ')} · {restaurant.area}
        </p>
      </div>
    </button>
  );
};
