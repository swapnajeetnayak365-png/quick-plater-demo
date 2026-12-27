import React from 'react';
import {
  Bike,
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  PackageCheck,
  Receipt,
  Sparkles,
  Star,
  Store,
  UserCheck,
} from 'lucide-react';
import { ORDER_STAGES, OrderRecord, OrderStatus } from '../types/food';

interface OrderTrackingCardProps {
  order: OrderRecord;
  onAdvanceStatus: (orderId: string) => void;
  compact?: boolean;
}

const STAGE_META: Record<
  OrderStatus,
  { shortLabel: string; description: string; icon: React.ReactNode }
> = {
  'Order placed': {
    shortLabel: 'Placed',
    description: 'Order received and awaiting kitchen confirmation.',
    icon: <Receipt className="w-3.5 h-3.5" />,
  },
  'Restaurant accepted': {
    shortLabel: 'Accepted',
    description: 'Partner kitchen accepted your platter order.',
    icon: <Store className="w-3.5 h-3.5" />,
  },
  'Preparing food': {
    shortLabel: 'Preparing',
    description: 'Chefs are freshly preparing and packing your dishes.',
    icon: <ChefHat className="w-3.5 h-3.5" />,
  },
  'Rider assigned': {
    shortLabel: 'Rider',
    description: 'Delivery partner assigned and heading to the kitchen.',
    icon: <UserCheck className="w-3.5 h-3.5" />,
  },
  'Picked up': {
    shortLabel: 'Picked up',
    description: 'Rider has picked up your platter and is en route.',
    icon: <Bike className="w-3.5 h-3.5" />,
  },
  Delivered: {
    shortLabel: 'Delivered',
    description: 'Platter handed over safely. Enjoy your meal!',
    icon: <PackageCheck className="w-3.5 h-3.5" />,
  },
};

