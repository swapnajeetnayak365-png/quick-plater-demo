import React from 'react';
import { ClipboardList, Home, Search, ShoppingBag, User } from 'lucide-react';
import { NavTab } from '../types/food';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  activeOrdersCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  activeOrdersCount,
}) => {
  const tabs: { id: NavTab; label: string; icon: (active: boolean) => React.ReactNode }[] = [
    {
      id: 'home',
      label: 'Home',
      icon: (active) => (
        <Home className={`w-5 h-5 ${active ? 'fill-[#F25B24]/15 text-[#F25B24]' : ''}`} />
      ),
    },
    {
      id: 'pickup',
      label: 'Pickup',
      icon: (active) => (
        <ShoppingBag className={`w-5 h-5 ${active ? 'fill-[#F25B24]/15 text-[#F25B24]' : ''}`} />
      ),
    },
    {
      id: 'search',
      label: 'Search',
      icon: (active) => (
        <Search className={`w-5 h-5 ${active ? 'text-[#F25B24] stroke-[2.4]' : ''}`} />
      ),
    },
    {
      id: 'orders',
      label: 'Orders',
      icon: (active) => (
        <span className="relative inline-flex">
          <ClipboardList className={`w-5 h-5 ${active ? 'text-[#F25B24]' : ''}`} />
          {activeOrdersCount > 0 && (
            <span className="absolute -top-1 -right-1.5 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#F25B24] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
              {activeOrdersCount}
            </span>
          )}
        </span>
      ),
    },
    {
      id: 'account',
      label: 'Account',
      icon: (active) => (
        <User className={`w-5 h-5 ${active ? 'fill-[#F25B24]/15 text-[#F25B24]' : ''}`} />
      ),
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white qp-bottom-nav-shadow border-t border-[#EBEBEF]"
    >
      <div className="grid grid-cols-5 items-center h-[62px] px-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1 transition-colors ${
                isActive ? 'text-[#F25B24]' : 'text-[#71717A]'
              }`}
            >
              {tab.icon(isActive)}
              <span className="text-[10.5px] font-semibold leading-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
