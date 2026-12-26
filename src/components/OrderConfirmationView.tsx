import React from 'react';
import { ArrowRight, CheckCircle2, Clock, CreditCard, MapPin, Receipt, Truck } from 'lucide-react';
import { OrderRecord, OrderStatus } from '../types/food';
import { getCartItemLineTotal } from '../utils/pricing';
import { DishVisual } from './DishVisual';

interface OrderConfirmationViewProps {
  order: OrderRecord;
  onAdvanceStatus: (orderId: string) => void;
  onViewOrderHistory: () => void;
  onContinueBrowsing: () => void;
}

const STEPS: OrderStatus[] = ['Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];

export const OrderConfirmationView: React.FC<OrderConfirmationViewProps> = ({
  order,
  onAdvanceStatus,
  onViewOrderHistory,
  onContinueBrowsing,
}) => {
  const currentStepIdx = STEPS.indexOf(order.status);
  const isDelivered = order.status === 'Delivered';

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-8">
      {/* Confirmation Banner Card */}
      <div className="bg-white rounded-[26px] p-5 sm:p-7 qp-card-shadow text-center space-y-3">
        <div className="w-14 h-14 rounded-full bg-[#EAF7EE] text-[#1B8A3C] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#FFF4E8] text-[#E84B20] text-[11px] font-bold uppercase tracking-wider">
            Order Placed
          </span>
          <h2 className="font-display font-extrabold text-[24px] sm:text-[28px] text-[#1F1815] mt-2">
            Thank you! Order #{order.id}
          </h2>
          <p className="text-[13.5px] text-[#786860] mt-1">
            {isDelivered
              ? 'Your platter has been delivered.'
              : `Confirmed and sent to our partner kitchen · Estimated arrival in ${order.etaMinutes} mins`}
          </p>
        </div>

        {/* Synchronized Status Tracker */}
        <div className="bg-[#FFF8F1] rounded-2xl p-4 text-left space-y-3 mt-4">
          <div className="flex items-center justify-between text-[13px]">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#1F1815]">
              {isDelivered ? (
                <CheckCircle2 className="w-4 h-4 text-[#1B8A3C]" />
              ) : (
                <Truck className="w-4 h-4 text-[#E84B20]" />
              )}
              <span>Status: {order.status}</span>
            </span>

            {!isDelivered && (
              <button
                type="button"
                onClick={() => onAdvanceStatus(order.id)}
                className="text-[12px] font-bold text-[#E84B20] hover:underline"
              >
                Update Status
              </button>
            )}
          </div>

          <div className="grid grid-cols-4 gap-2">
            {STEPS.map((step, idx) => {
              const completed = idx <= currentStepIdx;
              return (
                <div key={step} className="space-y-1">
                  <div
                    className={`h-1.5 rounded-full transition-colors ${
                      completed ? 'bg-[#E84B20]' : 'bg-[#EADBD0]'
                    }`}
                  />
                  <p
                    className={`text-[10.5px] leading-tight truncate ${
                      completed ? 'font-bold text-[#1F1815]' : 'text-[#8E7E76]'
                    }`}
                  >
                    {step}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Receipt & Itemized Breakdown */}
      <div className="bg-white rounded-[26px] p-5 sm:p-6 qp-card-shadow space-y-4">
        <div className="flex items-center justify-between border-b border-[#F4EAE0] pb-3">
          <div className="flex items-center gap-2">
            <Receipt className="w-4.5 h-4.5 text-[#E84B20]" />
            <h3 className="font-display font-bold text-[17px] text-[#1F1815]">
              Order Summary
            </h3>
          </div>
          <span className="text-[12px] text-[#786860] tabular-nums">{order.createdAt}</span>
        </div>

        <div className="space-y-3">
          {order.items.map((entry) => (
            <div key={entry.key} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#FAF6F2] shrink-0">
                  <DishVisual
                    visual={entry.item.visual}
                    alt={entry.item.name}
                    roundedClass="rounded-xl"
                    className="w-full h-full"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[14px] text-[#1F1815] truncate">
                    {entry.quantity}× {entry.item.name}
                  </p>
                  <p className="text-[11.5px] text-[#786860] truncate">
                    {entry.item.restaurantName}
                    {entry.spiceLevel ? ` · ${entry.spiceLevel} Spice` : ''}
                    {entry.selectedAddOns.length > 0
                      ? ` · ${entry.selectedAddOns.map((a) => `+ ${a.name}`).join(', ')}`
                      : ''}
                  </p>
                </div>
              </div>

              <span className="font-display font-bold text-[14px] text-[#1F1815] tabular-nums shrink-0">
                ₹{getCartItemLineTotal(entry)}
              </span>
            </div>
          ))}
        </div>

        {/* Exact Billing Breakdown */}
        <div className="pt-3 border-t border-[#F4EAE0] space-y-1.5 text-[13px] tabular-nums">
          <div className="flex justify-between text-[#5D5049]">
            <span>Item Subtotal</span>
            <span>₹{order.subtotal}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-[#1B8A3C] font-semibold">
              <span>Promo Savings {order.promoCode ? `(${order.promoCode})` : ''}</span>
              <span>-₹{order.discount}</span>
            </div>
          )}
          <div className="flex justify-between text-[#5D5049]">
            <span>Taxes & Charges (5% GST)</span>
            <span>₹{order.taxes}</span>
          </div>
          <div className="flex justify-between text-[#5D5049]">
            <span>Delivery Fee</span>
            <span className={order.deliveryFee === 0 ? 'text-[#1B8A3C] font-semibold' : ''}>
              {order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}
            </span>
          </div>
          <div className="flex justify-between text-[17px] font-display font-extrabold text-[#1F1815] pt-2 border-t border-[#F4EAE0]">
            <span>Order Total</span>
            <span>₹{order.total}</span>
          </div>
        </div>

        {/* Delivery & Payment Metadata */}
        <div className="pt-3 border-t border-[#F4EAE0] grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px] text-[#5D5049]">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#E84B20] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#1F1815]">Delivery Address</p>
              <p>{order.address}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <CreditCard className="w-4 h-4 text-[#E84B20] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#1F1815]">Payment Method</p>
              <p>{order.paymentMethod}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={onViewOrderHistory}
          className="flex-1 h-12 rounded-full bg-[#E84B20] hover:bg-[#CC3D16] text-white font-bold text-[14.5px] shadow-md inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Clock className="w-4 h-4" />
          <span>View Order History</span>
        </button>

        <button
          type="button"
          onClick={onContinueBrowsing}
          className="flex-1 h-12 rounded-full bg-white hover:bg-[#FFF9F3] text-[#1F1815] font-bold text-[14.5px] qp-soft-shadow inline-flex items-center justify-center gap-2 transition-colors"
        >
          <span>Continue Browsing</span>
          <ArrowRight className="w-4 h-4 text-[#E84B20]" />
        </button>
      </div>
    </div>
  );
};
