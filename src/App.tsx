import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { CartDrawer } from './components/CartDrawer';
import { CategoryRail } from './components/CategoryRail';
import { DishCard } from './components/DishCard';
import { DishDetailModal } from './components/DishDetailModal';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { OrderConfirmationView } from './components/OrderConfirmationView';
import { OrdersView } from './components/OrdersView';
import { AreaPickerModal, NotificationsModal } from './components/Overlays';
import { PickupMapView } from './components/PickupMapView';
import { ProfileView } from './components/ProfileView';
import { RestaurantCard } from './components/RestaurantCard';
import { RestaurantMenuView } from './components/RestaurantMenuView';
import { DietFilter, SortOption } from './components/SearchFilterBar';
import { SearchExploreView } from './components/SearchExploreView';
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
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    loadStored('qp_recent_restaurants', ['rest-nizam', 'rest-brick']),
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
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [areaPickerOpen, setAreaPickerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('qp_area', JSON.stringify(selectedArea));
      window.localStorage.setItem('qp_user_name', JSON.stringify(userName));
      window.localStorage.setItem('qp_favorites', JSON.stringify(favorites));
      window.localStorage.setItem('qp_recent_restaurants', JSON.stringify(recentlyViewedIds));
      window.localStorage.setItem('qp_cart', JSON.stringify(cart));
      window.localStorage.setItem('qp_orders', JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedArea, userName, favorites, recentlyViewedIds, cart, orders]);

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
    showToast(`Added ${item.name} to your order`);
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

  const openRestaurant = (rest: Restaurant) => {
    setConfirmedOrderId(null);
    setSelectedRestaurant(rest);
    setRecentlyViewedIds((prev) => [rest.id, ...prev.filter((id) => id !== rest.id)].slice(0, 4));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const restaurantDeliveryMap = useMemo(() => {
    const map = new Map<string, number>();
    RESTAURANTS.forEach((r) => map.set(r.id, r.deliveryMinutes));
    return map;
  }, []);

  const restaurantDistanceMap = useMemo(() => {
    const map = new Map<string, number>();
    RESTAURANTS.forEach((r) => map.set(r.id, r.distanceKm));
    return map;
  }, []);

  const filteredRestaurants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = RESTAURANTS.filter((rest) => {
      if (selectedCategory !== 'All Items' && !rest.cuisines.includes(selectedCategory)) {
        return false;
      }
      if (dietFilter === 'veg' && !rest.isPureVeg) {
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
      return (
        Number(Boolean(b.isPopular)) - Number(Boolean(a.isPopular)) ||
        b.reviewCount - a.reviewCount
      );
    });
  }, [selectedCategory, dietFilter, searchQuery, sortBy, restaurantDeliveryMap]);

  const staffPicks = useMemo(() => {
    if (selectedCategory === 'All Items' && !searchQuery.trim() && dietFilter === 'all') {
      return filteredDishes.slice(0, 8);
    }
    return filteredDishes;
  }, [filteredDishes, selectedCategory, searchQuery, dietFilter]);

  const recentlyViewedRestaurants = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => RESTAURANTS.find((r) => r.id === id))
        .filter((r): r is Restaurant => Boolean(r)),
    [recentlyViewedIds],
  );

  const favoriteItems = useMemo(
    () => MENU_ITEMS.filter((item) => favorites.includes(item.id)),
    [favorites],
  );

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
        openRestaurant(rest);
        return;
      }
    }
    setSelectedCategory(category);
    setActiveTab('search');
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
          message: `Your order (₹${newOrder.total}) is heading to ${details.address}. Estimated arrival in 24 mins.`,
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
    showToast(`Added ${order.items.length} items from Order #${order.id} to your order`);
  };

  return (
    <div className="min-h-screen bg-[#F8F8FA] text-[#141416] pb-20 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-5">
        <Header
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          selectedArea={selectedArea}
          onOpenAreaPicker={() => setAreaPickerOpen(true)}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          unreadNotifications={unreadNotifications}
          cartCount={cartCount}
          cartTotal={cartTotal}
        />

        {/* Active Screen Router */}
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
        ) : activeTab === 'pickup' ? (
          <PickupMapView
            restaurants={RESTAURANTS}
            selectedArea={selectedArea}
            onSelectRestaurant={openRestaurant}
          />
        ) : activeTab === 'search' ? (
          <SearchExploreView
            query={searchQuery}
            onQueryChange={setSearchQuery}
            dietFilter={dietFilter}
            onDietFilterChange={setDietFilter}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            filtersOpen={filtersOpen}
            onToggleFilters={() => setFiltersOpen((o) => !o)}
            categories={CATEGORY_ITEMS}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            recentlyViewedRestaurants={recentlyViewedRestaurants}
            restaurants={filteredRestaurants}
            dishes={filteredDishes}
            onSelectRestaurant={openRestaurant}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            getItemQuantity={getItemQuantity}
            onQuickAdd={(d) => addToCart(d, 1)}
            onIncrement={incrementItem}
            onDecrement={decrementItem}
            onSelectDish={setSelectedDish}
            restaurantDistanceMap={restaurantDistanceMap}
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
            onBrowseMenu={() => handleSelectTab('search')}
          />
        ) : activeTab === 'account' ? (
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
        ) : (
          /* HOME VIEW — Matching Center Phone Screen in Reference */
          <main className="space-y-5 sm:space-y-6">
            {/* Dark Obsidian Hero Carousel */}
            <HeroCarousel slides={HERO_SLIDES} onOrderNow={handleHeroOrderNow} />

            {/* Category Horizontal Pill Chips */}
            <CategoryRail
              categories={CATEGORY_ITEMS}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onSeeAll={() => handleSelectTab('search')}
            />

            {/* Staff Picks Horizontal / Grid Cards */}
            <section aria-label="Staff picks" className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display font-bold text-[17px] sm:text-[19px] text-[#141416]">
                  {selectedCategory === 'All Items' ? 'Staff Picks' : `${selectedCategory} Picks`}
                </h2>

                <button
                  type="button"
                  onClick={() => handleSelectTab('search')}
                  className="text-[12.5px] font-semibold text-[#F25B24] hover:underline whitespace-nowrap"
                >
                  See all
                </button>
              </div>

              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1.5 md:grid md:grid-cols-3 lg:grid-cols-4 md:gap-4 md:overflow-visible md:pb-0">
                {staffPicks.map((item) => (
                  <DishCard
                    key={item.id}
                    item={item}
                    isFavorite={favorites.includes(item.id)}
                    quantityInCart={getItemQuantity(item.id)}
                    distanceLabel={`${(restaurantDistanceMap.get(item.restaurantId) ?? 0.5).toFixed(1)}km · ${item.prepTime}`}
                    onToggleFavorite={toggleFavorite}
                    onQuickAdd={(d) => addToCart(d, 1)}
                    onIncrement={incrementItem}
                    onDecrement={decrementItem}
                    onSelectDish={setSelectedDish}
                    compactWidth
                  />
                ))}
              </div>
            </section>

            {/* All Stores Section */}
            <section aria-label="All stores" className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display font-bold text-[17px] sm:text-[19px] text-[#141416]">
                  All Stores
                </h2>

                <button
                  type="button"
                  onClick={() => handleSelectTab('pickup')}
                  className="text-[12.5px] font-semibold text-[#F25B24] hover:underline whitespace-nowrap"
                >
                  See all
                </button>
              </div>

              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1.5 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-4 md:overflow-visible md:pb-0">
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    onSelect={openRestaurant}
                    compactWidth
                  />
                ))}
              </div>
            </section>

            {/* Clean Footer */}
            <footer className="pt-4 pb-2 border-t border-[#E6E6EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#71717A]">
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-[#141416]">QUICK PLATTER</span>
                <span aria-hidden="true">·</span>
                <span>Good Food. Right Around You.</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#F25B24]" />
                  Berhampur, Odisha
                </span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    setAppliedPromoCode('BERHAMPUR30');
                    setCartOpen(true);
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-[#F25B24] hover:underline"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Code BERHAMPUR30
                </button>
              </div>
            </footer>
          </main>
        )}
      </div>

      {/* Flat 5-Tab Bottom Navigation matching Reference */}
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
          showToast(`Location set to ${area}`);
        }}
      />

      {/* Subtle Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#141416] text-white text-[13px] font-semibold shadow-xl flex items-center gap-2 whitespace-nowrap"
        >
          <CheckCircle2 className="w-4 h-4 text-[#F25B24]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
