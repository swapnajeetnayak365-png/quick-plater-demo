import {
  CartItem,
  ORDER_STAGES,
  OrderRecord,
  OrderStatus,
  PromoOffer,
  SimulatedRider,
} from '../types/food';

export const FREE_DELIVERY_THRESHOLD = 299;
export const STANDARD_DELIVERY_FEE = 25;
export const PLATFORM_FEE = 9;
export const TAX_RATE = 0.05; // 5% GST on food

export const SIMULATED_RIDERS: SimulatedRider[] = [
  {
    name: 'Rahul Mohanty',
    vehicle: 'Hero Splendor+',
    plateNumber: 'OD-07-QP-4821',
    rating: 4.9,
    phoneLabel: 'Demo Rider Contact',
  },
  {
    name: 'Subham Panda',
    vehicle: 'Honda Activa 6G',
    plateNumber: 'OD-07-QP-2194',
    rating: 4.8,
    phoneLabel: 'Demo Rider Contact',
  },
  {
    name: 'Bikash Sahu',
    vehicle: 'TVS Jupiter',
    plateNumber: 'OD-07-QP-7350',
    rating: 4.9,
    phoneLabel: 'Demo Rider Contact',
  },
];

export function getSimulatedRiderForOrder(orderId: string): SimulatedRider {
  const digits = orderId.replace(/\D/g, '');
  const numeric = digits ? parseInt(digits.slice(-2), 10) : 0;
  return SIMULATED_RIDERS[numeric % SIMULATED_RIDERS.length];
}

export interface OrderPricingSummary {
  itemCount: number;
  subtotal: number;
  discount: number;
  taxes: number;
  deliveryFee: number;
  platformFee: number;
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
      platformFee: 0,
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
  const platformFee = PLATFORM_FEE;
  const total = discountedSubtotal + taxes + deliveryFee + platformFee;

  return {
    itemCount,
    subtotal,
    discount,
    taxes,
    deliveryFee,
    platformFee,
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

export function mapLegacyOrderStatus(rawStatus: string): OrderStatus {
  if ((ORDER_STAGES as readonly string[]).includes(rawStatus)) {
    return rawStatus as OrderStatus;
  }
  switch (rawStatus) {
    case 'Confirmed':
      return 'Restaurant accepted';
    case 'Preparing':
      return 'Preparing food';
    case 'Out for Delivery':
      return 'Picked up';
    case 'Delivered':
      return 'Delivered';
    default:
      return 'Order placed';
  }
}

export function normalizeStoredOrder(
  order: Partial<OrderRecord> &
    Pick<OrderRecord, 'id' | 'createdAt' | 'items' | 'address' | 'paymentMethod' | 'etaMinutes'>,
  promoOffers: PromoOffer[],
): OrderRecord {
  const computed = calculateOrderPricing(order.items, promoOffers, order.promoCode);
  const normalizedStatus = mapLegacyOrderStatus(order.status ?? 'Order placed');
  const hasConsistentTotals =
    typeof order.subtotal === 'number' &&
    typeof order.discount === 'number' &&
    typeof order.taxes === 'number' &&
    typeof order.deliveryFee === 'number' &&
    typeof order.platformFee === 'number' &&
    typeof order.total === 'number' &&
    order.total ===
      Math.max(0, order.subtotal - order.discount) +
        order.taxes +
        order.deliveryFee +
        order.platformFee;

  return {
    id: order.id,
    createdAt: order.createdAt,
    items: order.items,
    subtotal: hasConsistentTotals ? order.subtotal! : computed.subtotal,
    discount: hasConsistentTotals ? order.discount! : computed.discount,
    taxes: hasConsistentTotals ? order.taxes! : computed.taxes,
    deliveryFee: hasConsistentTotals ? order.deliveryFee! : computed.deliveryFee,
    platformFee: hasConsistentTotals ? order.platformFee! : computed.platformFee,
    total: hasConsistentTotals ? order.total! : computed.total,
    promoCode: hasConsistentTotals ? order.promoCode : computed.appliedPromo?.code,
    customerName: order.customerName?.trim() || 'Guest Customer',
    customerPhone: order.customerPhone?.trim() || '9861000000',
    address: order.address,
    paymentMethod: order.paymentMethod,
    status: normalizedStatus,
    etaMinutes: normalizedStatus === 'Delivered' ? 0 : order.etaMinutes,
    rider: order.rider ?? getSimulatedRiderForOrder(order.id),
  };
}
