import React from 'react';
import { Bell, Check, ClipboardList, Home, LayoutGrid, MapPin, Tag, User, X } from 'lucide-react';
import { BERHAMPUR_AREAS } from '../data/catalog';
import { AppNotification, NavTab } from '../types/food';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  selectedArea: string;
  onOpenAreaPicker: () => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  selectedArea,
  onOpenAreaPicker,
}) => {
  if (!isOpen) return null;

  const links: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-4.5 h-4.5" /> },
    { id: 'menu', label: 'All Restaurants & Menu', icon: <LayoutGrid className="w-4.5 h-4.5" /> },
    { id: 'orders', label: 'Orders & Tracking', icon: <ClipboardList className="w-4.5 h-4.5" /> },
    { id: 'offers', label: 'Deals & Promo Codes', icon: <Tag className="w-4.5 h-4.5" /> },
    { id: 'profile', label: 'Profile & Saved Places', icon: <User className="w-4.5 h-4.5" /> },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-72 max-w-[82vw] bg-[#FFF4E8] h-full p-5 flex flex-col justify-between shadow-2xl"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display font-extrabold text-[18px] text-[#1F1815]">
                QUICK PLATTER
              </p>
              <p className="text-[11.5px] text-[#E84B20] font-semibold">
                Good Food. Right Around You.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-9 h-9 rounded-full bg-white text-[#1F1815] flex items-center justify-center qp-soft-shadow"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAreaPicker();
            }}
            className="w-full flex items-center gap-2.5 p-3 rounded-2xl bg-white qp-soft-shadow text-left"
          >
            <MapPin className="w-4.5 h-4.5 text-[#E84B20] shrink-0" />
            <div className="min-w-0">
              <p className="text-[10.5px] text-[#786860] font-semibold uppercase tracking-wide">
                Delivering in
              </p>
              <p className="text-[13px] font-bold text-[#1F1815] truncate">{selectedArea}</p>
            </div>
          </button>

          <nav className="space-y-1.5">
            {links.map((link) => {
              const active = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(link.id);
                    onClose();
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-[14px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#E84B20] text-white shadow-sm'
                      : 'text-[#1F1815] hover:bg-white'
                  }`}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-[#EADBD0] text-[12px] text-[#786860]">
          <p className="font-semibold text-[#1F1815]">Berhampur, Odisha</p>
          <p className="mt-0.5">8 partner kitchens · Daily 8 AM – 11:30 PM</p>
        </div>
      </aside>
    </div>
  );
};

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  onMarkAllRead: () => void;
  onSelectNotification: (notif: AppNotification) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onSelectNotification,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center sm:justify-end bg-black/40 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Notifications"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm bg-white rounded-[26px] shadow-2xl overflow-hidden mt-12 sm:mt-14"
      >
        <div className="px-5 py-4 border-b border-[#F4EAE0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4.5 h-4.5 text-[#E84B20]" />
            <h3 className="font-display font-bold text-[16px] text-[#1F1815]">Updates</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-[12px] font-semibold text-[#E84B20] hover:underline"
            >
              Mark all read
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
              className="w-8 h-8 rounded-full bg-[#FFF4E8] text-[#1F1815] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="divide-y divide-[#F6ECE2] max-h-[65vh] overflow-y-auto">
          {notifications.map((notif) => (
            <button
              key={notif.id}
              type="button"
              onClick={() => {
                onSelectNotification(notif);
                onClose();
              }}
              className={`w-full text-left px-5 py-3.5 transition-colors hover:bg-[#FFF9F3] ${
                notif.unread ? 'bg-[#FFF4E8]/60' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-display font-bold text-[13.5px] text-[#1F1815]">
                  {notif.title}
                </p>
                <span className="text-[11px] text-[#8E7E76] shrink-0">{notif.time}</span>
              </div>
              <p className="text-[12.5px] text-[#5D5049] mt-0.5 leading-snug">
                {notif.message}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

interface AreaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedArea: string;
  onSelectArea: (area: string) => void;
}

export const AreaPickerModal: React.FC<AreaPickerModalProps> = ({
  isOpen,
  onClose,
  selectedArea,
  onSelectArea,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Choose Berhampur delivery location"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md bg-white rounded-t-[28px] sm:rounded-[28px] p-5 shadow-2xl space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-extrabold text-[18px] text-[#1F1815]">
              Select Delivery Area
            </h3>
            <p className="text-[12.5px] text-[#786860]">Berhampur, Odisha</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location picker"
            className="w-8 h-8 rounded-full bg-[#FFF4E8] text-[#1F1815] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          {BERHAMPUR_AREAS.map((area) => {
            const active = selectedArea === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => {
                  onSelectArea(area);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-left transition-colors ${
                  active
                    ? 'border-[#E84B20] bg-[#FFF4E8] text-[#1F1815]'
                    : 'border-[#F2E7DC] hover:bg-[#FAF6F2] text-[#4A3F3A]'
                }`}
              >
                <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold">
                  <MapPin className="w-4 h-4 text-[#E84B20]" />
                  {area}
                </span>
                {active && <Check className="w-4 h-4 text-[#E84B20]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
