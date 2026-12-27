import React from 'react';
import { MapPin, RotateCcw } from 'lucide-react';
import { OrderRecord } from '../types/food';
import { getCartItemLineTotal } from '../utils/pricing';
import { OrderTrackingCard } from './OrderTrackingCard';

interface OrdersViewProps {
  orders: OrderRecord[];
  onAdvanceStatus: (orderId: string) => void;
  onSelectOrder?: (orderId: string) => void;
  onReorder: (order: OrderRecord) => void;
  onBrowseMenu: () => void;
}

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
          <h2 className="font-display font-extrabold text-[22px] sm:text-[26px] text-[#141416]">
            Your Orders
          </h2>
          <p className="text-[13px] text-[#71717A]">
            Track simulated 6-stage deliveries and reorder your favorites across Berhampur.
          </p>
        </div>

        <button
          type="button"
          onClick={onBrowseMenu}
          className="px-4 py-2 rounded-full bg-white border border-[#EBEBEF] qp-soft-shadow text-[13px] font-semibold text-[#F25B24] hover:bg-[#FFF3EE]"
        >
          Order More Food
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-[26px] p-10 text-center border border-[#EBEBEF] qp-card-shadow">
          <p className="font-display font-bold text-[18px] text-[#141416]">No orders yet</p>
          <p className="text-[13.5px] text-[#71717A] mt-1">
            Place your first demo order from any Berhampur restaurant to track it here.
          </p>
          <button
            type="button"
            onClick={onBrowseMenu}
            className="mt-4 px-5 py-2.5 rounded-full bg-[#F25B24] text-white text-[13.5px] font-semibold"
          >
            Explore Restaurants
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {orders.map((order) => {
            const isDelivered = order.status === 'Delivered';

            return (
              <article
                key={order.id}
                className="bg-white rounded-[24px] p-5 border border-[#EBEBEF] qp-card-shadow flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-extrabold text-[17px] text-[#141416] tabular-nums">
                          Order #{order.id}
                        </h3>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            isDelivered
                              ? 'bg-[#EAF7EE] text-[#1B8A3C]'
                              : 'bg-[#FFF3EE] text-[#F25B24]'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#71717A] mt-0.5">
                        {order.createdAt} · {order.customerName}
                      </p>
                    </div>

                    <div className="text-right tabular-nums">
                      <p className="font-display font-extrabold text-[18px] text-[#141416]">
                        ₹{order.total}
                      </p>
                      <p className="text-[11.5px] text-[#71717A]">{order.paymentMethod}</p>
                    </div>
                  </div>

                  {/* Synchronized 6-Stage Tracking + Simulated Map + Rider */}
                  <OrderTrackingCard
                    order={order}
                    onAdvanceStatus={onAdvanceStatus}
                    compact
                  />

                  {/* Items List */}
                  <div className="space-y-1.5 pt-1">
                    {order.items.map((entry) => (
                      <div
                        key={entry.key}
                        className="flex items-center justify-between text-[13px] text-[#3F3F46] tabular-nums"
                      >
                        <span className="truncate pr-2">
                          <strong className="font-semibold text-[#141416]">{entry.quantity}×</strong>{' '}
                          {entry.item.name}
                          <span className="text-[#71717A] text-[12px]">
                            {' '}
                            ({entry.item.restaurantName}
                            {entry.selectedAddOns.length > 0
                              ? ` · ${entry.selectedAddOns.map((a) => `+ ${a.name}`).join(', ')}`
                              : ''}
                            )
                          </span>
                        </span>
                        <span className="font-semibold text-[#141416] shrink-0">
                          ₹{getCartItemLineTotal(entry)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Exact Synchronized Bill Breakdown */}
                  <div className="pt-2.5 border-t border-dashed border-[#E4E4EA] space-y-1 text-[12px] text-[#52525B] tabular-nums">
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
                      <span>Platform Fee</span>
                      <span>₹{order.platformFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>{order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}</span>
                    </div>
                    <div className="flex justify-between font-display font-bold text-[13.5px] text-[#141416] pt-1">
                      <span>Total Paid</span>
                      <span>₹{order.total}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#EBEBEF] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-[12px] text-[#71717A] truncate">
                    <MapPin className="w-3.5 h-3.5 text-[#F25B24] shrink-0" />
                    <span className="truncate">{order.address}</span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {onSelectOrder && (
                      <button
                        type="button"
                        onClick={() => onSelectOrder(order.id)}
                        className="px-3 py-1.5 rounded-full bg-[#F3F3F6] hover:bg-[#EAEAEF] text-[#141416] text-[12px] font-semibold transition-colors"
                      >
                        Receipt
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onReorder(order)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF3EE] hover:bg-[#FFE4D9] text-[#F25B24] text-[12.5px] font-bold transition-colors"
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
