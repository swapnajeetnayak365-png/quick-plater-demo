import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Store,
  Tag,
  Trash2,
  User,
  X,
} from 'lucide-react';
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
    customerName: string;
    customerPhone: string;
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
  const [customerName, setCustomerName] = useState('Aarav Patnaik');
  const [customerPhone, setCustomerPhone] = useState('9861045210');
  const [addressDetail, setAddressDetail] = useState(`Plot 14, Lane 3, ${selectedArea}`);
  const [addressTouched, setAddressTouched] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<OrderRecord['paymentMethod']>('UPI');
  const [promoError, setPromoError] = useState('');
  const [validationErrors, setValidationErrors] = useState<{
    name?: string;
    phone?: string;
    address?: string;
  }>({});

  useEffect(() => {
    setPromoInput(appliedPromoCode);
    setPromoError('');
  }, [appliedPromoCode]);

  useEffect(() => {
    if (!addressTouched) {
      setAddressDetail(`Plot 14, Lane 3, ${selectedArea}`);
    }
  }, [selectedArea, addressTouched]);

  const kitchenNames = useMemo(
    () => Array.from(new Set(items.map((entry) => entry.item.restaurantName))),
    [items],
  );

  if (!isOpen) return null;

  const pricing = calculateOrderPricing(items, PROMO_OFFERS, appliedPromoCode);
  const { itemCount, subtotal, discount, taxes, deliveryFee, platformFee, total, appliedPromo } =
    pricing;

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

  const handleCheckoutSubmit = () => {
    if (isSubmitting || items.length === 0) return;

    const trimmedName = customerName.trim();
    const cleanedPhone = customerPhone.replace(/\D/g, '');
    const trimmedAddress = addressDetail.trim();
    const errors: { name?: string; phone?: string; address?: string } = {};

    if (trimmedName.length < 2) {
      errors.name = 'Please enter customer name (min 2 chars).';
    }
    if (!/^\d{10}$/.test(cleanedPhone)) {
      errors.phone = 'Enter a valid 10-digit demo mobile number.';
    }
    if (trimmedAddress.length < 8) {
      errors.address = 'Enter a complete street/area address in Berhampur.';
    }

    setValidationErrors(errors);
    if (Object.keys(errors).length > 0) return;

    onPlaceOrder({
      customerName: trimmedName,
      customerPhone: cleanedPhone,
      address: trimmedAddress,
      paymentMethod,
      promoCode: appliedPromo?.code,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your cart and demo checkout"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#F8F8FA] h-full flex flex-col shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-white border-b border-[#EBEBEF] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-[#FFF3EE] text-[#F25B24] flex items-center justify-center">
              <ShoppingBag className="w-4.5 h-4.5" />
            </span>
            <div>
              <h2 className="font-display font-extrabold text-[17px] text-[#141416]">
                Your Platter
              </h2>
              <p className="text-[11.5px] text-[#71717A]">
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
                className="text-[12px] font-semibold text-[#71717A] hover:text-[#C93B2B] px-2 py-1 disabled:opacity-50"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cart"
              className="w-9 h-9 rounded-full bg-[#F3F3F6] text-[#141416] flex items-center justify-center hover:bg-[#EAEAEF]"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-white qp-card-shadow flex items-center justify-center text-[#F25B24] mb-4">
              <ShoppingBag className="w-9 h-9" />
            </div>
            <h3 className="font-display font-bold text-[18px] text-[#141416]">
              Your platter is empty
            </h3>
            <p className="text-[13.5px] text-[#71717A] mt-1.5 max-w-xs">
              Explore biryani, crispy dosas, wood-fired pizzas, and desserts from Berhampur’s best kitchens.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#F25B24] hover:bg-[#D94814] text-white font-semibold text-[13.5px] shadow-sm"
            >
              Browse Dishes
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {/* Multi-Restaurant Platter Notice + Free Delivery Progress */}
              <div className="bg-white rounded-2xl p-3.5 border border-[#EBEBEF] qp-soft-shadow space-y-2.5">
                {kitchenNames.length > 1 && (
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#141416] bg-[#FFF3EE] px-3 py-1.5 rounded-xl">
                    <Store className="w-3.5 h-3.5 text-[#F25B24] shrink-0" />
                    <span className="truncate">
                      Multi-kitchen platter ({kitchenNames.length} kitchens combined)
                    </span>
                  </div>
                )}

                <div>
                  <p className="text-[12.5px] font-semibold text-[#141416]">
                    {subtotal >= FREE_DELIVERY_THRESHOLD ? (
                      <span className="text-[#1B8A3C] inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        Free delivery unlocked for Berhampur!
                      </span>
                    ) : (
                      <span>
                        Add{' '}
                        <strong className="text-[#F25B24] tabular-nums">
                          ₹{FREE_DELIVERY_THRESHOLD - subtotal}
                        </strong>{' '}
                        more for FREE delivery
                      </span>
                    )}
                  </p>
                  <div className="mt-2 h-1.5 rounded-full bg-[#EFEFF3] overflow-hidden">
                    <div
                      className="h-full bg-[#F25B24] rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Cart Item Rows */}
              <div className="space-y-2.5">
                {items.map((entry) => {
                  const lineTotal = getCartItemLineTotal(entry);
                  return (
                    <div
                      key={entry.key}
                      className="bg-white rounded-2xl p-3 border border-[#EBEBEF] qp-soft-shadow flex items-center gap-3"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F4F4F6] shrink-0">
                        <DishVisual
                          visual={entry.item.visual}
                          alt={entry.item.name}
                          roundedClass="rounded-xl"
                          className="w-full h-full"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-semibold text-[#F25B24] truncate">
                          {entry.item.restaurantName}
                        </p>
                        <h4 className="font-display font-bold text-[14px] text-[#141416] truncate">
                          {entry.item.name}
                        </h4>
                        {(entry.spiceLevel || entry.selectedAddOns.length > 0) && (
                          <p className="text-[11px] text-[#71717A] truncate">
                            {[
                              entry.spiceLevel ? `${entry.spiceLevel} Spice` : null,
                              ...entry.selectedAddOns.map((a) => `+ ${a.name} (₹${a.price})`),
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        )}
                        <p className="font-display font-extrabold text-[14px] text-[#141416] mt-1 tabular-nums">
                          ₹{lineTotal}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.key)}
                          disabled={isSubmitting}
                          aria-label={`Remove ${entry.item.name}`}
                          className="text-[#8E8E98] hover:text-[#C93B2B] disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <div className="flex items-center gap-1.5 bg-[#F4F4F7] rounded-full px-1.5 py-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.key, -1)}
                            disabled={isSubmitting}
                            aria-label="Decrease quantity"
                            className="w-6 h-6 rounded-full bg-white text-[#141416] flex items-center justify-center shadow-xs disabled:opacity-50"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-[12.5px] font-bold text-[#141416] tabular-nums min-w-[16px] text-center">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.key, 1)}
                            disabled={isSubmitting}
                            aria-label="Increase quantity"
                            className="w-6 h-6 rounded-full bg-[#F25B24] text-white flex items-center justify-center shadow-xs disabled:opacity-50"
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
              <div className="bg-white rounded-2xl p-3.5 border border-[#EBEBEF] qp-soft-shadow space-y-2.5">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#F25B24]" />
                  <span className="text-[13px] font-bold text-[#141416]">Apply Promo Code</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder="Enter BERHAMPUR30"
                    className="flex-1 h-10 px-3.5 rounded-xl bg-[#F8F8FA] text-[13px] font-semibold text-[#141416] placeholder:text-[#8E8E98] focus:outline-none focus:ring-2 focus:ring-[#F25B24]/40"
                  />
                  <button
                    type="button"
                    onClick={() => handleApplyPromo(promoInput)}
                    className="px-4 h-10 rounded-xl bg-[#141416] hover:bg-[#2A2A2F] text-white text-[12.5px] font-semibold"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-[11.5px] text-[#C93B2B]">{promoError}</p>}
                {appliedPromo && discount > 0 && (
                  <div className="flex items-center justify-between text-[12px] font-semibold text-[#1B8A3C] tabular-nums">
                    <span>
                      {appliedPromo.code} applied · You save ₹{discount}!
                    </span>
                    <button
                      type="button"
                      onClick={() => handleApplyPromo('')}
                      className="text-[#71717A] hover:text-[#C93B2B] underline"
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
                          ? 'bg-[#F25B24] text-white'
                          : 'bg-[#F3F3F6] text-[#52525B] hover:bg-[#EAEAEF]'
                      }`}
                    >
                      {offer.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Customer Details, Delivery Address & Demo Payment */}
              <div className="bg-white rounded-2xl p-3.5 border border-[#EBEBEF] qp-soft-shadow space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="qp-customer-name"
                      className="flex items-center gap-1.5 text-[12px] font-bold text-[#141416] mb-1"
                    >
                      <User className="w-3.5 h-3.5 text-[#F25B24]" />
                      Customer Name
                    </label>
                    <input
                      id="qp-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (validationErrors.name) {
                          setValidationErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Full name"
                      className={`w-full h-10 px-3 rounded-xl bg-[#F8F8FA] text-[13px] text-[#141416] focus:outline-none focus:ring-2 ${
                        validationErrors.name
                          ? 'ring-2 ring-[#C93B2B]/60'
                          : 'focus:ring-[#F25B24]/40'
                      }`}
                    />
                    {validationErrors.name && (
                      <p className="text-[11px] text-[#C93B2B] mt-1">{validationErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="qp-customer-phone"
                      className="flex items-center gap-1.5 text-[12px] font-bold text-[#141416] mb-1"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#F25B24]" />
                      Mobile Number
                    </label>
                    <input
                      id="qp-customer-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value.replace(/\D/g, ''));
                        if (validationErrors.phone) {
                          setValidationErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="10-digit mobile"
                      className={`w-full h-10 px-3 rounded-xl bg-[#F8F8FA] text-[13px] text-[#141416] tabular-nums focus:outline-none focus:ring-2 ${
                        validationErrors.phone
                          ? 'ring-2 ring-[#C93B2B]/60'
                          : 'focus:ring-[#F25B24]/40'
                      }`}
                    />
                    {validationErrors.phone && (
                      <p className="text-[11px] text-[#C93B2B] mt-1">{validationErrors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="qp-address"
                    className="flex items-center gap-1.5 text-[12px] font-bold text-[#141416] mb-1"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#F25B24]" />
                    Delivery Address (Berhampur, Odisha)
                  </label>
                  <input
                    id="qp-address"
                    type="text"
                    value={addressDetail}
                    onChange={(e) => {
                      setAddressTouched(true);
                      setAddressDetail(e.target.value);
                      if (validationErrors.address) {
                        setValidationErrors((prev) => ({ ...prev, address: undefined }));
                      }
                    }}
                    placeholder="House/Plot, Street, Area in Berhampur"
                    className={`w-full h-10 px-3.5 rounded-xl bg-[#F8F8FA] text-[13px] text-[#141416] focus:outline-none focus:ring-2 ${
                      validationErrors.address
                        ? 'ring-2 ring-[#C93B2B]/60'
                        : 'focus:ring-[#F25B24]/40'
                    }`}
                  />
                  {validationErrors.address && (
                    <p className="text-[11px] text-[#C93B2B] mt-1">{validationErrors.address}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-[12px] font-bold text-[#141416]">Demo Payment Method</p>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#1B8A3C]">
                      <ShieldCheck className="w-3 h-3" />
                      Simulated Checkout
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(['UPI', 'Cash on Delivery', 'Card'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2 px-2 rounded-xl text-[11.5px] font-semibold transition-colors ${
                          paymentMethod === method
                            ? 'bg-[#F25B24] text-white'
                            : 'bg-[#F3F3F6] text-[#52525B] hover:bg-[#EAEAEF]'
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
            <div className="p-4 bg-white border-t border-[#EBEBEF] space-y-3">
              <div className="space-y-1.5 text-[13px] tabular-nums">
                <div className="flex justify-between text-[#52525B]">
                  <span>Item Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#1B8A3C] font-semibold">
                    <span>Promo Savings ({appliedPromo?.code})</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#52525B]">
                  <span>Taxes & Charges (5% GST)</span>
                  <span>₹{taxes}</span>
                </div>
                <div className="flex justify-between text-[#52525B]">
                  <span>Platform Fee</span>
                  <span>₹{platformFee}</span>
                </div>
                <div className="flex justify-between text-[#52525B]">
                  <span>Delivery Fee</span>
                  <span className={deliveryFee === 0 ? 'text-[#1B8A3C] font-semibold' : ''}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-[16px] font-display font-extrabold text-[#141416] pt-1.5 border-t border-[#EBEBEF]">
                  <span>To Pay</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={isSubmitting || items.length === 0}
                onClick={handleCheckoutSubmit}
                className="w-full h-12 rounded-full bg-[#F25B24] hover:bg-[#D94814] disabled:bg-[#F25B24]/60 disabled:cursor-not-allowed text-white font-bold text-[15px] shadow-md active:scale-[0.99] transition-all tabular-nums"
              >
                {isSubmitting ? 'Placing Order...' : `Place Demo Order · ₹${total}`}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
