import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Phone,
  Receipt,
  User,
} from 'lucide-react';
import { OrderRecord } from '../types/food';
import { getCartItemLineTotal } from '../utils/pricing';
import { DishVisual } from './DishVisual';
import { OrderTrackingCard } from './OrderTrackingCard';

interface OrderConfirmationViewProps {
  order: OrderRecord;
  onAdvanceStatus: (orderId: string) => void;
  onViewOrderHistory: () => void;
  onContinueBrowsing: () => void;
}

export const OrderConfirmationView: React.FC<OrderConfirmationViewProps> = ({
  order,
  onAdvanceStatus,
  onViewOrderHistory,
  onContinueBrowsing,
}) => {
  const isDelivered = order.status === 'Delivered';

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-8">
      {/* Confirmation Banner Card */}
      <div className="bg-white rounded-[26px] p-5 sm:p-7 border border-[#EBEBEF] qp-card-shadow text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#EAF7EE] text-[#1B8A3C] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#FFF3EE] text-[#F25B24] text-[11px] font-bold uppercase tracking-wider">
            Demo Order Confirmed
          </span>
          <h2 className="font-display font-extrabold text-[24px] sm:text-[28px] text-[#141416] mt-2 tabular-nums">
            Thank you, {order.customerName}! Order #{order.id}
          </h2>
          <p className="text-[13.5px] text-[#71717A] mt-1">
            {isDelivered
              ? 'Your platter has been delivered.'
              : `Current stage: ${order.status} · Estimated arrival in ${order.etaMinutes} mins`}
          </p>
        </div>

        {/* Synchronized 6-Stage Tracking + Simulated Rider + Map Route */}
        <OrderTrackingCard order={order} onAdvanceStatus={onAdvanceStatus} />
      </div>

      {/* Receipt & Itemized Breakdown */}
      <div className="bg-white rounded-[26px] p-5 sm:p-6 border border-[#EBEBEF] qp-card-shadow space-y-4">
        <div className="flex items-center justify-between border-b border-[#EBEBEF] pb-3">
          <div className="flex items-center gap-2">
            <Receipt className="w-4.5 h-4.5 text-[#F25B24]" />
            <h3 className="font-display font-bold text-[17px] text-[#141416]">
              Order Summary
            </h3>
          </div>
          <span className="text-[12px] text-[#71717A] tabular-nums">{order.createdAt}</span>
        </div>

        <div className="space-y-3">
          {order.items.map((entry) => (
            <div key={entry.key} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F4F4F6] shrink-0">
                  <DishVisual
                    visual={entry.item.visual}
                    alt={entry.item.name}
                    roundedClass="rounded-xl"
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[14px] text-[#141416] truncate">
                    {entry.quantity}× {entry.item.name}
                  </p>
                  <p className="text-[11.5px] text-[#71717A] truncate">
                    {entry.item.restaurantName}
                    {entry.spiceLevel ? ` · ${entry.spiceLevel} Spice` : ''}
                    {entry.selectedAddOns.length > 0
                      ? ` · ${entry.selectedAddOns.map((a) => `+ ${a.name}`).join(', ')}`
                      : ''}
                  </p>
                </div>
              </div>

              <span className="font-display font-bold text-[14px] text-[#141416] tabular-nums shrink-0">
                ₹{getCartItemLineTotal(entry)}
              </span>
            </div>
          ))}
        </div>

        {/* Exact Billing Breakdown matching Cart & History */}
        <div className="pt-3 border-t border-[#EBEBEF] space-y-1.5 text-[13px] tabular-nums">
          <div className="flex justify-between text-[#52525B]">
            <span>Item Subtotal</span>
            <span>₹{order.subtotal}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[#1B8A3C] font-semibold">
              <span>Promo Savings {order.promoCode ? `(${order.promoCode})` : ''}</span>
              <span>-₹{order.discount}</span>
            </div>
          )}
          <div className="flex justify-between text-[#52525B]">
            <span>Taxes & Charges (5% GST)</span>
            <span>₹{order.taxes}</span>
          </div>
          <div className="flex justify-between text-[#52525B]">
            <span>Platform Fee</span>
            <span>₹{order.platformFee}</span>
          </div>
          <div className="flex justify-between text-[#52525B]">
            <span>Delivery Fee</span>
            <span className={order.deliveryFee === 0 ? 'text-[#1B8A3C] font-semibold' : ''}>
              {order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}
            </span>
          </div>
          <div className="flex justify-between text-[17px] font-display font-extrabold text-[#141416] pt-2 border-t border-[#EBEBEF]">
            <span>Order Total</span>
            <span>₹{order.total}</span>
          </div>
        </div>

        {/* Delivery & Customer Metadata */}
        <div className="pt-3 border-t border-[#EBEBEF] grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px] text-[#52525B]">
          <div className="flex items-start gap-2">
            <User className="w-4 h-4 text-[#F25B24] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#141416]">Customer</p>
              <p className="tabular-nums">
                {order.customerName} · <Phone className="w-3 h-3 inline text-[#71717A]" />{' '}
                {order.customerPhone}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CreditCard className="w-4 h-4 text-[#F25B24] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#141416]">Payment Method</p>
              <p>{order.paymentMethod} (Demo)</p>
            </div>
          </div>
          <div className="flex items-start gap-2 sm:col-span-2">
            <MapPin className="w-4 h-4 text-[#F25B24] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#141416]">Delivery Address</p>
              <p>{order.address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={onViewOrderHistory}
          className="flex-1 h-12 rounded-full bg-[#F25B24] hover:bg-[#D94814] text-white font-bold text-[14.5px] shadow-md inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Clock className="w-4 h-4" />
          <span>View Order History</span>
        </button>

        <button
          type="button"
          onClick={onContinueBrowsing}
          className="flex-1 h-12 rounded-full bg-white border border-[#EBEBEF] hover:bg-[#F8F8FA] text-[#141416] font-bold text-[14.5px] qp-soft-shadow inline-flex items-center justify-center gap-2 transition-colors"
        >
          <span>Continue Browsing</span>
          <ArrowRight className="w-4 h-4 text-[#F25B24]" />
        </button>
      </div>
    </div>
  );
};
