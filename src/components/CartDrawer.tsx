import React, { useEffect, useState } from 'react';
import { CheckCircle2, MapPin, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { PROMO_OFFERS } from '../data/catalog';
import { CartItem, OrderRecord } from '../types/food';
import {
  calculateOrderPricing,
  FREE_DELIVERY_THRESHOLD,
  getCartItemLineTotal,
} from '../utils/pricing';
import { DishVisual } from './DishVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  selectedArea: string;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  appliedPromoCode: string;
  onApplyPromoCode: (code: string) => void;
  isSubmitting: boolean;
  onPlaceOrder: (details: {
    address: string;
    paymentMethod: OrderRecord['paymentMethod'];
    promoCode?: string;
  }) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  selectedArea,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  appliedPromoCode,
  onApplyPromoCode,
  isSubmitting,
  onPlaceOrder,
}) => {
  const [promoInput, setPromoInput] = useState(appliedPromoCode);
  const [addressDetail, setAddressDetail] = useState(`Plot 14, Lane 3, ${selectedArea}`);
  const [addressTouched, setAddressTouched] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<OrderRecord['paymentMethod']>('UPI');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    setPromoInput(appliedPromoCode);
    setPromoError('');
  }, [appliedPromoCode]);

  useEffect(() => {
    if (!addressTouched) {
      setAddressDetail(`Plot 14, Lane 3, ${selectedArea}`);
    }
  }, [selectedArea, addressTouched]);

  if (!isOpen) return null;

  const pricing = calculateOrderPricing(items, PROMO_OFFERS, appliedPromoCode);
  const { itemCount, subtotal, discount, taxes, deliveryFee, total, appliedPromo } = pricing;

  const handleApplyPromo = (codeToApply: string) => {
    const cleaned = codeToApply.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromoCode('');
      setPromoError('');
      return;
    }
    const found = PROMO_OFFERS.find((p) => p.code === cleaned);
    if (!found) {
      setPromoError('Invalid code. Try BERHAMPUR30, QUICK50, or WOK20.');
      return;
    }
    if (subtotal < found.minOrder) {
      setPromoError(`Add ₹${found.minOrder - subtotal} more to unlock ${found.code}.`);
      return;
    }
    setPromoError('');
    setPromoInput(found.code);
    onApplyPromoCode(found.code);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your cart"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#FFF4E8] h-full flex flex-col shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-white border-b border-[#F2E7DC] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-[#FFF4E8] text-[#E84B20] flex items-center justify-center">
              <ShoppingBag className="w-4.5 h-4.5" />
            </span>
            <div>
              <h2 className="font-display font-extrabold text-[17px] text-[#1F1815]">
                Your Platter
              </h2>
              <p className="text-[11.5px] text-[#786860]">
                {itemCount} {itemCount === 1 ? 'item' : 'items'} · {selectedArea}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                disabled={isSubmitting}
                className="text-[12px] font-semibold text-[#786860] hover:text-[#B82914] px-2 py-1 disabled:opacity-50"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart"
              className="w-9 h-9 rounded-full bg-[#FFF4E8] text-[#1F1815] flex items-center justify-center hover:bg-[#FCE6D2]"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-white qp-card-shadow flex items-center justify-center text-[#E84B20] mb-4">
              <ShoppingBag className="w-9 h-9" />
            </div>
            <h3 className="font-display font-bold text-[18px] text-[#1F1815]">
              Your platter is empty
            </h3>
            <p className="text-[13.5px] text-[#786860] mt-1.5 max-w-xs">
              Explore biryani, crispy dosas, wood-fired pizzas, and desserts from Berhampur’s best kitchens.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#E84B20] hover:bg-[#CC3D16] text-white font-semibold text-[13.5px] shadow-sm"
            >
              Browse Dishes
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {/* Free Delivery Progress */}
              <div className="bg-white rounded-2xl p-3.5 qp-soft-shadow">
                <p className="text-[12.5px] font-semibold text-[#1F1815]">
                  {subtotal >= FREE_DELIVERY_THRESHOLD ? (
                    <span className="text-[#1B8A3C] inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Free delivery unlocked for Berhampur!
                    </span>
                  ) : (
                    <span>
                      Add{' '}
                      <strong className="text-[#E84B20] tabular-nums">
                        ₹{FREE_DELIVERY_THRESHOLD - subtotal}
                      </strong>{' '}
                      more for FREE delivery
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1.5 rounded-full bg-[#F5E7DA] overflow-hidden">
                  <div
                    className="h-full bg-[#E84B20] rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100))}%`,
                    }}
                  />
                </div>
              </div>

              {/* Cart Item Rows */}
              <div className="space-y-2.5">
                {items.map((entry) => {
                  const lineTotal = getCartItemLineTotal(entry);
                  return (
                    <div
                      key={entry.key}
                      className="bg-white rounded-2xl p-3 qp-soft-shadow flex items-center gap-3"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#FAF6F2] shrink-0">
                        <DishVisual
                          visual={entry.item.visual}
                          alt={entry.item.name}
                          roundedClass="rounded-xl"
                          className="w-full h-full"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold text-[#E84B20] truncate">
                          {entry.item.restaurantName}
                        </p>
                        <h4 className="font-display font-bold text-[14px] text-[#1F1815] truncate">
                          {entry.item.name}
                        </h4>
                        {(entry.spiceLevel || entry.selectedAddOns.length > 0) && (
                          <p className="text-[11px] text-[#786860] truncate">
                            {[
                              entry.spiceLevel ? `${entry.spiceLevel} Spice` : null,
                              ...entry.selectedAddOns.map((a) => `+ ${a.name} (₹${a.price})`),
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        )}
                        <p className="font-display font-extrabold text-[14px] text-[#1F1815] mt-1 tabular-nums">
                          ₹{lineTotal}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.key)}
                          disabled={isSubmitting}
                          aria-label={`Remove ${entry.item.name}`}
                          className="text-[#9A8A82] hover:text-[#B82914] disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <div className="flex items-center gap-1.5 bg-[#FFF4E8] rounded-full px-1.5 py-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.key, -1)}
                            disabled={isSubmitting}
                            aria-label="Decrease quantity"
                            className="w-6 h-6 rounded-full bg-white text-[#1F1815] flex items-center justify-center shadow-xs disabled:opacity-50"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-[12.5px] font-bold text-[#1F1815] tabular-nums min-w-[16px] text-center">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.key, 1)}
                            disabled={isSubmitting}
                            aria-label="Increase quantity"
                            className="w-6 h-6 rounded-full bg-[#E84B20] text-white flex items-center justify-center shadow-xs disabled:opacity-50"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Promo Code Box */}
              <div className="bg-white rounded-2xl p-3.5 qp-soft-shadow space-y-2.5">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#E84B20]" />
                  <span className="text-[13px] font-bold text-[#1F1815]">Apply Promo Code</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder="Enter BERHAMPUR30"
                    className="flex-1 h-10 px-3.5 rounded-xl bg-[#FFF4E8] text-[13px] font-semibold text-[#1F1815] placeholder:text-[#9A8A82] focus:outline-none focus:ring-2 focus:ring-[#E84B20]/40"
                  />
                  <button
                    type="button"
                    onClick={() => handleApplyPromo(promoInput)}
                    className="px-4 h-10 rounded-xl bg-[#1F1815] hover:bg-[#352A25] text-white text-[12.5px] font-semibold"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-[11.5px] text-[#B82914]">{promoError}</p>}
                {appliedPromo && discount > 0 && (
                  <div className="flex items-center justify-between text-[12px] font-semibold text-[#1B8A3C] tabular-nums">
                    <span>
                      {appliedPromo.code} applied · You save ₹{discount}!
                    </span>
                    <button
                      type="button"
                      onClick={() => handleApplyPromo('')}
                      className="text-[#786860] hover:text-[#B82914] underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {PROMO_OFFERS.map((offer) => (
                    <button
                      key={offer.id}
                      type="button"
                      onClick={() => handleApplyPromo(offer.code)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                        appliedPromo?.code === offer.code
                          ? 'bg-[#E84B20] text-white'
                          : 'bg-[#FFF4E8] text-[#5D5049] hover:bg-[#FCE6D2]'
                      }`}
                    >
                      {offer.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Address & Payment */}
              <div className="bg-white rounded-2xl p-3.5 qp-soft-shadow space-y-3">
                <div>
                  <label
                    htmlFor="qp-address"
                    className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#1F1815] mb-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#E84B20]" />
                    Delivery Address (Berhampur, Odisha)
                  </label>
                  <input
                    id="qp-address"
                    type="text"
                    value={addressDetail}
                    onChange={(e) => {
                      setAddressTouched(true);
                      setAddressDetail(e.target.value);
                    }}
                    className="w-full h-10 px-3.5 rounded-xl bg-[#FFF4E8] text-[13px] text-[#1F1815] focus:outline-none focus:ring-2 focus:ring-[#E84B20]/40"
                  />
                </div>

                <div>
                  <p className="text-[12.5px] font-bold text-[#1F1815] mb-1.5">Payment Method</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['UPI', 'Cash on Delivery', 'Card'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2 px-2 rounded-xl text-[11.5px] font-semibold transition-colors ${
                          paymentMethod === method
                            ? 'bg-[#E84B20] text-white'
                            : 'bg-[#FFF4E8] text-[#4A3F3A] hover:bg-[#FCE6D2]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bill Summary & Place Order CTA */}
            <div className="p-4 bg-white border-t border-[#F2E7DC] space-y-3">
              <div className="space-y-1.5 text-[13px] tabular-nums">
                <div className="flex justify-between text-[#5D5049]">
                  <span>Item Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#1B8A3C] font-semibold">
                    <span>Promo Savings ({appliedPromo?.code})</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5D5049]">
                  <span>Taxes & Charges (5% GST)</span>
                  <span>₹{taxes}</span>
                </div>
                <div className="flex justify-between text-[#5D5049]">
                  <span>Delivery Fee</span>
                  <span className={deliveryFee === 0 ? 'text-[#1B8A3C] font-semibold' : ''}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-[16px] font-display font-extrabold text-[#1F1815] pt-1.5 border-t border-[#F4EAE0]">
                  <span>To Pay</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={isSubmitting || items.length === 0}
                onClick={() =>
                  onPlaceOrder({
                    address: addressDetail.trim() || selectedArea,
                    paymentMethod,
                    promoCode: appliedPromo?.code,
                  })
                }
                className="w-full h-12 rounded-full bg-[#E84B20] hover:bg-[#CC3D16] disabled:bg-[#E84B20]/60 disabled:cursor-not-allowed text-white font-bold text-[15px] shadow-md active:scale-[0.99] transition-all tabular-nums"
              >
                {isSubmitting ? 'Placing Order...' : `Place Order · ₹${total}`}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
