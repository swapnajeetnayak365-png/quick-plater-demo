import React from 'react';
import { Bell, Check, MapPin, X } from 'lucide-react';
import { BERHAMPUR_AREAS } from '../data/catalog';
import { AppNotification } from '../types/food';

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
        className="w-full max-w-sm bg-white rounded-[24px] shadow-2xl overflow-hidden mt-12 sm:mt-14 border border-[#EBEBEF]"
      >
        <div className="px-5 py-4 border-b border-[#EBEBEF] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4.5 h-4.5 text-[#F25B24]" />
            <h3 className="font-display font-bold text-[16px] text-[#141416]">Updates</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-[12px] font-semibold text-[#F25B24] hover:underline"
            >
              Mark all read
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
              className="w-8 h-8 rounded-full bg-[#F3F3F6] text-[#141416] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="divide-y divide-[#F0F0F4] max-h-[65vh] overflow-y-auto">
          {notifications.map((notif) => (
            <button
              key={notif.id}
              type="button"
              onClick={() => {
                onSelectNotification(notif);
                onClose();
              }}
              className={`w-full text-left px-5 py-3.5 transition-colors hover:bg-[#F8F8FA] ${
                notif.unread ? 'bg-[#FFF5F1]' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-display font-bold text-[13.5px] text-[#141416]">
                  {notif.title}
                </p>
                <span className="text-[11px] text-[#71717A] shrink-0">{notif.time}</span>
              </div>
              <p className="text-[12.5px] text-[#52525B] mt-0.5 leading-snug">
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
        className="w-full sm:max-w-md bg-white rounded-t-[28px] sm:rounded-[28px] p-5 shadow-2xl space-y-4 border border-[#EBEBEF]"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-extrabold text-[18px] text-[#141416]">
              Select Delivery Area
            </h3>
            <p className="text-[12.5px] text-[#71717A]">Berhampur, Odisha</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location picker"
            className="w-8 h-8 rounded-full bg-[#F3F3F6] text-[#141416] flex items-center justify-center"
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
                    ? 'border-[#F25B24] bg-[#FFF5F1] text-[#141416]'
                    : 'border-[#EBEBEF] hover:bg-[#F8F8FA] text-[#52525B]'
                }`}
              >
                <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold">
                  <MapPin className="w-4 h-4 text-[#F25B24]" />
                  {area}
                </span>
                {active && <Check className="w-4 h-4 text-[#F25B24]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
