import React from 'react';
import { CuisineCategory, VisualAsset } from '../types/food';
import { DishVisual } from './DishVisual';

interface CategoryRailProps {
  categories: { id: CuisineCategory; label: string; visual: VisualAsset }[];
  selectedCategory: CuisineCategory;
  onSelectCategory: (category: CuisineCategory) => void;
}

export const CategoryRail: React.FC<CategoryRailProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <section aria-label="Food categories" className="w-full">
      <div className="flex items-start gap-3.5 sm:gap-5 overflow-x-auto no-scrollbar py-1 px-0.5 md:grid md:grid-cols-9 md:overflow-visible">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className="group flex flex-col items-center gap-1.5 shrink-0 min-w-[68px] md:min-w-0 focus:outline-none"
            >
              <div
                className={`w-[66px] h-[66px] sm:w-[74px] sm:h-[74px] rounded-full p-1.5 transition-all duration-200 ${
                  isActive
                    ? 'bg-[#FCDAC0] ring-2 ring-[#E84B20] shadow-sm scale-[1.03]'
                    : 'bg-white qp-soft-shadow group-hover:scale-[1.04]'
                }`}
              >
                <DishVisual
                  visual={cat.visual}
                  alt={cat.label}
                  roundedClass="rounded-full"
                  className="w-full h-full"
                />
              </div>
              <span
                className={`text-[11px] sm:text-[12px] leading-tight text-center whitespace-nowrap transition-colors ${
                  isActive
                    ? 'font-bold text-[#E84B20]'
                    : 'font-medium text-[#4A3F3A] group-hover:text-[#1F1815]'
                }`}
              >
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
