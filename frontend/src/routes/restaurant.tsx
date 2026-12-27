import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  BadgeCheck, Bike, Check, CircleDollarSign, Clock3, Eye, EyeOff, ListPlus,
  PackageCheck, Pencil, Plus, Store, Trash2, UtensilsCrossed, X,
} from "lucide-react";

import type { NavItem } from "@/components/foodexpress/app-shell";
import { AppShell } from "@/components/foodexpress/app-shell";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader,
  DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  useFoodExpress, type DemoOrder, type FoodItem, type OrderAction, type OrderStatus,
} from "@/lib/foodexpress-state";

export const Route = createFileRoute("/restaurant")({
  head: () => ({
    meta: [
      { title: "Restaurant workspace · FoodExpress" },
      { name: "description", content: "Review sample orders and manage a restaurant menu in the FoodExpress restaurant workspace." },
      { property: "og:title", content: "Restaurant workspace · FoodExpress" },
      { property: "og:description", content: "Review sample orders and manage a restaurant menu in the FoodExpress restaurant workspace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RestaurantDashboard,
});

const restaurantNav: NavItem[] = [
  { id: "orders", label: "Incoming orders", icon: PackageCheck },
  { id: "menu", label: "Menu management", icon: UtensilsCrossed },
];

const statusNames: Record<OrderStatus, string> = {
  new: "New order", confirmed: "Accepted", preparing: "Preparing", ready: "Ready for pickup",
  "picked-up": "Picked up", delivered: "Delivered", rejected: "Declined",
};

function money(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function nextAction(status: OrderStatus): { action: OrderAction; label: string; icon: typeof Check } | null {
  switch (status) {
    case "new": return { action: "accept", label: "Accept order", icon: Check };
    case "confirmed": return { action: "start-preparing", label: "Start preparing", icon: UtensilsCrossed };
    case "preparing": return { action: "mark-ready", label: "Mark ready", icon: PackageCheck };
    default: return null;
  }
}

function Stat({ icon: Icon, label, value, note }: { icon: typeof Store; label: string; value: string; note: string }) {
  return (
    <article className="stat-card">
      <div className="stat-row"><span className="stat-label">{label}</span><span className="stat-icon"><Icon size={17} /></span></div>
      <strong className="stat-value">{value}</strong><span className="stat-change">{note}</span>
    </article>
  );
}

function OrderTile({ order, onUpdate }: { order: DemoOrder; onUpdate: (id: string, action: OrderAction) => void }) {
  const action = nextAction(order.status);
  const ActionIcon = action?.icon;
  return (
    <article className="order-card" aria-label={`Customer order ${order.id}`}>
      <div className="order-card-top">
        <div><h3>{order.customerName}</h3><p className="order-caption">Order {order.id} · {order.createdAt}</p></div>
        <span className={`status-badge ${order.status === "new" ? "tone-warning" : order.status === "rejected" ? "tone-muted" : "tone-success"}`}><span aria-hidden="true">●</span>{statusNames[order.status]}</span>
      </div>
      <div className="order-line-items">
        {order.items.map((item) => <div key={item.id} className="order-line"><span>{item.quantity} × {item.name}</span><span>{money(item.price * item.quantity)}</span></div>)}
      </div>
      <div className="order-summary"><span>{order.items.reduce((sum, item) => sum + item.quantity, 0)} item(s) · {order.eta}</span><strong>{money(order.total)}</strong></div>
      {action && ActionIcon && <div className="order-card-actions">
        <Button onClick={() => { onUpdate(order.id, action.action); toast.success(`Order ${order.id} updated: ${action.label.toLowerCase()}.`); }}><ActionIcon size={15} />{action.label}</Button>
        {order.status === "new" && <Button variant="outline" onClick={() => { onUpdate(order.id, "reject"); toast("Order declined in the sample workspace."); }}><X size={15} />Decline</Button>}
      </div>}
    </article>
  );
}

function MenuItemDialog({ item, restaurantName, onSave }: { item: FoodItem | null; restaurantName: string; onSave: (item: Omit<FoodItem, "id"> & { id?: string }) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(item?.name ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [price, setPrice] = useState(item?.price.toString() ?? "");
  const [category, setCategory] = useState(item?.category ?? "Burgers");
  const [available, setAvailable] = useState(item?.available ?? true);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedPrice = Number(price);
    if (!name.trim() || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      toast.error("Add an item name and a valid price.");
      return;
    }
    const image = item?.image ?? "/food/crispy--burger.jpg";
    onSave({
      ...(item ? { id: item.id } : {}),
      name: name.trim(),
      description: description.trim() || "Freshly made in our kitchen",
      restaurant: item?.restaurant ?? restaurantName,
      category,
      rating: item?.rating ?? 4.8,
      price: parsedPrice,
      image,
      available,
    });
    toast.success(item ? `${name} updated in the sample menu.` : `${name} added to the sample menu.`);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {item ? <Button variant="outline" size="icon" aria-label={`Edit ${item.name}`} onClick={() => { setName(item.name); setDescription(item.description); setPrice(item.price.toString()); setCategory(item.category); setAvailable(item.available); }}><Pencil size={14} /></Button>
          : <Button onClick={() => { setName(""); setDescription(""); setPrice(""); setCategory("Burgers"); setAvailable(true); }}><Plus size={15} />Add menu item</Button>}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item ? "Edit menu item" : "Add a menu item"}</DialogTitle>
          <DialogDescription>Keep your menu fresh. Changes show in the sample customer dashboard.</DialogDescription>
        </DialogHeader>
        <form className="form-grid" id={item ? `edit-${item.id}` : "add-menu-item"} onSubmit={submit}>
          <div className="form-field"><label htmlFor="menu-name">Item name</label><input id="menu-name" required value={name} onChange={(event) => setName(event.currentTarget.value)} placeholder="e.g. Crispy  burger" /></div>
          <div className="form-field"><label htmlFor="menu-description">Short description</label><input id="menu-description" value={description} onChange={(event) => setDescription(event.currentTarget.value)} placeholder="Tell guests what makes it special" /></div>
          <div className="form-row">
            <div className="form-field"><label htmlFor="menu-price">Price (USD)</label><input id="menu-price" required type="number" min="0.01" step="0.01" value={price} onChange={(event) => setPrice(event.currentTarget.value)} placeholder="16.50" /></div>
            <div className="form-field"><label htmlFor="menu-category">Category</label><select id="menu-category" value={category} onChange={(event) => setCategory(event.currentTarget.value)}><option>Burgers</option><option>Bowls</option><option>Pasta</option><option>Pizza</option><option>Sides</option><option>Drinks</option></select></div>
          </div>
          <label className="availability-choice"><input type="checkbox" checked={available} onChange={(event) => setAvailable(event.currentTarget.checked)} /><span><strong>Available to order</strong><small>Guests can see this item on the sample menu.</small></span></label>
        </form>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
          <Button type="submit" form={item ? `edit-${item.id}` : "add-menu-item"}>{item ? "Save changes" : "Add item"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function RestaurantDashboard() {
  const { menuItems, orders, profiles, updateOrder, saveMenuItem, toggleMenuAvailability, removeMenuItem } = useFoodExpress();
  const restaurantName = profiles.restaurant;
  const [section, setSection] = useState("orders");
  const restaurantMenu = menuItems.filter((item) => item.restaurant === restaurantName);
  const restaurantOrders = orders.filter((order) => order.restaurantName === restaurantName);
  const incomingOrders = restaurantOrders.filter((order) => !["delivered", "rejected", "picked-up"].includes(order.status));
  const pendingCount = incomingOrders.filter((order) => order.status === "new").length;
  const preparingCount = incomingOrders.filter((order) => order.status === "preparing").length;
  const todaySales = useMemo(() => restaurantOrders.filter((order) => order.status !== "rejected").reduce((sum, order) => sum + order.total, 0), [restaurantOrders]);

  return (
    <AppShell
      role="restaurant"
      profileName={restaurantName}
      activeSection={section}
      navItems={restaurantNav}
      onSectionChange={setSection}
      headerAction={<span className="restaurant-live"><span aria-hidden="true" />Open for orders</span>}
    >
      <div className="screen-heading">
        <div><p className="eyebrow">Restaurant workspace</p><h1 className="page-title">Good afternoon, {restaurantName}</h1><p className="page-subtitle">Here’s what’s happening with your kitchen today.</p></div>
      </div>

      <div className="stat-grid">
        <Stat icon={PackageCheck} label="Orders today" value={String(restaurantOrders.length)} note={`${pendingCount} new to review`} />
        <Stat icon={Clock3} label="Being prepared" value={String(preparingCount)} note="Keep those tickets moving" />
        <Stat icon={CircleDollarSign} label="Sample sales" value={money(todaySales)} note="Across all demo orders" />
        <Stat icon={UtensilsCrossed} label="Menu items" value={String(restaurantMenu.length)} note="Manage availability below" />
      </div>

      {section === "orders" ? (
        <div className="dashboard-columns">
          <section className="panel-card">
            <div className="panel-title-row"><div><h2>Incoming orders</h2><p>{pendingCount > 0 ? `${pendingCount} new order${pendingCount === 1 ? "" : "s"} need your attention.` : "Your kitchen tickets, all in one place."}</p></div><span className="status-badge tone-warning"><span aria-hidden="true">●</span>{pendingCount} new</span></div>
            <div className="order-stack" aria-label="Incoming customer orders">
              {incomingOrders.map((order) => <OrderTile key={order.id} order={order} onUpdate={updateOrder} />)}
              {incomingOrders.length === 0 && <div className="empty-state"><div><BadgeCheck size={24} /><strong>All caught up</strong><span>New sample orders will appear here.</span></div></div>}
            </div>
          </section>
          <aside className="panel-card">
            <div className="panel-title-row"><div><h2>Quick kitchen view</h2><p>A friendly snapshot for your shift.</p></div><span className="stat-icon"><Store size={17} /></span></div>
            <div className="kitchen-hours"><span className="kitchen-dot" /><div><strong>Now serving Brooklyn</strong><p>Typical delivery: 25–35 minutes</p></div></div>
            <div className="quick-stat"><span>Waiting for acceptance</span><strong>{pendingCount}</strong></div>
            <div className="quick-stat"><span>In the kitchen</span><strong>{preparingCount}</strong></div>
            <div className="quick-stat"><span>Ready to hand off</span><strong>{restaurantOrders.filter((order) => order.status === "ready").length}</strong></div>
            <Button className="w-full mt-5" variant="outline" onClick={() => setSection("menu")}><UtensilsCrossed size={15} />Manage your menu</Button>
            <p className="small-note"><Bike size={13} /> Delivery pickup and customer updates use sample data in this preview.</p>
          </aside>
        </div>
      ) : (
        <section className="panel-card">
          <div className="panel-title-row">
            <div><h2>Your menu</h2><p>Adjust item details and availability for this sample kitchen.</p></div>
            <MenuItemDialog item={null} restaurantName={restaurantName} onSave={saveMenuItem} />
          </div>
          {restaurantMenu.length > 0 ? (
            <div className="menu-list">
              {restaurantMenu.map((item) => (
                <article className="menu-row" key={item.id}>
                  <img src={item.image} alt="" width={132} height={124} loading="lazy" />
                  <div className="menu-row-copy"><h3>{item.name}</h3><p>{item.description} · {item.category}</p><strong>{money(item.price)}</strong></div>
                  <div className="menu-row-controls">
                    <span className={`status-badge ${item.available ? "tone-success" : "tone-muted"}`}>{item.available ? "Available" : "Hidden"}</span>
                    <Button variant="outline" size="icon" aria-label={`${item.available ? "Hide" : "Show"} ${item.name}`} onClick={() => { toggleMenuAvailability(item.id); toast.success(`${item.name} availability updated.`); }}>{item.available ? <EyeOff size={14} /> : <Eye size={14} />}</Button>
                    <MenuItemDialog item={item} restaurantName={restaurantName} onSave={saveMenuItem} />
                    <Button variant="outline" size="icon" aria-label={`Delete ${item.name}`} onClick={() => { removeMenuItem(item.id); toast.success(`${item.name} removed from the sample menu.`); }}><Trash2 size={14} /></Button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><div><ListPlus size={24} /><strong>Your menu is ready for something new</strong><span>Add the first item to your sample kitchen menu.</span></div></div>
          )}
        </section>
      )}
    </AppShell>
  );
}