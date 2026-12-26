import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { CartDrawer } from './components/CartDrawer';
import { CategoryRail } from './components/CategoryRail';
import { DishCard } from './components/DishCard';
import { DishDetailModal } from './components/DishDetailModal';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { OffersView } from './components/OffersView';
import { OrderConfirmationView } from './components/OrderConfirmationView';
import { OrdersView } from './components/OrdersView';
import { AreaPickerModal, MenuDrawer, NotificationsModal } from './components/Overlays';
import { ProfileView } from './components/ProfileView';
import { RestaurantCard } from './components/RestaurantCard';
import { RestaurantMenuView } from './components/RestaurantMenuView';
import { DietFilter, SearchFilterBar, SortOption } from './components/SearchFilterBar';
import { SpecialOfferBanner } from './components/SpecialOfferBanner';
import {
  BERHAMPUR_AREAS,
  CATEGORY_ITEMS,
  HERO_SLIDES,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  MENU_ITEMS,
  PROMO_OFFERS,
  RESTAURANTS,
} from './data/catalog';
import {
  AppNotification,
  CartItem,
  CuisineCategory,
  MenuItem,
  NavTab,
  OrderRecord,
  OrderStatus,
  Restaurant,
} from './types/food';
import {
  calculateOrderPricing,
  generateUniqueOrderId,
  normalizeStoredOrder,
} from './utils/pricing';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<CuisineCategory>('All Items');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [selectedArea, setSelectedArea] = useState<string>(() =>
    loadStored('qp_area', BERHAMPUR_AREAS[0]),
  );
  const [userName, setUserName] = useState<string>(() =>
    loadStored('qp_user_name', 'Foodie'),
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    loadStored('qp_favorites', ['item-hyderabadi-biryani', 'item-ghee-masala-dosa']),
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadStored('qp_cart', [
      {
        key: 'item-hyderabadi-biryani::',
        item: MENU_ITEMS[0],
        quantity: 1,
        selectedAddOns: [],
        spiceLevel: 'Medium',
      },
      {
        key: 'item-margherita-duet::',
        item: MENU_ITEMS[6],
        quantity: 1,
        selectedAddOns: [],
        spiceLevel: 'Medium',
      },
    ]),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadStored('qp_orders', INITIAL_ORDERS).map((order) =>
      normalizeStoredOrder(order, PROMO_OFFERS),
    ),
  );
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const isSubmittingOrderRef = useRef(false);

  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string>('BERHAMPUR30');

  const [cartOpen, setCartOpen] = useState(false);
  const [menuDrawerOpen, setMenuDrawerOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [areaPickerOpen, setAreaPickerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('qp_area', JSON.stringify(selectedArea));
      window.localStorage.setItem('qp_user_name', JSON.stringify(userName));
      window.localStorage.setItem('qp_favorites', JSON.stringify(favorites));
      window.localStorage.setItem('qp_cart', JSON.stringify(cart));
      window.localStorage.setItem('qp_orders', JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedArea, userName, favorites, cart, orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const cartPricing = useMemo(
    () => calculateOrderPricing(cart, PROMO_OFFERS, appliedPromoCode),
    [cart, appliedPromoCode],
  );
  const cartCount = cartPricing.itemCount;
  const cartTotal = cartPricing.total;

  const confirmedOrder = useMemo(
    () => (confirmedOrderId ? orders.find((o) => o.id === confirmedOrderId) ?? null : null),
    [orders, confirmedOrderId],
  );

  const getItemQuantity = (itemId: string) =>
    cart.filter((c) => c.item.id === itemId).reduce((sum, c) => sum + c.quantity, 0);

  const addToCart = (
    item: MenuItem,
    quantity = 1,
    selectedAddOns: { id: string; name: string; price: number }[] = [],
    spiceLevel?: 'Mild' | 'Medium' | 'Hot',
  ) => {
    const addOnSignature = selectedAddOns
      .map((a) => a.id)
      .sort()
      .join(',');
    const key = `${item.id}:${spiceLevel ?? ''}:${addOnSignature}`;

    setCart((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + quantity } : entry,
        );
      }
      return [...prev, { key, item, quantity, selectedAddOns, spiceLevel }];
    });
    showToast(`Added ${item.name} to your platter`);
  };

  const incrementItem = (item: MenuItem) => {
    const matching = cart.find((c) => c.item.id === item.id);
    if (!matching) {
      addToCart(item, 1);
      return;
    }
    setCart((prev) =>
      prev.map((c) => (c.key === matching.key ? { ...c, quantity: c.quantity + 1 } : c)),
    );
  };

  const decrementItem = (item: MenuItem) => {
    const matching = [...cart].reverse().find((c) => c.item.id === item.id);
    if (!matching) return;
    setCart((prev) =>
      prev
        .map((c) => (c.key === matching.key ? { ...c, quantity: c.quantity - 1 } : c))
        .filter((c) => c.quantity > 0),
    );
  };

  const updateCartKeyQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + delta } : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const removeCartKey = (key: string) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  };

  const toggleFavorite = (itemId: string) => {
    setFavorites((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId],
    );
  };

  const restaurantDeliveryMap = useMemo(() => {
    const map = new Map<string, number>();
    RESTAURANTS.forEach((r) => map.set(r.id, r.deliveryMinutes));
    return map;
  }, []);

  const filteredRestaurants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = RESTAURANTS.filter((rest) => {
      if (selectedCategory !== 'All Items' && !rest.cuisines.includes(selectedCategory)) {
        return false;
      }
      if (dietFilter === 'veg' && !rest.isPureVeg) {
        // Also keep restaurants that have veg dishes matching the query unless strict pure veg
        const hasVegDishes = MENU_ITEMS.some(
          (m) => m.restaurantId === rest.id && m.isVeg,
        );
        if (!hasVegDishes) return false;
      }
      if (q) {
        const matchesRest =
          rest.name.toLowerCase().includes(q) ||
          rest.area.toLowerCase().includes(q) ||
          rest.cuisines.some((c) => c.toLowerCase().includes(q));
        const matchesDish = MENU_ITEMS.some(
          (m) =>
            m.restaurantId === rest.id &&
            (m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)),
        );
        if (!matchesRest && !matchesDish) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'fastest') return a.deliveryMinutes - b.deliveryMinutes;
      if (sortBy === 'price-asc') return a.priceForOne - b.priceForOne;
      return b.reviewCount - a.reviewCount;
    });
  }, [selectedCategory, dietFilter, searchQuery, sortBy]);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((dish) => {
      if (selectedCategory !== 'All Items' && dish.category !== selectedCategory) {
        return false;
      }
      if (dietFilter === 'veg' && !dish.isVeg) return false;
      if (dietFilter === 'non-veg' && dish.isVeg) return false;
      if (q) {
        const match =
          dish.name.toLowerCase().includes(q) ||
          dish.restaurantName.toLowerCase().includes(q) ||
          dish.category.toLowerCase().includes(q) ||
          dish.subtitle.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'fastest') {
        return (
          (restaurantDeliveryMap.get(a.restaurantId) ?? 25) -
          (restaurantDeliveryMap.get(b.restaurantId) ?? 25)
        );
      }
      // popular default
      return Number(Boolean(b.isPopular)) - Number(Boolean(a.isPopular)) || b.reviewCount - a.reviewCount;
    });
  }, [selectedCategory, dietFilter, searchQuery, sortBy, restaurantDeliveryMap]);

  const popularDishesRow = useMemo(() => {
    if (selectedCategory === 'All Items' && !searchQuery.trim() && dietFilter === 'all') {
      return filteredDishes.slice(0, 8);
    }
    return filteredDishes;
  }, [filteredDishes, selectedCategory, searchQuery, dietFilter]);

  const discountedDishes = useMemo(
    () => MENU_ITEMS.filter((item) => item.originalPrice || item.badge?.includes('SAVE')),
    [],
  );

  const favoriteItems = useMemo(
    () => MENU_ITEMS.filter((item) => favorites.includes(item.id)),
    [favorites],
  );

  const activeFilterCount =
    (dietFilter !== 'all' ? 1 : 0) + (sortBy !== 'popular' ? 1 : 0);

  const unreadNotifications = notifications.filter((n) => n.unread).length;
  const activeOrdersCount = orders.filter((o) => o.status !== 'Delivered').length;

  const handleSelectTab = (tab: NavTab) => {
    setSelectedRestaurant(null);
    setConfirmedOrderId(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeroOrderNow = (category: CuisineCategory, restaurantId?: string) => {
    setConfirmedOrderId(null);
    if (restaurantId) {
      const rest = RESTAURANTS.find((r) => r.id === restaurantId);
      if (rest) {
        setSelectedRestaurant(rest);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    setSelectedCategory(category);
    setActiveTab('menu');
  };

  const handlePlaceOrder = (details: {
    address: string;
    paymentMethod: OrderRecord['paymentMethod'];
    promoCode?: string;
  }) => {
    if (isSubmittingOrderRef.current || cart.length === 0) {
      return;
    }

    isSubmittingOrderRef.current = true;
    setIsPlacingOrder(true);

    try {
      const snapshotItems = cart.map((entry) => ({
        ...entry,
        selectedAddOns: [...entry.selectedAddOns],
      }));
      const authoritativePricing = calculateOrderPricing(
        snapshotItems,
        PROMO_OFFERS,
        details.promoCode ?? appliedPromoCode,
      );

      if (authoritativePricing.subtotal <= 0) {
        return;
      }

      const newId = generateUniqueOrderId(orders);
      const timestamp = new Date().toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      });

      const newOrder: OrderRecord = {
        id: newId,
        createdAt: `Today, ${timestamp}`,
        items: snapshotItems,
        subtotal: authoritativePricing.subtotal,
        taxes: authoritativePricing.taxes,
        deliveryFee: authoritativePricing.deliveryFee,
        discount: authoritativePricing.discount,
        total: authoritativePricing.total,
        promoCode: authoritativePricing.appliedPromo?.code,
        address: details.address,
        paymentMethod: details.paymentMethod,
        status: 'Confirmed',
        etaMinutes: 24,
      };

      setOrders((prev) => {
        if (prev.some((o) => o.id === newOrder.id)) {
          return prev;
        }
        return [newOrder, ...prev];
      });

      setNotifications((prev) => [
        {
          id: `notif-${newId}`,
          title: `Order #${newId} Confirmed!`,
          message: `Your platter (₹${newOrder.total}) is heading to ${details.address}. Estimated arrival in 24 mins.`,
          time: 'Just now',
          unread: true,
          actionTab: 'orders',
        },
        ...prev,
      ]);

      setCart([]);
      setCartOpen(false);
      setSelectedRestaurant(null);
      setActiveTab('orders');
      setConfirmedOrderId(newId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`Order #${newId} placed successfully!`);
    } finally {
      window.setTimeout(() => {
        isSubmittingOrderRef.current = false;
        setIsPlacingOrder(false);
      }, 250);
    }
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    const flow: OrderStatus[] = ['Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = flow.indexOf(order.status);
        const nextStatus = flow[Math.min(flow.length - 1, idx + 1)];
        return {
          ...order,
          status: nextStatus,
          etaMinutes: nextStatus === 'Delivered' ? 0 : Math.max(5, order.etaMinutes - 8),
        };
      }),
    );
  };

  const handleReorder = (order: OrderRecord) => {
    setCart((prev) => {
      const next = [...prev];
      order.items.forEach((entry) => {
        const idx = next.findIndex((c) => c.key === entry.key);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + entry.quantity };
        } else {
          next.push({
            ...entry,
            selectedAddOns: [...entry.selectedAddOns],
          });
        }
      });
      return next;
    });
    setConfirmedOrderId(null);
    setCartOpen(true);
    showToast(`Added ${order.items.length} items from Order #${order.id} to your platter`);
  };

  return (
    <div className="min-h-screen bg-[#FFF4E8] text-[#1F1815] pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <Header
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          selectedArea={selectedArea}
          onOpenAreaPicker={() => setAreaPickerOpen(true)}
          onOpenMenuDrawer={() => setMenuDrawerOpen(true)}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          unreadNotifications={unreadNotifications}
          cartCount={cartCount}
          cartTotal={cartTotal}
          greetingName={userName}
        />

        {/* Main Content Switcher */}
        {confirmedOrder ? (
          <OrderConfirmationView
            order={confirmedOrder}
            onAdvanceStatus={handleAdvanceOrderStatus}
            onViewOrderHistory={() => {
              setConfirmedOrderId(null);
              setActiveTab('orders');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onContinueBrowsing={() => handleSelectTab('home')}
          />
        ) : selectedRestaurant ? (
          <RestaurantMenuView
            restaurant={selectedRestaurant}
            items={MENU_ITEMS.filter((m) => m.restaurantId === selectedRestaurant.id)}
            onBack={() => setSelectedRestaurant(null)}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            getItemQuantity={getItemQuantity}
            onQuickAdd={(item) => addToCart(item, 1)}
            onIncrement={incrementItem}
            onDecrement={decrementItem}
            onSelectDish={setSelectedDish}
          />
        ) : activeTab === 'orders' ? (
          <OrdersView
            orders={orders}
            onAdvanceStatus={handleAdvanceOrderStatus}
            onSelectOrder={(orderId) => {
              setConfirmedOrderId(orderId);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onReorder={handleReorder}
            onBrowseMenu={() => handleSelectTab('menu')}
          />
        ) : activeTab === 'offers' ? (
          <OffersView
            offers={PROMO_OFFERS}
            discountedDishes={discountedDishes}
            onApplyPromoToCart={(code) => {
              setAppliedPromoCode(code);
              showToast(`Promo ${code} applied to cart`);
              if (cart.length > 0) setCartOpen(true);
            }}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            getItemQuantity={getItemQuantity}
            onQuickAdd={(item) => addToCart(item, 1)}
            onIncrement={incrementItem}
            onDecrement={decrementItem}
            onSelectDish={setSelectedDish}
          />
        ) : activeTab === 'profile' ? (
          <ProfileView
            userName={userName}
            onUpdateUserName={setUserName}
            selectedArea={selectedArea}
            onSelectArea={setSelectedArea}
            favoriteItems={favoriteItems}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            getItemQuantity={getItemQuantity}
            onQuickAdd={(item) => addToCart(item, 1)}
            onIncrement={incrementItem}
            onDecrement={decrementItem}
            onSelectDish={setSelectedDish}
            totalOrdersCount={orders.length}
          />
        ) : activeTab === 'menu' ? (
          /* Full Multi-Restaurant & Menu Directory */
          <div className="space-y-6 pb-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <h2 className="font-display font-extrabold text-[24px] sm:text-[30px] text-[#1F1815] leading-tight">
                  Restaurants & Dishes in Berhampur
                </h2>
                <p className="text-[13.5px] text-[#786860] mt-0.5">
                  Good Food. Right Around You. · Browse 8 partner kitchens across Odisha’s Silk City.
                </p>
              </div>
              {selectedCategory !== 'All Items' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All Items')}
                  className="self-start text-[13px] font-bold text-[#E84B20] hover:underline"
                >
                  Clear “{selectedCategory}” filter
                </button>
              )}
            </div>

            <SearchFilterBar
              query={searchQuery}
              onQueryChange={setSearchQuery}
              dietFilter={dietFilter}
              onDietFilterChange={setDietFilter}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              filtersOpen={filtersOpen}
              onToggleFilters={() => setFiltersOpen((o) => !o)}
              activeFilterCount={activeFilterCount}
            />

            <CategoryRail
              categories={CATEGORY_ITEMS}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            {/* Matching Restaurants */}
            <section className="space-y-3.5">
              <h3 className="font-display font-extrabold text-[19px] text-[#1F1815]">
                Kitchens ({filteredRestaurants.length})
              </h3>
              {filteredRestaurants.length === 0 ? (
                <div className="bg-white rounded-[22px] p-8 text-center qp-card-shadow">
                  <p className="font-display font-bold text-[16px] text-[#1F1815]">
                    No kitchens match your filters
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All Items');
                      setSearchQuery('');
                      setDietFilter('all');
                    }}
                    className="mt-3 px-4 py-2 rounded-full bg-[#E84B20] text-white text-[13px] font-semibold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {filteredRestaurants.map((rest) => (
                    <RestaurantCard
                      key={rest.id}
                      restaurant={rest}
                      onSelect={setSelectedRestaurant}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* All Matching Dishes */}
            <section className="space-y-3.5">
              <h3 className="font-display font-extrabold text-[19px] text-[#1F1815]">
                All Dishes ({filteredDishes.length})
              </h3>
              {filteredDishes.length === 0 ? (
                <div className="bg-white rounded-[22px] p-8 text-center qp-card-shadow">
                  <p className="font-display font-bold text-[16px] text-[#1F1815]">
                    No dishes found
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
                  {filteredDishes.map((item) => (
                    <DishCard
                      key={item.id}
                      item={item}
                      isFavorite={favorites.includes(item.id)}
                      quantityInCart={getItemQuantity(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onQuickAdd={(d) => addToCart(d, 1)}
                      onIncrement={incrementItem}
                      onDecrement={decrementItem}
                      onSelectDish={setSelectedDish}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        ) : (
          /* HOMEPAGE LAYOUT — Following the exact reference hierarchy + desktop responsiveness */
          <main className="space-y-6 sm:space-y-7">
            {/* Desktop Greeting Lead-in + Search Bar */}
            <div className="space-y-3.5">
              <div className="hidden md:flex items-end justify-between gap-4">
                <div>
                  <p className="text-[13px] font-semibold text-[#786860]">
                    Hi, {userName} · Delivering in{' '}
                    <button
                      type="button"
                      onClick={() => setAreaPickerOpen(true)}
                      className="text-[#E84B20] font-bold hover:underline"
                    >
                      {selectedArea}, Odisha
                    </button>
                  </p>
                  <h1 className="font-display font-extrabold text-[32px] leading-[1.12] tracking-tight text-[#1F1815]">
                    Good Food. Right Around You.
                  </h1>
                </div>
                <p className="text-[13px] text-[#786860] font-medium">
                  8 multi-cuisine kitchens · Average 22 min delivery
                </p>
              </div>

              <SearchFilterBar
                query={searchQuery}
                onQueryChange={setSearchQuery}
                dietFilter={dietFilter}
                onDietFilterChange={setDietFilter}
                sortBy={sortBy}
                onSortByChange={setSortBy}
                filtersOpen={filtersOpen}
                onToggleFilters={() => setFiltersOpen((o) => !o)}
                activeFilterCount={activeFilterCount}
              />
            </div>

            {/* 3. Large Editorial Promotional Carousel */}
            <HeroCarousel slides={HERO_SLIDES} onOrderNow={handleHeroOrderNow} />

            {/* 4. Circular Food Category Icons */}
            <CategoryRail
              categories={CATEGORY_ITEMS}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            {/* 5A. Popular Dishes in Horizontal Cards (matching reference Popular Combos) */}
            <section aria-label="Popular dishes" className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <h2 className="font-display font-extrabold text-[19px] sm:text-[22px] text-[#1F1815]">
                    {selectedCategory === 'All Items'
                      ? 'Popular Dishes'
                      : `${selectedCategory} Favorites`}
                  </h2>
                  {searchQuery.trim() && (
                    <span className="text-[12.5px] text-[#786860] tabular-nums">
                      ({popularDishesRow.length} found)
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTab('menu')}
                  className="inline-flex items-center gap-1 text-[13px] font-bold text-[#1F1815] hover:text-[#E84B20] transition-colors whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-4 h-4 text-[#E84B20]" />
                </button>
              </div>

              {popularDishesRow.length === 0 ? (
                <div className="bg-white rounded-[22px] p-8 text-center qp-card-shadow">
                  <p className="font-display font-bold text-[16px] text-[#1F1815]">
                    No dishes match “{searchQuery}”
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All Items');
                      setDietFilter('all');
                    }}
                    className="mt-3 px-4 py-2 rounded-full bg-[#E84B20] text-white text-[13px] font-semibold"
                  >
                    Show All Dishes
                  </button>
                </div>
              ) : (
                <div className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2 md:grid md:grid-cols-3 lg:grid-cols-4 md:gap-5 md:overflow-visible md:pb-0">
                  {popularDishesRow.map((item) => (
                    <DishCard
                      key={item.id}
                      item={item}
                      isFavorite={favorites.includes(item.id)}
                      quantityInCart={getItemQuantity(item.id)}
                      onToggleFavorite={toggleFavorite}
                      onQuickAdd={(d) => addToCart(d, 1)}
                      onIncrement={incrementItem}
                      onDecrement={decrementItem}
                      onSelectDish={setSelectedDish}
                      compactWidth
                    />
                  ))}
                </div>
              )}
            </section>

            {/* 5B. Popular Restaurants in Berhampur */}
            <section aria-label="Popular restaurants" className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-display font-extrabold text-[19px] sm:text-[22px] text-[#1F1815]">
                    Popular Restaurants
                  </h2>
                  <p className="text-[12px] sm:text-[13px] text-[#786860]">
                    Fresh kitchens across Berhampur, Odisha
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTab('menu')}
                  className="inline-flex items-center gap-1 text-[13px] font-bold text-[#1F1815] hover:text-[#E84B20] transition-colors whitespace-nowrap"
                >
                  <span>View All</span>
                  <ArrowRight className="w-4 h-4 text-[#E84B20]" />
                </button>
              </div>

              <div className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-5 md:overflow-visible md:pb-0">
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    onSelect={setSelectedRestaurant}
                    compactWidth
                  />
                ))}
              </div>
            </section>

            {/* 6. Special Offers Promotional Banner */}
            <SpecialOfferBanner onOrderNow={() => handleSelectTab('offers')} />

            {/* Subtle Desktop/Mobile Brand Footer */}
            <footer className="pt-4 pb-2 border-t border-[#EEDEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#786860]">
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-[#1F1815]">QUICK PLATTER</span>
                <span aria-hidden="true">·</span>
                <span>Good Food. Right Around You.</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#E84B20]" />
                  Berhampur, Odisha
                </span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => handleSelectTab('offers')}
                  className="inline-flex items-center gap-1 font-semibold text-[#E84B20] hover:underline"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Code BERHAMPUR30
                </button>
              </div>
            </footer>
          </main>
        )}
      </div>

      {/* 7. Fixed Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        activeOrdersCount={activeOrdersCount}
      />

      {/* Interactive Overlays */}
      {selectedDish && (
        <DishDetailModal
          item={selectedDish}
          isFavorite={favorites.includes(selectedDish.id)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setSelectedDish(null)}
          onAddToCart={addToCart}
        />
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        selectedArea={selectedArea}
        onUpdateQty={updateCartKeyQty}
        onRemoveItem={removeCartKey}
        onClearCart={() => setCart([])}
        appliedPromoCode={appliedPromoCode}
        onApplyPromoCode={setAppliedPromoCode}
        isSubmitting={isPlacingOrder}
        onPlaceOrder={handlePlaceOrder}
      />

      <MenuDrawer
        isOpen={menuDrawerOpen}
        onClose={() => setMenuDrawerOpen(false)}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        selectedArea={selectedArea}
        onOpenAreaPicker={() => setAreaPickerOpen(true)}
      />

      <NotificationsModal
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
        }
        onSelectNotification={(notif) => {
          setNotifications((prev) =>
            prev.map((n) => (n.id === notif.id ? { ...n, unread: false } : n)),
          );
          if (notif.actionTab) {
            handleSelectTab(notif.actionTab);
          }
        }}
      />

      <AreaPickerModal
        isOpen={areaPickerOpen}
        onClose={() => setAreaPickerOpen(false)}
        selectedArea={selectedArea}
        onSelectArea={(area) => {
          setSelectedArea(area);
          showToast(`Delivery area set to ${area}`);
        }}
      />

      {/* Subtle Action Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#1F1815] text-white text-[13px] font-semibold shadow-xl flex items-center gap-2 whitespace-nowrap"
        >
          <CheckCircle2 className="w-4 h-4 text-[#E84B20]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
