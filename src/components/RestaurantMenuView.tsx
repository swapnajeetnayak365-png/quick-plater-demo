import React, { useMemo, useState } from 'react';
import { ArrowLeft, Clock, MapPin, Search, Star, Tag } from 'lucide-react';
import { MenuItem, Restaurant } from '../types/food';
import { DishVisual } from './DishVisual';
import { DishCard } from './DishCard';

interface RestaurantMenuViewProps {
  restaurant: Restaurant;
  items: MenuItem[];
  onBack: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  getItemQuantity: (id: string) => number;
  onQuickAdd: (item: MenuItem) => void;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (item: MenuItem) => void;
  onSelectDish: (item: MenuItem) => void;
}

export const RestaurantMenuView: React.FC<RestaurantMenuViewProps> = ({
  restaurant,
  items,
  onBack,
  favorites,
  onToggleFavorite,
  getItemQuantity,
  onQuickAdd,
  onIncrement,
  onDecrement,
  onSelectDish,
}) => {
  const [menuQuery, setMenuQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (vegOnly && !item.isVeg) return false;
      if (
        menuQuery.trim() &&
        !item.name.toLowerCase().includes(menuQuery.toLowerCase()) &&
        !item.description.toLowerCase().includes(menuQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [items, menuQuery, vegOnly]);

  return (
    <div className="space-y-6 pb-8">
      {/* Top Back Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EBEBEF] qp-soft-shadow text-[13px] font-semibold text-[#141416] hover:bg-[#F8F8FA] active:scale-95 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to restaurants</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#EBEBEF] text-[12px] font-semibold text-[#141416]">
          <span
            className={`w-2 h-2 rounded-full ${
              restaurant.isOpen ? 'bg-[#1B8A3C]' : 'bg-[#71717A]'
            }`}
          />
          {restaurant.availabilityText}
        </span>
      </div>

      {/* Restaurant Hero Summary Card */}
      <div className="bg-white rounded-[26px] p-4 sm:p-6 qp-card-shadow grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-5 aspect-[16/10] rounded-2xl overflow-hidden bg-[#FAF6F2]">
          <DishVisual
            visual={restaurant.visual}
            alt={restaurant.name}
            roundedClass="rounded-2xl"
            className="w-full h-full"
          />
        </div>

        <div className="md:col-span-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[12px] font-semibold text-[#F25B24]">
                {restaurant.cuisines.join(' · ')}
              </p>
              <h2 className="font-display font-extrabold text-[22px] sm:text-[28px] text-[#1F1815] leading-tight mt-0.5">
                {restaurant.name}
              </h2>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#F8F8FA]">
              <Star className="w-4 h-4 fill-[#EAA01A] text-[#EAA01A]" />
              <span className="font-display font-bold text-[15px] text-[#1F1815] tabular-nums">
                {restaurant.rating.toFixed(1)}
              </span>
              <span className="text-[12px] text-[#786860] tabular-nums">
                ({restaurant.reviewCount})
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#5D5049] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#F25B24]" />
              {restaurant.area}, {restaurant.city}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#F25B24]" />
              {restaurant.deliveryTime}
            </span>
            <span>₹{restaurant.priceForOne} for one</span>
          </div>

          {restaurant.offerText && (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#F8F8FA] text-[#B82914] text-[12.5px] font-bold">
              <Tag className="w-4 h-4 text-[#F25B24]" />
              <span>{restaurant.offerText}</span>
            </div>
          )}
        </div>
      </div>

      {/* Menu Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#786860] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={menuQuery}
            onChange={(e) => setMenuQuery(e.target.value)}
            placeholder={`Search in ${restaurant.name}...`}
            className="w-full h-11 pl-10 pr-4 rounded-full bg-white qp-soft-shadow text-[13.5px] text-[#1F1815] placeholder:text-[#8E7E76] focus:outline-none focus:ring-2 focus:ring-[#F25B24]/40"
          />
        </div>

        <button
          type="button"
          onClick={() => setVegOnly((v) => !v)}
          className={`px-4 py-2.5 rounded-full text-[13px] font-semibold transition-colors self-start sm:self-auto ${
            vegOnly
              ? 'bg-[#1B8A3C] text-white'
              : 'bg-white text-[#1F1815] qp-soft-shadow hover:bg-[#FFF9F3]'
          }`}
        >
          {vegOnly ? 'Showing Pure Veg Only' : 'Pure Veg Filter'}
        </button>
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-[22px] p-8 text-center qp-card-shadow">
          <p className="font-display font-bold text-[16px] text-[#1F1815]">
            No dishes match your filter
          </p>
          <p className="text-[13px] text-[#786860] mt-1">
            Try clearing the search query or switching off Pure Veg.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {filteredItems.map((item) => (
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
      )}
    </div>
  );
};
