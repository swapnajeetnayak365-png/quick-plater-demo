import React from 'react';
import { Bell, ChevronDown, MapPin, Menu, ShoppingBag, User } from 'lucide-react';
import { NavTab } from '../types/food';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  selectedArea: string;
  onOpenAreaPicker: () => void;
  onOpenMenuDrawer: () => void;
  onOpenNotifications: () => void;
  onOpenCart: () => void;
  unreadNotifications: number;
  cartCount: number;
  cartTotal: number;
  greetingName: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  selectedArea,
  onOpenAreaPicker,
  onOpenMenuDrawer,
  onOpenNotifications,
  onOpenCart,
  unreadNotifications,
  cartCount,
  cartTotal,
  greetingName,
}) => {
  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Restaurants' },
    { id: 'offers', label: 'Offers' },
    { id: 'orders', label: 'Orders' },
  ];

  return (
    <header className="w-full pt-3 pb-2 md:pt-4 md:pb-3">
      {/* Mobile Header — closely matching reference composition */}
      <div className="flex md:hidden items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMenuDrawer}
            aria-label="Open navigation menu"
            className="w-11 h-11 rounded-2xl bg-white qp-soft-shadow flex items-center justify-center text-[#1F1815] active:scale-95 transition-transform shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[12px] text-[#786860] truncate">
              <span>Hi, {greetingName}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenAreaPicker}
                className="inline-flex items-center gap-0.5 font-medium text-[#E84B20] truncate"
              >
                <span className="truncate">{selectedArea.split(',')[0]}</span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
            <h1 className="font-display font-extrabold text-[17px] leading-[1.15] tracking-tight text-[#1F1815] truncate">
              Good Food. Right Around You.
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={`Notifications, ${unreadNotifications} unread`}
            className="relative w-11 h-11 rounded-2xl bg-white qp-soft-shadow flex items-center justify-center text-[#1F1815] active:scale-95 transition-transform"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E84B20] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow-sm">
                {unreadNotifications}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart with ${cartCount} items`}
            className="relative w-11 h-11 rounded-2xl bg-white qp-soft-shadow flex items-center justify-center text-[#1F1815] active:scale-95 transition-transform"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E84B20] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Top Bar — crisp 3-zone structure adapted to warm cream aesthetic */}
      <div className="hidden md:flex items-center justify-between gap-8 py-2">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group text-left"
        >
          <span className="w-10 h-10 rounded-2xl bg-[#E84B20] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 15h16" />
              <path d="M6 15a6 6 0 0 1 12 0" />
              <path d="M12 6v3" />
              <path d="M5 18.5h14" />
            </svg>
          </span>
          <span className="font-display font-extrabold text-[19px] tracking-tight text-[#1F1815]">
            QUICK PLATTER
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary" className="flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1.5 text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#E84B20]' : 'text-[#5D5049] hover:text-[#1F1815]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#E84B20]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAreaPicker}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white qp-soft-shadow text-[13px] font-semibold text-[#1F1815] hover:bg-[#FFF9F3] transition-colors whitespace-nowrap shrink-0"
          >
            <MapPin className="w-4 h-4 text-[#E84B20]" />
            <span>{selectedArea}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#786860]" />
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={`Notifications, ${unreadNotifications} unread`}
            className="relative w-10 h-10 rounded-2xl bg-white qp-soft-shadow flex items-center justify-center text-[#1F1815] hover:bg-[#FFF9F3] transition-colors shrink-0"
          >
            <Bell className="w-[18px] h-[18px]" />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E84B20] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {unreadNotifications}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label="Open profile"
            className={`w-10 h-10 rounded-2xl qp-soft-shadow flex items-center justify-center transition-colors shrink-0 ${
              activeTab === 'profile'
                ? 'bg-[#1F1815] text-white'
                : 'bg-white text-[#1F1815] hover:bg-[#FFF9F3]'
            }`}
          >
            <User className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#E84B20] hover:bg-[#CC3D16] text-white font-semibold text-[14px] shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="tabular-nums">
              {cartCount > 0 ? `Cart (${cartCount}) · ₹${cartTotal}` : 'Cart'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
