import React from 'react';
import { Clock, MapPin, Star } from 'lucide-react';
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
      className={`group text-left bg-white rounded-[22px] p-3 qp-card-shadow hover:-translate-y-0.5 transition-all duration-200 flex flex-col ${
        compactWidth ? 'w-[248px] sm:w-[276px] md:w-auto shrink-0' : 'w-full'
      }`}
    >
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#FAF6F2]">
        <DishVisual
          visual={restaurant.visual}
          alt={restaurant.name}
          roundedClass="rounded-2xl"
          className="w-full h-full"
        />
        {restaurant.offerText && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3 py-2">
            <span className="text-[11px] font-bold text-white tracking-tight">
              {restaurant.offerText}
            </span>
          </div>
        )}
        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-white/95 shadow-sm flex items-center gap-1">
          <Star className="w-3 h-3 fill-[#EAA01A] text-[#EAA01A]" />
          <span className="text-[11px] font-bold text-[#1F1815] tabular-nums">
            {restaurant.rating.toFixed(1)}
          </span>
        </div>
      </div>

      <div className="mt-2.5 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display font-bold text-[15px] sm:text-[16px] text-[#1F1815] truncate group-hover:text-[#E84B20] transition-colors">
            {restaurant.name}
          </h3>
          {restaurant.isPureVeg && (
            <span className="text-[10px] font-semibold text-[#1B8A3C] shrink-0">
              Pure Veg
            </span>
          )}
        </div>

        <p className="text-[12px] text-[#786860] truncate mt-0.5">
          {restaurant.cuisines.join(' · ')}
        </p>

        <div className="flex items-center gap-2 text-[11.5px] text-[#5D5049] mt-2 pt-2 border-t border-[#F6ECE2] tabular-nums">
          <span className="inline-flex items-center gap-1 font-semibold text-[#1F1815]">
            <Clock className="w-3.5 h-3.5 text-[#E84B20]" />
            {restaurant.deliveryTime}
          </span>
          <span aria-hidden="true" className="text-[#C9B9AF]">·</span>
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 text-[#786860] shrink-0" />
            <span className="truncate">{restaurant.area}</span>
          </span>
          <span aria-hidden="true" className="text-[#C9B9AF]">·</span>
          <span className="shrink-0">₹{restaurant.priceForOne}</span>
        </div>
      </div>
    </button>
  );
};
