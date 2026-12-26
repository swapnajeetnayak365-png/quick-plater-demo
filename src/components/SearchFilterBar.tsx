import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

export type DietFilter = 'all' | 'veg' | 'non-veg';
export type SortOption = 'popular' | 'rating' | 'fastest' | 'price-asc';

interface SearchFilterBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  dietFilter: DietFilter;
  onDietFilterChange: (diet: DietFilter) => void;
  sortBy: SortOption;
  onSortByChange: (sort: SortOption) => void;
  filtersOpen: boolean;
  onToggleFilters: () => void;
  activeFilterCount: number;
}

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  query,
  onQueryChange,
  dietFilter,
  onDietFilterChange,
  sortBy,
  onSortByChange,
  filtersOpen,
  onToggleFilters,
  activeFilterCount,
}) => {
  return (
    <div className="w-full space-y-3">
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="relative flex-1">
          <Search className="w-[18px] h-[18px] text-[#786860] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search biryani, dosa, pizza, burgers, restaurants..."
            aria-label="Search dishes and restaurants"
            className="w-full h-11 sm:h-12 pl-11 pr-10 rounded-full bg-white qp-soft-shadow text-[13.5px] sm:text-[14.5px] text-[#1F1815] placeholder:text-[#8E7E76] focus:outline-none focus:ring-2 focus:ring-[#E84B20]/40 transition-shadow"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FAF0E4] text-[#5D5049] hover:text-[#1F1815] flex items-center justify-center"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleFilters}
          aria-expanded={filtersOpen}
          aria-label="Filter and sort options"
          className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all active:scale-95 ${
            filtersOpen || activeFilterCount > 0
              ? 'bg-[#E84B20] text-white shadow-sm'
              : 'bg-white text-[#1F1815] qp-soft-shadow hover:bg-[#FFF9F3]'
          }`}
        >
          <SlidersHorizontal className="w-[18px] h-[18px]" />
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#1F1815] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {filtersOpen && (
        <div className="bg-white rounded-[22px] p-4 qp-card-shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-bold text-[#786860] mr-1">Dietary:</span>
            {(
              [
                { id: 'all', label: 'All Dishes' },
                { id: 'veg', label: 'Pure Veg' },
                { id: 'non-veg', label: 'Non-Veg' },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onDietFilterChange(option.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  dietFilter === option.id
                    ? 'bg-[#E84B20] text-white'
                    : 'bg-[#FAF0E4] text-[#4A3F3A] hover:bg-[#F5E4D2]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-bold text-[#786860] mr-1">Sort by:</span>
            {(
              [
                { id: 'popular', label: 'Popular' },
                { id: 'rating', label: 'Top Rated' },
                { id: 'fastest', label: 'Fastest' },
                { id: 'price-asc', label: 'Price: Low–High' },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onSortByChange(option.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  sortBy === option.id
                    ? 'bg-[#1F1815] text-white'
                    : 'bg-[#FAF0E4] text-[#4A3F3A] hover:bg-[#F5E4D2]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
