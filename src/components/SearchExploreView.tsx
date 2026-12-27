import React from 'react';
import { Search, SlidersHorizontal, Star, X } from 'lucide-react';
import { CuisineCategory, MenuItem, Restaurant, VisualAsset } from '../types/food';
import { CategoryRail } from './CategoryRail';
import { DishCard } from './DishCard';
import { DishVisual } from './DishVisual';
import { DietFilter, SortOption } from './SearchFilterBar';

interface SearchExploreViewProps {
  query: string;
  onQueryChange: (q: string) => void;
  dietFilter: DietFilter;
  onDietFilterChange: (d: DietFilter) => void;
  sortBy: SortOption;
  onSortByChange: (s: SortOption) => void;
  filtersOpen: boolean;
  onToggleFilters: () => void;
  categories: { id: CuisineCategory; label: string; visual: VisualAsset }[];
  selectedCategory: CuisineCategory;
  onSelectCategory: (cat: CuisineCategory) => void;
  recentlyViewedRestaurants: Restaurant[];
  restaurants: Restaurant[];
  dishes: MenuItem[];
  onSelectRestaurant: (rest: Restaurant) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  getItemQuantity: (id: string) => number;
  onQuickAdd: (item: MenuItem) => void;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (item: MenuItem) => void;
  onSelectDish: (item: MenuItem) => void;
  restaurantDistanceMap: Map<string, number>;
}