export const OrderTrackingCard: React.FC<OrderTrackingCardProps> = ({
  order,
  onAdvanceStatus,
  compact = false,
}) => {
  const currentIdx = Math.max(0, ORDER_STAGES.indexOf(order.status));
  const isDelivered = order.status === 'Delivered';
  const riderAssigned = currentIdx >= ORDER_STAGES.indexOf('Rider assigned');
  const kitchenNames = Array.from(
    new Set(order.items.map((entry) => entry.item.restaurantName)),
  ).join(', ');

  const routeProgress = [12, 24, 38, 52, 76, 94][currentIdx] ?? 12;

  return (
    <div className="bg-[#F8F8FA] border border-[#E7E7EE] rounded-[22px] p-4 space-y-4 text-left">
      {/* Top Status & Simulated Tracking Notice */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#141416]">
              {isDelivered ? (
                <CheckCircle2 className="w-4 h-4 text-[#1B8A3C]" />
              ) : (
                <Clock className="w-4 h-4 text-[#F25B24]" />
              )}
              <span>
                {isDelivered
                  ? 'Delivered safely'
                  : `Est. arrival in ${order.etaMinutes} mins`}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#E7E7EE] text-[10px] font-bold text-[#71717A]">
              <Sparkles className="w-2.5 h-2.5 text-[#F25B24]" />
              Simulated Demo Tracking
            </span>
          </div>
          <p className="text-[12px] text-[#71717A]">
            {STAGE_META[order.status].description}
          </p>
        </div>

        {!isDelivered && (
          <button
            type="button"
            onClick={() => onAdvanceStatus(order.id)}
            className="px-3 py-1.5 rounded-full bg-white hover:bg-[#FFF3EE] border border-[#F25B24]/30 text-[11.5px] font-bold text-[#F25B24] shadow-xs transition-colors whitespace-nowrap"
          >
            Simulate Next Stage
          </button>
        )}
      </div>

      {/* 6-Stage Progress Timeline */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {ORDER_STAGES.map((stage, idx) => {
          const completed = idx <= currentIdx;
          const isCurrent = idx === currentIdx;
          const meta = STAGE_META[stage];

          return (
            <div key={stage} className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    completed
                      ? isDelivered && idx === ORDER_STAGES.length - 1
                        ? 'bg-[#1B8A3C] text-white'
                        : 'bg-[#F25B24] text-white'
                      : 'bg-[#E6E6EC] text-[#71717A]'
                  } ${isCurrent && !isDelivered ? 'ring-3 ring-[#F25B24]/25' : ''}`}
                >
                  {meta.icon}
                </span>
                <div
                  className={`h-1 flex-1 rounded-full ${
                    idx < currentIdx
                      ? 'bg-[#F25B24]'
                      : isCurrent
                        ? 'bg-[#F25B24]/45'
                        : 'bg-[#E2E2E8]'
                  }`}
                />
              </div>
              <p
                className={`text-[10.5px] leading-tight ${
                  completed ? 'font-bold text-[#141416]' : 'font-medium text-[#71717A]'
                }`}
              >
                {compact ? meta.shortLabel : stage}
              </p>
            </div>
          );
        })}
      </div>

      {/* Map-Style Route Tracker (Simulated) */}
      <div className="relative rounded-2xl overflow-hidden bg-white border border-[#E7E7EE] p-3">
        <div className="flex items-center justify-between text-[11px] font-semibold text-[#71717A] mb-2">
          <span className="truncate max-w-[48%]">{kitchenNames || 'Partner Kitchen'}</span>
          <span className="truncate max-w-[48%] text-right">{order.address}</span>
        </div>

        <div className="relative h-14 rounded-xl bg-[#F3F2F6] overflow-hidden flex items-center px-3">
          <svg
            viewBox="0 0 200 40"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0 20 L200 20" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M45 0 L52 40" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M108 0 L102 40" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M162 0 L168 40" stroke="#FFFFFF" strokeWidth="4" />
            <path
              d="M 16 20 Q 65 8, 102 20 T 184 20"
              stroke="#DCDCE4"
              strokeWidth="2.5"
              strokeDasharray="4 3"
              fill="none"
            />
            <path
              d="M 16 20 Q 65 8, 102 20 T 184 20"
              stroke="#F25B24"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              pathLength={100}
              strokeDasharray={`${routeProgress} 100`}
            />
          </svg>

          <span
            title="Kitchen"
            className="relative z-10 w-7 h-7 rounded-full bg-white border-2 border-[#F25B24] text-[#F25B24] flex items-center justify-center shadow-xs shrink-0"
          >
            <Store className="w-3.5 h-3.5" />
          </span>

          <div
            style={{ left: `${Math.min(88, Math.max(14, routeProgress))}%` }}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-500"
          >
            <span className="w-8 h-8 rounded-full bg-[#F25B24] text-white border-2 border-white shadow-md flex items-center justify-center">
              <Bike className="w-4 h-4" />
            </span>
          </div>

          <span
            title="Delivery Address"
            className={`relative z-10 ml-auto w-7 h-7 rounded-full border-2 flex items-center justify-center shadow-xs shrink-0 ${
              isDelivered
                ? 'bg-[#1B8A3C] border-white text-white'
                : 'bg-white border-[#141416] text-[#141416]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Simulated Rider Details */}
      <div className="bg-white rounded-2xl border border-[#E7E7EE] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-9 h-9 rounded-full bg-[#FFF3EE] text-[#F25B24] flex items-center justify-center shrink-0">
            <Bike className="w-4.5 h-4.5" />
          </span>
          <div className="min-w-0">
            {riderAssigned ? (
              <>
                <p className="text-[13px] font-bold text-[#141416] truncate">
                  {order.rider.name}{' '}
                  <span className="text-[11.5px] font-semibold text-[#71717A]">
                    · {order.rider.vehicle}
                  </span>
                </p>
                <p className="text-[11px] text-[#71717A] truncate tabular-nums">
                  {order.rider.plateNumber} · {order.rider.phoneLabel}
                </p>
              </>
            ) : (
              <>
                <p className="text-[13px] font-bold text-[#141416] truncate">
                  Assigning delivery partner
                </p>
                <p className="text-[11px] text-[#71717A] truncate">
                  Nearest Berhampur rider will be matched once kitchen packs your food
                </p>
              </>
            )}
          </div>
        </div>

        {riderAssigned && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8F8FA] text-[11.5px] font-bold text-[#141416] tabular-nums shrink-0">
            <Star className="w-3 h-3 fill-[#F25B24] text-[#F25B24]" />
            {order.rider.rating.toFixed(1)}
          </span>
        )}
      </div>
    </div>
  );
};
