import React, { useState } from 'react';
import { Check, Heart, MapPin, ShieldCheck, User } from 'lucide-react';
import { BERHAMPUR_AREAS } from '../data/catalog';
import { MenuItem } from '../types/food';
import { DishCard } from './DishCard';

interface ProfileViewProps {
  userName: string;
  onUpdateUserName: (name: string) => void;
  selectedArea: string;
  onSelectArea: (area: string) => void;
  favoriteItems: MenuItem[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  getItemQuantity: (id: string) => number;
  onQuickAdd: (item: MenuItem) => void;
  onIncrement: (item: MenuItem) => void;
  onDecrement: (item: MenuItem) => void;
  onSelectDish: (item: MenuItem) => void;
  totalOrdersCount: number;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  userName,
  onUpdateUserName,
  selectedArea,
  onSelectArea,
  favoriteItems,
  favorites,
  onToggleFavorite,
  getItemQuantity,
  onQuickAdd,
  onIncrement,
  onDecrement,
  onSelectDish,
  totalOrdersCount,
}) => {
  const [editingName, setEditingName] = useState(userName);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingName.trim()) return;
    onUpdateUserName(editingName.trim());
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Profile Hero Card */}
      <div className="bg-white rounded-[26px] p-5 sm:p-6 qp-card-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#E84B20] text-white flex items-center justify-center shadow-sm shrink-0">
            <User className="w-8 h-8" />
          </div>
          <div>
            <h2 className="font-display font-extrabold text-[20px] sm:text-[22px] text-[#1F1815]">
              {userName}
            </h2>
            <p className="text-[13px] text-[#786860] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-[#E84B20]" />
              {selectedArea}, Odisha
            </p>
            <p className="text-[12px] font-semibold text-[#5D5049] mt-1 tabular-nums">
              {totalOrdersCount} orders placed · {favorites.length} saved dishes
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveName} className="flex items-center gap-2">
          <input
            type="text"
            value={editingName}
            onChange={(e) => setEditingName(e.target.value)}
            aria-label="Display name"
            className="h-10 px-3.5 rounded-full bg-[#FFF4E8] text-[13px] font-semibold text-[#1F1815] focus:outline-none focus:ring-2 focus:ring-[#E84B20]/40 w-40 sm:w-48"
          />
          <button
            type="submit"
            className="h-10 px-4 rounded-full bg-[#1F1815] hover:bg-[#352A25] text-white text-[12.5px] font-semibold inline-flex items-center gap-1.5"
          >
            {savedNotice ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Saved</span>
              </>
            ) : (
              <span>Update</span>
            )}
          </button>
        </form>
      </div>

      {/* Berhampur Delivery Neighborhoods */}
      <section className="bg-white rounded-[24px] p-5 qp-card-shadow space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-[17px] text-[#1F1815]">
            Saved Berhampur Delivery Zone
          </h3>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#1B8A3C]">
            <ShieldCheck className="w-4 h-4" />
            Active Zone
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {BERHAMPUR_AREAS.map((area) => {
            const active = selectedArea === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => onSelectArea(area)}
                className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-left transition-colors ${
                  active
                    ? 'border-[#E84B20] bg-[#FFF4E8] text-[#1F1815]'
                    : 'border-[#F2E7DC] bg-white text-[#5D5049] hover:bg-[#FAF6F2]'
                }`}
              >
                <span className="text-[13px] font-semibold">{area}</span>
                {active && <Check className="w-4 h-4 text-[#E84B20]" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Saved Favorite Dishes */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 fill-[#E84B20] text-[#E84B20]" />
          <h3 className="font-display font-extrabold text-[19px] text-[#1F1815]">
            Saved Favorites ({favoriteItems.length})
          </h3>
        </div>

        {favoriteItems.length === 0 ? (
          <div className="bg-white rounded-[22px] p-8 text-center qp-card-shadow">
            <p className="font-display font-bold text-[16px] text-[#1F1815]">
              No saved dishes yet
            </p>
            <p className="text-[13px] text-[#786860] mt-1">
              Tap the heart icon on any dish to keep it handy here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {favoriteItems.map((item) => (
              <DishCard
                key={item.id}
                item={item}
                isFavorite={true}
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
      </section>
    </div>
  );
};
