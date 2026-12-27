import React from 'react';
import { Bell, ChevronDown, MapPin, Search, ShoppingCart } from 'lucide-react';
import { NavTab } from '../types/food';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  selectedArea: string;
  onOpenAreaPicker: () => void;
  onOpenNotifications: () => void;
  onOpenCart: () => void;
  unreadNotifications: number;
  cartCount: number;
  cartTotal: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  selectedArea,
  onOpenAreaPicker,
  onOpenNotifications,
  onOpenCart,
  unreadNotifications,
  cartCount,
  cartTotal,
}) => {
  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'pickup', label: 'Pickup' },
    { id: 'search', label: 'Search' },
    { id: 'orders', label: 'Orders' },
    { id: 'account', label: 'Account' },
  ];

  return (
    <header className="w-full pt-3 pb-1 md:pt-4 md:pb-2">
      {/* Mobile Header — matching reference centered location with circular search & cart buttons */}
      <div className="flex md:hidden items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelectTab('search')}
          aria-label="Search dishes and restaurants"
          className="w-10 h-10 rounded-full bg-white border border-[#EBEBEF] qp-soft-shadow flex items-center justify-center text-[#141416] active:scale-95 transition-transform shrink-0"
        >
          <Search className="w-[18px] h-[18px]" />
        </button>

        <button
          type="button"
          onClick={onOpenAreaPicker}
          className="flex flex-col items-center justify-center min-w-0 text-center group"
        >
          <span className="text-[11px] font-medium text-[#71717A] leading-tight">
            Current Location
          </span>
          <span className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#141416] leading-snug max-w-[210px]">
            <MapPin className="w-3.5 h-3.5 text-[#F25B24] fill-[#F25B24]/15 shrink-0" />
            <span className="truncate">{selectedArea}</span>
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open cart with ${cartCount} items`}
          className="relative w-10 h-10 rounded-full bg-white border border-[#EBEBEF] qp-soft-shadow flex items-center justify-center text-[#141416] active:scale-95 transition-transform shrink-0"
        >
          <ShoppingCart className="w-[18px] h-[18px]" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F25B24] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow-xs">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Desktop 3-Zone Top Bar */}
      <div className="hidden md:flex items-center justify-between gap-8 py-2">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group text-left"
        >
          <span className="w-9 h-9 rounded-full bg-[#F25B24] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <svg
              viewBox="0 0 24 24"
              className="w-4.5 h-4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 15h16" />
              <path d="M6 15a6 6 0 0 1 12 0" />
              <path d="M12 6v3" />
              <path d="M5 18.5h14" />
            </svg>
          </span>
          <span className="font-display font-extrabold text-[18px] tracking-tight text-[#141416]">
            QUICK PLATTER
          </span>
        </button>

        <nav aria-label="Primary" className="flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1.5 text-[14.5px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#F25B24]' : 'text-[#52525B] hover:text-[#141416]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#F25B24]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenAreaPicker}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#EBEBEF] qp-soft-shadow text-[13px] font-semibold text-[#141416] hover:bg-[#F8F8FA] transition-colors whitespace-nowrap shrink-0"
          >
            <MapPin className="w-3.5 h-3.5 text-[#F25B24]" />
            <span>{selectedArea}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#71717A]" />
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={`Notifications, ${unreadNotifications} unread`}
            className="relative w-10 h-10 rounded-full bg-white border border-[#EBEBEF] qp-soft-shadow flex items-center justify-center text-[#141416] hover:bg-[#F8F8FA] transition-colors shrink-0"
          >
            <Bell className="w-[17px] h-[17px]" />
            {unreadNotifications > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F25B24] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {unreadNotifications}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F25B24] hover:bg-[#D94814] text-white font-semibold text-[13.5px] shadow-xs transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="tabular-nums">
              {cartCount > 0 ? `Cart (${cartCount}) · ₹${cartTotal}` : 'Cart'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
