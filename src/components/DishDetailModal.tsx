import React, { useState } from 'react';
import { Clock, Heart, Minus, Plus, Star, X } from 'lucide-react';
import { MenuItem } from '../types/food';
import { DishVisual } from './DishVisual';

interface DishDetailModalProps {
  item: MenuItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    quantity: number,
    selectedAddOns: { id: string; name: string; price: number }[],
    spiceLevel?: 'Mild' | 'Medium' | 'Hot',
  ) => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  item,
  isFavorite,
  onToggleFavorite,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const showSpice = !['Desserts', 'Beverages'].includes(item.category);
  const [spiceLevel, setSpiceLevel] = useState<'Mild' | 'Medium' | 'Hot'>('Medium');

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id],
    );
  };

  const selectedAddOns = (item.addOns ?? []).filter((a) => selectedAddOnIds.includes(a.id));
  const addOnsPrice = selectedAddOns.reduce((acc, a) => acc + a.price, 0);
  const lineTotal = (item.price + addOnsPrice) * quantity;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg bg-white rounded-t-[28px] sm:rounded-[28px] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
      >
        <div className="relative aspect-[16/10] bg-[#FAF6F2] shrink-0">
          <DishVisual
            visual={item.visual}
            alt={item.name}
            roundedClass="rounded-none"
            className="w-full h-full"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dish details"
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 shadow-md flex items-center justify-center text-[#1F1815] hover:bg-white"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(item.id)}
            aria-label="Toggle favorite"
            className="absolute top-3.5 left-3.5 w-9 h-9 rounded-full bg-white/95 shadow-md flex items-center justify-center text-[#1F1815]"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#E84B20] text-[#E84B20]' : ''}`} />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-[12px] text-[#786860]">
              <span className="font-semibold text-[#E84B20]">{item.restaurantName}</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {item.prepTime}
              </span>
            </div>

            <h3 className="font-display font-extrabold text-[20px] text-[#1F1815] mt-1">
              {item.name}
            </h3>

            <div className="flex items-center gap-2 mt-1.5">
              <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#1F1815] tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#EAA01A] text-[#EAA01A]" />
                {item.rating.toFixed(1)}
              </span>
              <span className="text-[12px] text-[#786860] tabular-nums">
                ({item.reviewCount} reviews)
              </span>
              <span aria-hidden="true" className="text-[#D2C5BD]">·</span>
              <span className="text-[12px] font-medium text-[#5D5049]">
                {item.isVeg ? 'Pure Veg' : 'Non-Veg'}
              </span>
            </div>

            <p className="text-[13.5px] text-[#5D5049] leading-relaxed mt-2.5">
              {item.description}
            </p>
          </div>

          {showSpice && (
            <div className="pt-2 border-t border-[#F4EAE0]">
              <p className="text-[12.5px] font-bold text-[#1F1815] mb-2">Spice Level</p>
              <div className="grid grid-cols-3 gap-2">
                {(['Mild', 'Medium', 'Hot'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSpiceLevel(level)}
                    className={`py-2 rounded-xl text-[12.5px] font-semibold transition-colors ${
                      spiceLevel === level
                        ? 'bg-[#E84B20] text-white'
                        : 'bg-[#FFF4E8] text-[#4A3F3A] hover:bg-[#FCE6D2]'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          )}

          {item.addOns && item.addOns.length > 0 && (
            <div className="pt-2 border-t border-[#F4EAE0]">
              <p className="text-[12.5px] font-bold text-[#1F1815] mb-2">Optional Add-ons</p>
              <div className="space-y-2">
                {item.addOns.map((addOn) => {
                  const checked = selectedAddOnIds.includes(addOn.id);
                  return (
                    <button
                      key={addOn.id}
                      type="button"
                      onClick={() => toggleAddOn(addOn.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left transition-colors ${
                        checked
                          ? 'border-[#E84B20] bg-[#FFF4E8]'
                          : 'border-[#EFE5DC] bg-white hover:bg-[#FAF6F2]'
                      }`}
                    >
                      <span className="text-[13px] font-medium text-[#1F1815]">{addOn.name}</span>
                      <span className="text-[13px] font-bold text-[#E84B20] tabular-nums">
                        +₹{addOn.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Modal Footer CTA */}
        <div className="p-4 border-t border-[#F4EAE0] bg-white flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 bg-[#FFF4E8] rounded-full px-2.5 py-1.5">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-7 h-7 rounded-full bg-white text-[#1F1815] flex items-center justify-center shadow-xs"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-[14px] font-bold text-[#1F1815] tabular-nums min-w-[20px] text-center">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-7 h-7 rounded-full bg-white text-[#1F1815] flex items-center justify-center shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(item, quantity, selectedAddOns, showSpice ? spiceLevel : undefined);
              onClose();
            }}
            className="flex-1 h-11 rounded-full bg-[#E84B20] hover:bg-[#CC3D16] text-white font-bold text-[14px] shadow-md active:scale-[0.99] transition-all tabular-nums"
          >
            Add to Cart · ₹{lineTotal}
          </button>
        </div>
      </div>
    </div>
  );
};
