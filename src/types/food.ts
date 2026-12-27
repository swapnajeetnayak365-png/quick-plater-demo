export type CuisineCategory =
  | 'All Items'
  | 'Indian'
  | 'Chinese'
  | 'Biryani'
  | 'Pizza'
  | 'Burgers'
  | 'South Indian'
  | 'Desserts'
  | 'Beverages';

export type VisualAsset =
  | {
      kind: 'photo';
      src: string;
      objectPosition?: string;
    }
  | {
      kind: 'artwork';
      variant: 'gulab-jamun' | 'choco-lava' | 'mango-lassi' | 'masala-chai' | 'rose-falooda' | 'cold-brew';
    };

export interface MenuItem {
  id: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  subtitle: string;
  description: string;
  category: Exclude<CuisineCategory, 'All Items'>;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  isVeg: boolean;
  isPopular?: boolean;
  badge?: string;
  badgeTone?: 'crimson' | 'amber' | 'orange';
  prepTime: string;
  visual: VisualAsset;
  addOns?: { id: string; name: string; price: number }[];
}

export interface Restaurant {
  id: string;
  name: string;
  cuisines: Exclude<CuisineCategory, 'All Items'>[];
  primaryCuisine: Exclude<CuisineCategory, 'All Items'>;
  area: string;
  city: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryMinutes: number;
  deliveryFee: number;
  priceForOne: number;
  distanceKm: number;
  walkMinutes: number;
  mapCoords: { x: number; y: number };
  offerText?: string;
  isPureVeg?: boolean;
  featured?: boolean;
  visual: VisualAsset;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetCategory: CuisineCategory;
  targetRestaurantId?: string;
  bgGradient: string;
  image: string;
  imageFocus?: string;
}

export interface PromoOffer {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  discountType: 'percent' | 'flat';
  discountValue: number;
  maxDiscount?: number;
  minOrder: number;
  tag: string;
  cuisine?: CuisineCategory;
}

export interface CartItem {
  key: string;
  item: MenuItem;
  quantity: number;
  selectedAddOns: { id: string; name: string; price: number }[];
  spiceLevel?: 'Mild' | 'Medium' | 'Hot';
}

export type OrderStatus = 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered';

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  taxes: number;
  deliveryFee: number;
  discount: number;
  total: number;
  promoCode?: string;
  address: string;
  paymentMethod: 'UPI' | 'Cash on Delivery' | 'Card';
  status: OrderStatus;
  etaMinutes: number;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
  actionTab?: NavTab;
}

export type NavTab = 'home' | 'pickup' | 'search' | 'orders' | 'account';
