import { CartItem, OrderRecord, PromoOffer } from '../types/food';

export const FREE_DELIVERY_THRESHOLD = 299;
export const STANDARD_DELIVERY_FEE = 25;
export const TAX_RATE = 0.05; // 5% GST on food

export interface OrderPricingSummary {
  itemCount: number;
  subtotal: number;
  discount: number;
  taxes: number;
  deliveryFee: number;
  total: number;
  appliedPromo?: PromoOffer;
}

export function getCartItemUnitPrice(entry: CartItem): number {
  const addOnsSum = entry.selectedAddOns.reduce((sum, addOn) => sum + addOn.price, 0);
  return entry.item.price + addOnsSum;
}

export function getCartItemLineTotal(entry: CartItem): number {
  return getCartItemUnitPrice(entry) * entry.quantity;
}

export function calculateOrderPricing(
  items: CartItem[],
  promoOffers: PromoOffer[],
  promoCode?: string,
): OrderPricingSummary {
  const itemCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = items.reduce((sum, entry) => sum + getCartItemLineTotal(entry), 0);

  if (subtotal <= 0) {
    return {
      itemCount: 0,
      subtotal: 0,
      discount: 0,
      taxes: 0,
      deliveryFee: 0,
      total: 0,
      appliedPromo: undefined,
    };
  }

  const normalizedCode = promoCode?.trim().toUpperCase() ?? '';
  const matchedPromo = normalizedCode
    ? promoOffers.find((offer) => offer.code.toUpperCase() === normalizedCode)
    : undefined;

  let discount = 0;
  let validPromo: PromoOffer | undefined;

  if (matchedPromo && subtotal >= matchedPromo.minOrder) {
    validPromo = matchedPromo;
    if (matchedPromo.discountType === 'flat') {
      discount = Math.min(subtotal, matchedPromo.discountValue);
    } else {
      const pct = Math.round((subtotal * matchedPromo.discountValue) / 100);
      discount = Math.min(
        subtotal,
        matchedPromo.maxDiscount ? Math.min(pct, matchedPromo.maxDiscount) : pct,
      );
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const taxes = Math.round(discountedSubtotal * TAX_RATE);
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const total = discountedSubtotal + taxes + deliveryFee;

  return {
    itemCount,
    subtotal,
    discount,
    taxes,
    deliveryFee,
    total,
    appliedPromo: validPromo,
  };
}

export function generateUniqueOrderId(existingOrders: Pick<OrderRecord, 'id'>[]): string {
  const existingIds = new Set(existingOrders.map((o) => o.id));
  for (let attempt = 0; attempt < 25; attempt++) {
    const candidate = `QP-${Math.floor(1000 + Math.random() * 9000)}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  return `QP-${Date.now().toString().slice(-6)}`;
}

export function normalizeStoredOrder(
  order: OrderRecord,
  promoOffers: PromoOffer[],
): OrderRecord {
  if (
    typeof order.taxes === 'number' &&
    typeof order.subtotal === 'number' &&
    typeof order.deliveryFee === 'number' &&
    typeof order.discount === 'number' &&
    typeof order.total === 'number' &&
    order.total === Math.max(0, order.subtotal - order.discount) + order.taxes + order.deliveryFee
  ) {
    return order;
  }

  const computed = calculateOrderPricing(order.items, promoOffers, order.promoCode);
  return {
    ...order,
    subtotal: computed.subtotal,
    taxes: computed.taxes,
    deliveryFee: computed.deliveryFee,
    discount: computed.discount,
    total: computed.total,
    promoCode: computed.appliedPromo?.code,
  };
}
