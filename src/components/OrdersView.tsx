import React from 'react';
import { CheckCircle2, MapPin, RotateCcw, Truck } from 'lucide-react';
import { OrderRecord, OrderStatus } from '../types/food';
import { getCartItemLineTotal } from '../utils/pricing';

interface OrdersViewProps {
  orders: OrderRecord[];
  onAdvanceStatus: (orderId: string) => void;
  onSelectOrder?: (orderId: string) => void;
  onReorder: (order: OrderRecord) => void;
  onBrowseMenu: () => void;
}

const STEPS: OrderStatus[] = ['Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];

export const OrdersView: React.FC<OrdersViewProps> = ({
  orders,
  onAdvanceStatus,
  onSelectOrder,
  onReorder,
  onBrowseMenu,
}) => {
  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-extrabold text-[22px] sm:text-[26px] text-[#1F1815]">
            Your Orders
          </h2>
          <p className="text-[13px] text-[#786860]">
            Track live deliveries and reorder your favorites across Berhampur.
          </p>
        </div>

        <button
          type="button"
          onClick={onBrowseMenu}
          className="px-4 py-2 rounded-full bg-white qp-soft-shadow text-[13px] font-semibold text-[#E84B20] hover:bg-[#FFF9F3]"
        >
          Order More Food
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-[26px] p-10 text-center qp-card-shadow">
          <p className="font-display font-bold text-[18px] text-[#1F1815]">No orders yet</p>
          <p className="text-[13.5px] text-[#786860] mt-1">
            Place your first order from any Berhampur restaurant to track it here.
          </p>
          <button
            type="button"
            onClick={onBrowseMenu}
            className="mt-4 px-5 py-2.5 rounded-full bg-[#E84B20] text-white text-[13.5px] font-semibold"
          >
            Explore Restaurants
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {orders.map((order) => {
            const currentStepIdx = STEPS.indexOf(order.status);
            const isDelivered = order.status === 'Delivered';

            return (
              <article
                key={order.id}
                className="bg-white rounded-[24px] p-5 qp-card-shadow flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-extrabold text-[17px] text-[#1F1815] tabular-nums">
                          Order #{order.id}
                        </h3>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            isDelivered
                              ? 'bg-[#EAF7EE] text-[#1B8A3C]'
                              : 'bg-[#FFF0E6] text-[#E84B20]'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#786860] mt-0.5">{order.createdAt}</p>
                    </div>

                    <div className="text-right tabular-nums">
                      <p className="font-display font-extrabold text-[18px] text-[#1F1815]">
                        ₹{order.total}
                      </p>
                      <p className="text-[11.5px] text-[#786860]">{order.paymentMethod}</p>
                    </div>
                  </div>

                  {/* Live Tracking Progress */}
                  <div className="bg-[#FFF8F1] rounded-2xl p-3.5 space-y-3">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F1815]">
                        {isDelivered ? (
                          <CheckCircle2 className="w-4 h-4 text-[#1B8A3C]" />
                        ) : (
                          <Truck className="w-4 h-4 text-[#E84B20]" />
                        )}
                        {isDelivered
                          ? 'Delivered safely'
                          : `Arriving in ${order.etaMinutes} mins`}
                      </span>
                      {!isDelivered && (
                        <button
                          type="button"
                          onClick={() => onAdvanceStatus(order.id)}
                          className="text-[11.5px] font-bold text-[#E84B20] hover:underline"
                        >
                          Refresh Status
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-4 gap-1.5">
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
                              className={`text-[10px] leading-tight truncate ${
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

                  {/* Items List (including add-ons in line total) */}
                  <div className="space-y-1.5 pt-1">
                    {order.items.map((entry) => (
                      <div
                        key={entry.key}
                        className="flex items-center justify-between text-[13px] text-[#3B302B] tabular-nums"
                      >
                        <span className="truncate pr-2">
                          <strong className="font-semibold">{entry.quantity}×</strong>{' '}
                          {entry.item.name}
                          <span className="text-[#786860] text-[12px]">
                            {' '}
                            ({entry.item.restaurantName}
                            {entry.selectedAddOns.length > 0
                              ? ` · ${entry.selectedAddOns.map((a) => `+ ${a.name}`).join(', ')}`
                              : ''}
                            )
                          </span>
                        </span>
                        <span className="font-semibold shrink-0">
                          ₹{getCartItemLineTotal(entry)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Consistent Bill Breakdown */}
                  <div className="pt-2.5 border-t border-dashed border-[#EADBD0] space-y-1 text-[12px] text-[#5D5049] tabular-nums">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{order.subtotal}</span>
                    </div>
                    {order.discount > 0 && (
                      <div className="flex justify-between text-[#1B8A3C] font-semibold">
                        <span>Discount {order.promoCode ? `(${order.promoCode})` : ''}</span>
                        <span>-₹{order.discount}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Taxes (5% GST)</span>
                      <span>₹{order.taxes}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>{order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}</span>
                    </div>
                    <div className="flex justify-between font-display font-bold text-[13.5px] text-[#1F1815] pt-1">
                      <span>Total Paid</span>
                      <span>₹{order.total}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F4EAE0] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-[12px] text-[#786860] truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#E84B20] shrink-0" />
                    <span className="truncate">{order.address}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {onSelectOrder && (
                      <button
                        type="button"
                        onClick={() => onSelectOrder(order.id)}
                        className="px-3 py-1.5 rounded-full bg-[#FAF0E4] hover:bg-[#F3E2CE] text-[#1F1815] text-[12px] font-semibold transition-colors"
                      >
                        Receipt
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onReorder(order)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF4E8] hover:bg-[#FCE6D2] text-[#E84B20] text-[12.5px] font-bold transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reorder</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
