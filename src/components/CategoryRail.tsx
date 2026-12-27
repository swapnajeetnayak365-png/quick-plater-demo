import React from 'react';
import { CuisineCategory, VisualAsset } from '../types/food';
import { DishVisual } from './DishVisual';

interface CategoryRailProps {
  categories: { id: CuisineCategory; label: string; visual: VisualAsset }[];
  selectedCategory: CuisineCategory;
  onSelectCategory: (category: CuisineCategory) => void;
  onSeeAll?: () => void;
  showHeader?: boolean;
}

export const CategoryRail: React.FC<CategoryRailProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  onSeeAll,
  showHeader = true,
}) => {
  return (
    <section aria-label="Food categories" className="w-full space-y-2.5">
      {showHeader && (
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-[17px] sm:text-[19px] text-[#141416]">
            Category
          </h2>
          {onSeeAll && (
            <button
              type="button"
              onClick={onSeeAll}
              className="text-[12.5px] font-semibold text-[#F25B24] hover:underline"
            >
              See all
            </button>
          )}
        </div>
      )}

      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-0.5 md:flex-wrap">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`inline-flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full border text-[12.5px] font-semibold whitespace-nowrap shrink-0 transition-all active:scale-95 ${
                isActive
                  ? 'bg-[#F25B24] border-[#F25B24] text-white shadow-xs'
                  : 'bg-white border-[#E7E7EC] text-[#141416] hover:border-[#D0D0D8]'
              }`}
            >
              <span className="w-7 h-7 rounded-full overflow-hidden bg-[#F3F3F6] shrink-0">
                <DishVisual
                  visual={cat.visual}
                  alt={cat.label}
                  roundedClass="rounded-full"
                  className="w-full h-full"
                />
              </span>
              <span>{cat.id === 'All Items' ? 'All' : cat.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
