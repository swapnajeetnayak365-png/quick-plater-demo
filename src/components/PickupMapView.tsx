import React, { useMemo, useState } from 'react';
import { Bike, Clock, Coffee, Crosshair, Footprints, Pizza, Search, Star, Utensils } from 'lucide-react';
import { Restaurant } from '../types/food';
import { DishVisual } from './DishVisual';

interface PickupMapViewProps {
  restaurants: Restaurant[];
  selectedArea: string;
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export const PickupMapView: React.FC<PickupMapViewProps> = ({
  restaurants,
  selectedArea,
  onSelectRestaurant,
}) => {
  const [selectedId, setSelectedId] = useState<string>(restaurants[0]?.id ?? '');
  const [mapQuery, setMapQuery] = useState('');

  const visibleRestaurants = useMemo(() => {
    const q = mapQuery.trim().toLowerCase();
    if (!q) return restaurants;
    return restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.area.toLowerCase().includes(q) ||
        r.cuisines.some((c) => c.toLowerCase().includes(q)),
    );
  }, [restaurants, mapQuery]);

  const activeRestaurant =
    visibleRestaurants.find((r) => r.id === selectedId) ??
    visibleRestaurants[0] ??
    restaurants[0];

  const userPos = { x: 47, y: 49 };

  const getPinIcon = (cuisine: Restaurant['primaryCuisine']) => {
    if (cuisine === 'Pizza') return <Pizza className="w-4 h-4" />;
    if (cuisine === 'Beverages' || cuisine === 'South Indian') return <Coffee className="w-4 h-4" />;
    return <Utensils className="w-4 h-4" />;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-6">
      {/* Interactive Vector Map Canvas (matching left phone screen in reference) */}
      <div className="lg:col-span-7 relative rounded-[26px] overflow-hidden border border-[#E7E7EC] qp-card-shadow bg-[#F3F2F5] min-h-[500px] sm:min-h-[560px]">
        {/* Stylized Vector City Streets & Warm Coral Blocks */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {/* Subtle warm coral city zones matching reference */}
          <polygon points="34,12 52,12 50,42 32,42" fill="#FDE6DC" opacity="0.85" />
          <polygon points="10,48 31,45 33,68 12,72" fill="#FDE6DC" opacity="0.7" />
          <polygon points="62,48 88,44 90,74 64,72" fill="#FDE6DC" opacity="0.65" />
          <rect x="40" y="34" width="4" height="5" rx="0.6" fill="#F4A88B" opacity="0.8" />
          <rect x="45.5" y="34" width="4" height="5" rx="0.6" fill="#F4A88B" opacity="0.8" />
          <rect x="26" y="61" width="5.5" height="4.5" rx="0.8" fill="#F4A88B" opacity="0.75" transform="rotate(-18 28 63)" />
          <ellipse cx="52" cy="54" rx="3.2" ry="4.5" fill="#F4A88B" opacity="0.75" />

          {/* Clean white road grid */}
          <path d="M0,28 L100,24" stroke="#FFFFFF" strokeWidth="2.4" fill="none" />
          <path d="M0,45 L100,48" stroke="#FFFFFF" strokeWidth="2.8" fill="none" />
          <path d="M0,67 L100,62" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
          <path d="M22,0 L28,100" stroke="#FFFFFF" strokeWidth="2.2" fill="none" />
          <path d="M46,0 L48,100" stroke="#FFFFFF" strokeWidth="3.2" fill="none" />
          <path d="M68,0 L64,100" stroke="#FFFFFF" strokeWidth="2.4" fill="none" />
          <path d="M84,0 L80,100" stroke="#FFFFFF" strokeWidth="1.8" fill="none" />

          {/* Orange Route Path connecting user location to active restaurant */}
          {activeRestaurant && (
            <>
              <path
                d={`M ${userPos.x} ${userPos.y} L ${userPos.x} ${Math.round(
                  (userPos.y + activeRestaurant.mapCoords.y) / 2,
                )} Q ${userPos.x} ${activeRestaurant.mapCoords.y} ${activeRestaurant.mapCoords.x} ${activeRestaurant.mapCoords.y}`}
                stroke="#F25B24"
                strokeWidth="0.95"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M ${userPos.x} ${userPos.y} L 40 58 L 36 53`}
                stroke="#F25B24"
                strokeWidth="0.75"
                strokeLinecap="round"
                fill="none"
                opacity="0.55"
              />
            </>
          )}
        </svg>

        {/* Top Floating Search & Locate Bar */}
        <div className="relative z-20 p-3.5 sm:p-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMapQuery('');
              if (restaurants[0]) setSelectedId(restaurants[0].id);
            }}
            aria-label="Center on current Berhampur area"
            className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#141416] hover:text-[#F25B24] shrink-0"
          >
            <Crosshair className="w-4.5 h-4.5" />
          </button>

          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={mapQuery}
              onChange={(e) => setMapQuery(e.target.value)}
              placeholder={`Search pickup in ${selectedArea.split(',')[0]}...`}
              aria-label="Search pickup restaurants on map"
              className="w-full h-10 pl-10 pr-4 rounded-full bg-white/95 backdrop-blur-xs shadow-md text-[13px] text-[#141416] placeholder:text-[#8E8E93] focus:outline-none focus:ring-2 focus:ring-[#F25B24]/35"
            />
          </div>
        </div>

        {/* User / Rider Center Pin */}
        <div
          style={{ left: `${userPos.x}%`, top: `${userPos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
        >
          <span className="w-9 h-9 rounded-full bg-white border-2 border-[#F25B24] shadow-md flex items-center justify-center text-[#F25B24]">
            <Bike className="w-4 h-4" />
          </span>
        </div>

        {/* Clickable Restaurant Pins */}
        {visibleRestaurants.map((rest) => {
          const isSelected = activeRestaurant?.id === rest.id;
          return (
            <button
              key={rest.id}
              type="button"
              onClick={() => setSelectedId(rest.id)}
              aria-label={`Select ${rest.name} in ${rest.area}`}
              style={{ left: `${rest.mapCoords.x}%`, top: `${rest.mapCoords.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-transform ${
                isSelected ? 'scale-115 z-30' : 'hover:scale-105'
              }`}
            >
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md border-2 transition-colors ${
                  isSelected
                    ? 'bg-[#F25B24] border-white text-white ring-4 ring-[#F25B24]/25'
                    : 'bg-white border-[#F25B24] text-[#141416]'
                }`}
              >
                {getPinIcon(rest.primaryCuisine)}
              </span>
            </button>
          );
        })}

        {/* Floating Bottom Restaurant Summary Card (matching left screen in reference) */}
        {activeRestaurant && (
          <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-4 sm:bottom-4 z-30">
            <div className="bg-white rounded-[24px] p-4 shadow-xl border border-[#EBEBEF] space-y-3.5">
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-[#F4F4F6] border border-[#EBEBEF] shrink-0">
                  <DishVisual
                    visual={activeRestaurant.visual}
                    alt={activeRestaurant.name}
                    roundedClass="rounded-full"
                    className="w-full h-full"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold text-[18px] text-[#141416] truncate">
                    {activeRestaurant.name}
                  </h3>
                  <p className="text-[12px] text-[#71717A] truncate">
                    ₹₹ · {activeRestaurant.cuisines.join(', ')} · {activeRestaurant.area}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5 text-[12px] text-[#141416] font-semibold tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#F25B24] text-[#F25B24]" />
                      {activeRestaurant.rating.toFixed(1)} ({activeRestaurant.reviewCount})
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#52525B]">
                      <Clock className="w-3.5 h-3.5 text-[#F25B24]" />
                      {activeRestaurant.deliveryMinutes} min
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#52525B]">
                      <Footprints className="w-3.5 h-3.5 text-[#F25B24]" />
                      {activeRestaurant.walkMinutes} min
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectRestaurant(activeRestaurant)}
                className="w-full h-11 rounded-full bg-[#F25B24] hover:bg-[#D94814] text-white font-bold text-[14px] shadow-sm active:scale-[0.99] transition-all"
              >
                Check Now
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Side List / Mobile Below-Map Quick List */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display font-bold text-[18px] text-[#141416]">
            Nearby Pickup Kitchens ({visibleRestaurants.length})
          </h2>
          <span className="text-[12px] font-semibold text-[#F25B24]">
            ₹0 Pickup Fee
          </span>
        </div>

        <div className="space-y-2.5">
          {visibleRestaurants.map((rest) => {
            const selected = activeRestaurant?.id === rest.id;
            return (
              <div
                key={rest.id}
                className={`bg-white rounded-[18px] p-2.5 border transition-all flex items-center gap-3 ${
                  selected
                    ? 'border-[#F25B24] qp-card-shadow'
                    : 'border-[#EBEBEF] hover:border-[#D4D4DC]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(rest.id)}
                  className="flex items-center gap-3 flex-1 min-w-0 text-left"
                >
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#F4F4F6] shrink-0">
                    <DishVisual
                      visual={rest.visual}
                      alt={rest.name}
                      roundedClass="rounded-xl"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-[14.5px] text-[#141416] truncate">
                      {rest.name}
                    </p>
                    <p className="text-[12px] text-[#71717A] truncate">
                      <span className="text-[#F25B24] font-semibold">
                        {rest.distanceKm.toFixed(1)} km
                      </span>{' '}
                      · {rest.area} · {rest.walkMinutes} min walk
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectRestaurant(rest)}
                  className="px-3.5 py-1.5 rounded-full bg-[#F25B24] hover:bg-[#D94814] text-white text-[12px] font-bold shrink-0"
                >
                  Menu
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