export const SearchExploreView: React.FC<SearchExploreViewProps> = ({
  query,
  onQueryChange,
  dietFilter,
  onDietFilterChange,
  sortBy,
  onSortByChange,
  filtersOpen,
  onToggleFilters,
  categories,
  selectedCategory,
  onSelectCategory,
  recentlyViewedRestaurants,
  restaurants,
  dishes,
  onSelectRestaurant,
  favorites,
  onToggleFavorite,
  getItemQuantity,
  onQuickAdd,
  onIncrement,
  onDecrement,
  onSelectDish,
  restaurantDistanceMap,
}) => {
  return (
    <div className="space-y-6 pb-8">
      {/* Top Pill Search Bar + Filter Button (matching right phone screen in reference) */}
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4.5 h-4.5 text-[#71717A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search dishes, cuisines, restaurants..."
              aria-label="Search dishes, cuisines, and restaurants"
              className="w-full h-11 pl-11 pr-10 rounded-full bg-white border border-[#EBEBEF] qp-soft-shadow text-[13.5px] text-[#141416] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#F25B24]/35"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#F3F3F6] text-[#52525B] flex items-center justify-center"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleFilters}
            aria-label="Toggle filters"
            className={`w-11 h-11 rounded-full flex items-center justify-center border transition-colors shrink-0 ${
              filtersOpen || dietFilter !== 'all' || sortBy !== 'popular'
                ? 'bg-[#F25B24] border-[#F25B24] text-white'
                : 'bg-white border-[#EBEBEF] text-[#141416] qp-soft-shadow'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {filtersOpen && (
          <div className="bg-white rounded-2xl p-3.5 border border-[#EBEBEF] qp-soft-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[12px] font-semibold text-[#71717A] mr-1">Diet:</span>
              {(['all', 'veg', 'non-veg'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onDietFilterChange(d)}
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold ${
                    dietFilter === d
                      ? 'bg-[#F25B24] text-white'
                      : 'bg-[#F3F3F6] text-[#52525B]'
                  }`}
                >
                  {d === 'all' ? 'All' : d === 'veg' ? 'Pure Veg' : 'Non-Veg'}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[12px] font-semibold text-[#71717A] mr-1">Sort:</span>
              {(
                [
                  { id: 'popular', label: 'Popular' },
                  { id: 'rating', label: 'Top Rated' },
                  { id: 'fastest', label: 'Fastest' },
                  { id: 'price-asc', label: 'Price: Low–High' },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSortByChange(s.id)}
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold ${
                    sortBy === s.id
                      ? 'bg-[#141416] text-white'
                      : 'bg-[#F3F3F6] text-[#52525B]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <CategoryRail
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
          showHeader={false}
        />
      </div>

      {/* Recently Viewed Horizontal List Cards (matching right phone screen in reference) */}
      {!query.trim() && recentlyViewedRestaurants.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-[18px] text-[#141416]">
              Recently Viewed
            </h2>
            <button
              type="button"
              onClick={() => onSelectCategory('All Items')}
              className="text-[12.5px] font-semibold text-[#F25B24] hover:underline"
            >
              See all
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {recentlyViewedRestaurants.slice(0, 2).map((rest) => (
              <button
                key={rest.id}
                type="button"
                onClick={() => onSelectRestaurant(rest)}
                className="w-full bg-white rounded-[18px] p-2.5 border border-[#EBEBEF] qp-soft-shadow hover:border-[#D4D4DC] transition-all flex items-center gap-3.5 text-left"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F4F4F6] shrink-0">
                  <DishVisual
                    visual={rest.visual}
                    alt={rest.name}
                    roundedClass="rounded-xl"
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold text-[15px] text-[#141416] truncate">
                    {rest.name}
                  </h3>
                  <p className="text-[12px] text-[#71717A] truncate mt-0.5">
                    <span className="font-semibold text-[#F25B24]">Free delivery ₹299+</span>
                    <span> · {rest.cuisines.join(', ')}</span>
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-[11.5px] text-[#71717A] tabular-nums">
                    <Star className="w-3 h-3 fill-[#F25B24] text-[#F25B24]" />
                    <span className="font-semibold text-[#141416]">{rest.rating.toFixed(1)}</span>
                    <span>· {rest.deliveryTime} · {rest.area}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Cuisines / Restaurants Directory List */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-[18px] text-[#141416]">
            Cuisines & Kitchens ({restaurants.length})
          </h2>
          {selectedCategory !== 'All Items' && (
            <button
              type="button"
              onClick={() => onSelectCategory('All Items')}
              className="text-[12.5px] font-semibold text-[#F25B24] hover:underline"
            >
              See all
            </button>
          )}
        </div>

        {restaurants.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center border border-[#EBEBEF]">
            <p className="font-display font-bold text-[15px] text-[#141416]">
              No kitchens match your search
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {restaurants.map((rest) => (
              <button
                key={rest.id}
                type="button"
                onClick={() => onSelectRestaurant(rest)}
                className="w-full bg-white rounded-[18px] p-2.5 border border-[#EBEBEF] qp-soft-shadow hover:border-[#D4D4DC] transition-all flex items-center gap-3.5 text-left"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F4F4F6] shrink-0">
                  <DishVisual
                    visual={rest.visual}
                    alt={rest.name}
                    roundedClass="rounded-xl"
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold text-[15px] text-[#141416] truncate">
                    {rest.name}
                  </h3>
                  <p className="text-[12px] text-[#71717A] truncate mt-0.5">
                    <span className="font-semibold text-[#F25B24]">Free delivery ₹299+</span>
                    <span> · {rest.cuisines.join(', ')}</span>
                  </p>
                  <p className="text-[11px] text-[#71717A] truncate mt-0.5 tabular-nums">
                    {rest.area} · {rest.deliveryTime}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Matching Dishes */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-[18px] text-[#141416]">
          Dishes ({dishes.length})
        </h2>
        {dishes.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center border border-[#EBEBEF]">
            <p className="font-display font-bold text-[15px] text-[#141416]">No dishes found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {dishes.map((item) => (
              <DishCard
                key={item.id}
                item={item}
                isFavorite={favorites.includes(item.id)}
                quantityInCart={getItemQuantity(item.id)}
                distanceLabel={`${(restaurantDistanceMap.get(item.restaurantId) ?? 0.5).toFixed(1)}km · ${item.prepTime}`}
                onToggleFavorite={onToggleFavorite}
                onQuickAdd={onQuickAdd}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onSelectDish={onSelectDish}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
