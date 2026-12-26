import React from 'react';
import { ClipboardList, Home, LayoutGrid, Tag, User } from 'lucide-react';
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
  const leftTabs: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'menu', label: 'Menu', icon: <LayoutGrid className="w-5 h-5" /> },
  ];

  const rightTabs: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'offers', label: 'Offers', icon: <Tag className="w-5 h-5" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white rounded-t-[26px] qp-bottom-nav-shadow border-t border-[#F4EAE0]"
    >
      <div className="grid grid-cols-5 items-center h-[64px] px-2">
        {leftTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1 transition-colors ${
                isActive ? 'text-[#E84B20]' : 'text-[#786860]'
              }`}
            >
              {tab.icon}
              <span className="text-[10.5px] font-semibold leading-tight">{tab.label}</span>
            </button>
          );
        })}

        {/* Prominent Center Orders Button matching reference */}
        <button
          type="button"
          onClick={() => onSelectTab('orders')}
          className="flex flex-col items-center justify-center relative -mt-5"
        >
          <span
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 ${
              activeTab === 'orders'
                ? 'bg-[#CC3D16] text-white ring-4 ring-[#FFF4E8]'
                : 'bg-[#E84B20] text-white ring-4 ring-[#FFF4E8]'
            }`}
          >
            <ClipboardList className="w-5 h-5" />
            {activeOrdersCount > 0 && (
              <span className="absolute -top-0.5 right-3 min-w-[17px] h-[17px] px-1 rounded-full bg-[#1F1815] text-white text-[9.5px] font-bold flex items-center justify-center tabular-nums">
                {activeOrdersCount}
              </span>
            )}
          </span>
          <span
            className={`text-[10.5px] font-semibold mt-0.5 ${
              activeTab === 'orders' ? 'text-[#E84B20]' : 'text-[#786860]'
            }`}
          >
            Orders
          </span>
        </button>

        {rightTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1 transition-colors ${
                isActive ? 'text-[#E84B20]' : 'text-[#786860]'
              }`}
            >
              {tab.icon}
              <span className="text-[10.5px] font-semibold leading-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
