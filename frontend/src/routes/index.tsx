import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowDown, ArrowUp, Check, ChevronRight, Clock3, Flame, Heart, MapPin, Minus,
  Plus, Search, ShoppingBag, Sparkles, Star, UtensilsCrossed, X,
} from "lucide-react";

import { AppShell } from "@/components/foodexpress/app-shell";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader,
  DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { useFoodExpress, type DemoOrder, type FoodItem, type OrderStatus } from "@/lib/foodexpress-state";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Order local favorites · FoodExpress" },
      { name: "description", content: "Browse neighborhood restaurants, order fresh favorites and track your FoodExpress delivery." },
      { property: "og:title", content: "Order local favorites · FoodExpress" },
      { property: "og:description", content: "Browse neighborhood restaurants, order fresh favorites and track your FoodExpress delivery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CustomerDashboard,
});

const categories = ["All favorites", "Burgers", "Bowls", "Pasta", "Pizza"];
const customerNav = [
  { id: "discover", label: "Discover food", icon: Search },
  { id: "orders", label: "My orders", icon: ShoppingBag },
  { id: "favorites", label: "Saved favorites", icon: Heart },
];

const statusDetails: Record<OrderStatus, { label: string; tone: string }> = {
  new: { label: "Order received", tone: "tone-warning" },
  confirmed: { label: "Confirmed", tone: "tone-success" },
  preparing: { label: "Preparing", tone: "tone-warning" },
  ready: { label: "Ready for pickup", tone: "tone-success" },
  "picked-up": { label: "On the way", tone: "tone-warning" },
  delivered: { label: "Delivered", tone: "tone-muted" },
  rejected: { label: "Not accepted", tone: "tone-muted" },
};

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function TrackingSteps({ status }: { status: OrderStatus }) {
  const steps: { id: OrderStatus; label: string }[] = [
    { id: "confirmed", label: "Confirmed" },
    { id: "preparing", label: "Preparing" },
    { id: "picked-up", label: "On the way" },
    { id: "delivered", label: "Delivered" },
  ];
  const completedThrough = status === "delivered" ? 3 : status === "picked-up" ? 2 : status === "ready" ? 1 : status === "preparing" ? 1 : status === "confirmed" ? 0 : -1;

  return (
    <ol className="tracking-steps" aria-label="Order progress">
      {steps.map((step, index) => {
        const complete = index <= completedThrough;
        return (
          <li key={step.id} className={`tracking-step${complete ? " is-complete" : ""}`}>
            <span className="step-dot">{complete ? <Check size={12} /> : <span aria-hidden="true">{index + 1}</span>}</span>
            <span>{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}

function OrderCard({ order }: { order: DemoOrder }) {
  const status = statusDetails[order.status];
  return (
    <article className="order-card" aria-label={`Order ${order.id}`}>
      <div className="order-card-top">
        <div>
          <h3>{order.restaurantName}</h3>
          <p className="order-caption">Order {order.id} · {order.createdAt}</p>
        </div>
        <span className={`status-badge ${status.tone}`}><span aria-hidden="true">●</span>{status.label}</span>
      </div>
      <p className="order-caption">{order.items.map((item) => `${item.quantity} × ${item.name}`).join(", ")}</p>
      <TrackingSteps status={order.status} />
      <div className="order-card-top">
        <span className="order-caption"><Clock3 size={13} className="inline align-[-2px]" /> {order.eta}</span>
        <strong>{formatPrice(order.total)}</strong>
      </div>
    </article>
  );
}

function CartDialog() {
  const { cart, adjustCartQuantity, placeOrders } = useFoodExpress();
  const [submittedOrder, setSubmittedOrder] = useState<DemoOrder[] | null>(null);
  const subtotal = cart.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const itemCount = cart.reduce((sum, line) => sum + line.quantity, 0);

  const completeCheckout = () => {
    const orders = placeOrders();
    if (orders.length > 0) {
      setSubmittedOrder(orders);
      toast.success("Your sample order is on its way to the restaurant.");
    }
  };

  return (
    <Dialog onOpenChange={(open) => { if (!open) setSubmittedOrder(null); }}>
      <DialogTrigger asChild>
        <Button className="relative" aria-label={`Open cart, ${itemCount} items`}>
          <ShoppingBag size={16} />
          <span className="hidden sm:inline">Your cart</span>
          {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{submittedOrder ? "Order placed" : "Your cart"}</DialogTitle>
          <DialogDescription>
            {submittedOrder ? "A sample order has been added to the customer and restaurant dashboards." : `${itemCount} ${itemCount === 1 ? "item" : "items"} from your neighborhood favorites.`}
          </DialogDescription>
        </DialogHeader>
        {submittedOrder ? (
          <div className="empty-state min-h-0 border-0">
            <span className="stat-icon"><Check size={19} /></span>
            <div>
              <strong>Nice choice!</strong>
              <p>{submittedOrder.length} sample order{submittedOrder.length === 1 ? "" : "s"} added to My orders. Estimated delivery is 25–35 minutes.</p>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="empty-state">
            <div><ShoppingBag size={24} /><strong>Your cart is waiting</strong><span>Add something delicious from the menu.</span></div>
          </div>
        ) : (
          <div className="cart-lines">
            {cart.map((line) => (
              <div className="cart-line" key={line.id}>
                <img src={line.image} alt="" width={72} height={72} />
                <div className="cart-line-copy">
                  <strong>{line.name}</strong>
                  <span>{line.restaurant} · {formatPrice(line.price)}</span>
                  <div className="quantity-controls" aria-label={`Quantity of ${line.name}`}>
                    <button type="button" aria-label={`Remove one ${line.name}`} onClick={() => adjustCartQuantity(line.id, -1)}><Minus size={13} /></button>
                    <span>{line.quantity}</span>
                    <button type="button" aria-label={`Add one ${line.name}`} onClick={() => adjustCartQuantity(line.id, 1)}><Plus size={13} /></button>
                  </div>
                </div>
                <strong className="cart-line-price">{formatPrice(line.price * line.quantity)}</strong>
              </div>
            ))}
            <div className="cart-subtotal"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <p className="cart-hint">Delivery and taxes are not included in this sample checkout.</p>
          </div>
        )}
        <DialogFooter>
          {submittedOrder ? (
            <DialogClose asChild><Button>Keep browsing</Button></DialogClose>
          ) : cart.length > 0 ? (
            <Button className="w-full sm:w-auto" onClick={completeCheckout}>Place sample order · {formatPrice(subtotal)}</Button>
          ) : (
            <DialogClose asChild><Button variant="outline">Close</Button></DialogClose>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function FoodCard({ item, onAdd, isFavorite, onToggleFavorite }: {
  item: FoodItem;
  onAdd: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img
          className="food-image"
          src={item.image}
          alt={item.name}
          width={640}
          height={500}
          loading="lazy"
        />
        <button className="favorite-button" type="button" aria-label={`${isFavorite ? "Remove" : "Add"} ${item.name} ${isFavorite ? "from" : "to"} favorites`} aria-pressed={isFavorite} onClick={onToggleFavorite}>
          <Heart size={15} fill={isFavorite ? "currentColor" : "none"} />
        </button>
        <span className="food-rating"><Star size={12} fill="currentColor" /> {item.rating.toFixed(1)}</span>
      </div>
      <div className="food-card-copy">
        <div className="food-card-title-row"><h3>{item.name}</h3></div>
        <p>{item.description}</p>
        <div className="food-meta-row">
          <span><span className="food-price">{formatPrice(item.price)}</span><br /><span className="restaurant-name">{item.restaurant}</span></span>
          <Button size="icon" aria-label={`Add ${item.name} to cart`} onClick={onAdd} disabled={!item.available}>
            {item.available ? <Plus size={16} /> : <X size={15} />}
          </Button>
        </div>
      </div>
    </article>
  );
}

function CustomerDashboard() {
  const { menuItems, orders, profiles, addToCart } = useFoodExpress();
  const profileName = profiles.customer;
  const [section, setSection] = useState("discover");
  const [category, setCategory] = useState("All favorites");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>(["salmon-poke"]);
  const availableItems = menuItems.filter((item) => item.available);
  const visibleItems = useMemo(() => availableItems.filter((item) => {
    const matchesCategory = category === "All favorites" || item.category === category;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${item.name} ${item.description} ${item.restaurant} ${item.category}`.toLowerCase().includes(query);
    const matchesSection = section !== "favorites" || favorites.includes(item.id);
    return matchesCategory && matchesSearch && matchesSection;
  }), [availableItems, category, favorites, search, section]);
  const customerOrders = orders.filter((order) => order.customerName === profileName);
  const activeOrders = customerOrders.filter((order) => !["delivered", "rejected"].includes(order.status));

  return (
    <AppShell
      role="customer"
      profileName={profileName}
      activeSection={section}
      navItems={customerNav}
      onSectionChange={setSection}
      headerAction={<CartDialog />}
    >
      {section !== "orders" ? (
        <>
          {section === "discover" && (
            <section className="hero-card" aria-label="Discover good food nearby">
              <img className="hero-photo" src="/food/crispy--burger.jpg" alt="Freshly made burger and fries" width={1024} height={1024} fetchPriority="high" />
              <div className="hero-copy">
                <span className="hero-label"><Sparkles size={13} /> Good food, close by</span>
                <h1 className="hero-title">A little joy,<br /><span>delivered.</span></h1>
                <p>Find your new favorite from the neighborhood spots that make Brooklyn delicious.</p>
                <label className="hero-search">
                  <Search size={17} />
                  <input aria-label="Search dishes or restaurants" placeholder="Try ‘pasta’ or ‘Bluebird’" value={search} onChange={(event) => setSearch(event.currentTarget.value)} />
                  {search && <button className="clear-search" type="button" aria-label="Clear search" onClick={() => setSearch("")}><X size={14} /></button>}
                </label>
              </div>
            </section>
          )}

          <div className="section-heading">
            <div>
              <h2>{section === "favorites" ? "Your saved favorites" : "A few local favorites"}</h2>
              <p>{section === "favorites" ? "The dishes you love, all in one place." : "Fresh picks from the kitchens around your corner."}</p>
            </div>
            {section === "discover" && <span className="delivery-time"><Clock3 size={14} /> 25–35 min near you</span>}
          </div>

          <div className="category-strip" role="group" aria-label="Food categories">
            {categories.map((name, index) => (
              <button key={name} type="button" className="category-chip" aria-pressed={category === name} onClick={() => setCategory(name)}>
                {index === 0 ? <Sparkles size={15} /> : index === 1 ? <Flame size={15} /> : <span aria-hidden="true">{index === 2 ? "🥗" : index === 3 ? "🍝" : "🍕"}</span>}
                {name}
              </button>
            ))}
          </div>

          {visibleItems.length > 0 ? (
            <div className="food-grid" aria-label="Menu items">
              {visibleItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onAdd={() => { addToCart(item); toast.success(`${item.name} added to your cart.`); }}
                  isFavorite={favorites.includes(item.id)}
                  onToggleFavorite={() => setFavorites((current) => current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id])}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state"><div><Search size={23} /><strong>No dishes found</strong><span>Try a different search or category.</span></div></div>
          )}

          {section === "discover" && (
            <section>
              <div className="section-heading">
                <div><h2>Neighborhood kitchens</h2><p>Meet the people cooking around the corner.</p></div>
                <span className="delivery-time"><MapPin size={14} /> Brooklyn, NY</span>
              </div>
              <div className="restaurant-grid">
                {[
                  { name: "Firestone Grill", kind: "Comfort food · Burgers", item: availableItems.find((food) => food.id === "crispy-") },
                  { name: "Bluebird Poke", kind: "Fresh bowls · Hawaiian", item: availableItems.find((food) => food.id === "salmon-poke") },
                  { name: "Sage & Stone", kind: "Italian · Seasonal", item: availableItems.find((food) => food.id === "mushroom-tagliatelle") },
                ].map((restaurant) => restaurant.item && (
                  <article className="restaurant-card" key={restaurant.name}>
                    <img src={restaurant.item.image} alt="" width={184} height={168} loading="lazy" />
                    <div><h3>{restaurant.name}</h3><p>{restaurant.kind}</p><div className="restaurant-meta"><span><Star size={12} fill="currentColor" /> {restaurant.item.rating.toFixed(1)}</span><span>·</span><span>25–35 min</span></div></div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <>
          <div className="screen-heading">
            <div><p className="eyebrow">Your FoodExpress</p><h1 className="page-title">Your orders</h1><p className="page-subtitle">Follow the good stuff from the kitchen right to your door.</p></div>
          </div>
          <div className="order-stack" aria-label="Order history">
            {customerOrders.map((order) => <OrderCard key={order.id} order={order} />)}
            {customerOrders.length === 0 && <div className="empty-state"><div><ShoppingBag size={24} /><strong>No orders yet</strong><span>Your next delicious meal is just a browse away.</span></div></div>}
          </div>
        </>
      )}
      {activeOrders.length > 0 && section === "discover" && (
        <section className="active-order-peek" aria-label="Order in progress">
          <div><span className="eyebrow">A little update</span><h2>Your food is getting ready</h2><p>{activeOrders[0]?.restaurantName} · {activeOrders[0]?.eta}</p></div>
          <button type="button" className="text-action" onClick={() => setSection("orders")}>Track order <ChevronRight size={15} /></button>
        </section>
      )}
    </AppShell>
  );
}