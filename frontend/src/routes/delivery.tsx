import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowDown, ArrowUp, BadgeCheck, Bike, Check, Clock3, MapPin, Navigation,
  PackageCheck, Route as RouteIcon, ShoppingBag, Star,
} from "lucide-react";

import type { NavItem } from "@/components/foodexpress/app-shell";
import { AppShell } from "@/components/foodexpress/app-shell";
import { Button } from "@/components/ui/button";
import { useFoodExpress, type DemoOrder, type OrderAction, type OrderStatus } from "@/lib/foodexpress-state";

export const Route = createFileRoute("/delivery")({
  head: () => ({
    meta: [
      { title: "Delivery partner workspace · FoodExpress" },
      { name: "description", content: "Review sample delivery requests, update handoff status and check delivery history." },
      { property: "og:title", content: "Delivery partner workspace · FoodExpress" },
      { property: "og:description", content: "Review sample delivery requests, update handoff status and check delivery history." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DeliveryDashboard,
});

const deliveryNav: NavItem[] = [
  { id: "requests", label: "Delivery requests", icon: Navigation },
  { id: "history", label: "Delivery history", icon: RouteIcon },
];

const statusCopy: Record<OrderStatus, { label: string; tone: string }> = {
  new: { label: "Waiting for restaurant", tone: "tone-muted" },
  confirmed: { label: "Restaurant confirmed", tone: "tone-success" },
  preparing: { label: "Being prepared", tone: "tone-warning" },
  ready: { label: "Ready for pickup", tone: "tone-success" },
  "picked-up": { label: "On the way", tone: "tone-warning" },
  delivered: { label: "Delivered", tone: "tone-muted" },
  rejected: { label: "Unavailable", tone: "tone-muted" },
};

function dollars(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function DeliveryOrderCard({ order, onUpdate }: { order: DemoOrder; onUpdate: (id: string, action: OrderAction) => void }) {
  const canAccept = order.status === "ready";
  const canComplete = order.status === "picked-up";
  const status = statusCopy[order.status];

  return (
    <article className="order-card" aria-label={`Delivery order ${order.id}`}>
      <div className="order-card-top">
        <div><h3>{order.restaurantName}</h3><p className="order-caption">Order {order.id} · {order.createdAt}</p></div>
        <span className={`status-badge ${status.tone}`}><span aria-hidden="true">●</span>{status.label}</span>
      </div>
      <div className="delivery-route">
        <span className="route-line" aria-hidden="true" />
        <span className="route-pin pickup"><StoreIcon /></span>
        <div className="route-copy pickup-copy"><span>Pickup from</span><strong>{order.restaurantName}</strong><small>128 Atlantic Avenue · Brooklyn</small></div>
        <span className="route-pin dropoff"><MapPin size={14} /></span>
        <div className="route-copy dropoff-copy"><span>Deliver to</span><strong>{order.customerName}</strong><small>42 Bergen Street · Brooklyn</small></div>
      </div>
      <div className="order-card-top delivery-order-meta">
        <span className="delivery-distance"><RouteIcon size={14} /> 1.4 mi · about 12 min</span>
        <strong className="delivery-earning">{dollars(5.5)} <small>est. earnings</small></strong>
      </div>
      <div className="order-card-actions">
        {canAccept && <Button onClick={() => { onUpdate(order.id, "pickup"); toast.success(`Delivery ${order.id} accepted. Head to ${order.restaurantName}.`); }}><Bike size={15} />Accept delivery</Button>}
        {canComplete && <Button onClick={() => { onUpdate(order.id, "deliver"); toast.success(`Delivery ${order.id} marked complete.`); }}><Check size={15} />Mark delivered</Button>}
        {!canAccept && !canComplete && <span className="order-caption">{order.status === "picked-up" ? "On the way to your customer" : order.status === "delivered" ? "Great work on this delivery!" : "A restaurant will prepare the order before pickup."}</span>}
      </div>
    </article>
  );
}

function StoreIcon() {
  return <ShoppingBag size={14} />;
}

function DeliveryDashboard() {
  const { orders, profiles, updateOrder } = useFoodExpress();
  const [section, setSection] = useState("requests");
  const availableOrders = orders.filter((order) => order.status === "ready");
  const acceptedOrders = orders.filter((order) => order.status === "picked-up");
  const completedOrders = orders.filter((order) => order.status === "delivered");
  const displayedOrders = section === "history" ? completedOrders : [...availableOrders, ...acceptedOrders];
  const estimatedEarnings = completedOrders.length * 5.5 + acceptedOrders.length * 5.5;

  return (
    <AppShell
      role="delivery"
      profileName={profiles.delivery}
      activeSection={section}
      navItems={deliveryNav}
      onSectionChange={setSection}
      headerAction={<span className="rider-online"><span aria-hidden="true" />Available for requests</span>}
    >
      <div className="screen-heading">
        <div><p className="eyebrow">Delivery partner</p><h1 className="page-title">Make their day, {profiles.delivery.split(/\s+/)[0]}</h1><p className="page-subtitle">Here are the neighborhood deliveries ready for you today.</p></div>
        <span className="rider-rating"><Star size={15} fill="currentColor" /> 4.98 <span>rider rating</span></span>
      </div>

      <div className="stat-grid">
        <article className="stat-card"><div className="stat-row"><span className="stat-label">Ready nearby</span><span className="stat-icon"><PackageCheck size={17} /></span></div><strong className="stat-value">{availableOrders.length}</strong><span className="stat-change">Orders waiting for pickup</span></article>
        <article className="stat-card"><div className="stat-row"><span className="stat-label">On the road</span><span className="stat-icon"><Bike size={17} /></span></div><strong className="stat-value">{acceptedOrders.length}</strong><span className="stat-change">Your active deliveries</span></article>
        <article className="stat-card"><div className="stat-row"><span className="stat-label">Completed today</span><span className="stat-icon"><BadgeCheck size={17} /></span></div><strong className="stat-value">{completedOrders.length}</strong><span className="stat-change">Nice work out there</span></article>
        <article className="stat-card"><div className="stat-row"><span className="stat-label">Sample earnings</span><span className="stat-icon"><ArrowUp size={17} /></span></div><strong className="stat-value">{dollars(estimatedEarnings)}</strong><span className="stat-change">Based on shown demo trips</span></article>
      </div>

      <div className="delivery-summary-banner">
        <div className="delivery-banner-icon"><Bike size={20} /></div>
        <div><strong>{section === "history" ? "Every trip tells a story." : "Brooklyn is looking delicious."}</strong><p>{section === "history" ? "Your completed demo deliveries are saved in this view until refresh." : "Pick up a ready order, deliver a smile and keep the neighborhood moving."}</p></div>
        <span className="delivery-zone"><MapPin size={13} /> Brooklyn North</span>
      </div>

      <div className="section-heading">
        <div><h2>{section === "history" ? "Delivery history" : "Nearby deliveries"}</h2><p>{section === "history" ? "A record of completed sample trips." : "Ready restaurant orders and deliveries you have accepted."}</p></div>
        {section === "requests" && <span className="delivery-time"><Clock3 size={14} /> Live sample feed</span>}
      </div>

      <div className="order-stack" aria-label={section === "history" ? "Delivery history" : "Available delivery requests"}>
        {displayedOrders.map((order) => <DeliveryOrderCard key={order.id} order={order} onUpdate={updateOrder} />)}
        {displayedOrders.length === 0 && <div className="empty-state"><div><Bike size={25} /><strong>{section === "history" ? "No completed trips yet" : "You’re all caught up"}</strong><span>{section === "history" ? "Your sample delivery history will appear here after you complete a trip." : "We’ll show a delivery as soon as a restaurant marks an order ready."}</span></div></div>}
      </div>

      <p className="small-note"><ArrowDown size={13} /> Sample pickup details, customer addresses and delivery earnings are illustrative only.</p>
    </AppShell>
  );
}