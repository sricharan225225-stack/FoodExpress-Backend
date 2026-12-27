import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Bike, Compass, LogIn, MapPin, ShoppingBag, Store, UtensilsCrossed } from "lucide-react";

import type { FoodRole } from "@/lib/foodexpress-state";

type NavItem = { id: string; label: string; icon: typeof Compass };

type AppShellProps = {
  role: FoodRole;
  profileName: string;
  activeSection: string;
  navItems: NavItem[];
  onSectionChange: (section: string) => void;
  headerAction: ReactNode;
  children: ReactNode;
};

const dashboards = [
  { id: "customer", label: "Customer", to: "/", icon: ShoppingBag },
  { id: "restaurant", label: "Restaurant", to: "/restaurant", icon: Store },
  { id: "delivery", label: "Delivery partner", to: "/delivery", icon: Bike },
] as const;

const roleLabels: Record<FoodRole, string> = {
  customer: "Customer dashboard",
  restaurant: "Restaurant dashboard",
  delivery: "Delivery dashboard",
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export function AppShell({
  role,
  profileName,
  activeSection,
  navItems,
  onSectionChange,
  headerAction,
  children,
}: AppShellProps) {
  return (
    <div className="app-shell">
      <aside className="app-sidebar" aria-label="FoodExpress workspace navigation">
        <Link to="/" className="brand-link" aria-label="FoodExpress home">
          <span className="brand-mark"><UtensilsCrossed size={20} strokeWidth={2.2} /></span>
          <span>FoodExpress</span>
        </Link>

        <p className="sidebar-kicker">Switch workspace</p>
        <nav className="workspace-links" aria-label="Choose a dashboard">
          {dashboards.map((dashboard) => {
            const Icon = dashboard.icon;
            return (
              <Link
                key={dashboard.id}
                to={dashboard.to}
                className="workspace-link"
                aria-current={dashboard.id === role ? "page" : undefined}
              >
                <Icon className="nav-icon" size={17} />
                <span>{dashboard.label}</span>
              </Link>
            );
          })}
        </nav>

        <p className="sidebar-kicker">{roleLabels[role]}</p>
        <nav className="sidebar-nav" aria-label={`${roleLabels[role]} sections`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className="side-nav-item"
                aria-current={activeSection === item.id ? "page" : undefined}
                onClick={() => onSectionChange(item.id)}
              >
                <Icon className="nav-icon" size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-profile">
          <span className="profile-avatar" aria-hidden="true">{initials(profileName) || "FE"}</span>
          <div className="profile-copy">
            <strong>{profileName}</strong>
            <span>{role === "customer" ? "Food lover" : role === "restaurant" ? "Restaurant team" : "On the road"}</span>
          </div>
          <Link to="/login" className="sign-in-link" aria-label="Sign in or create a profile" title="Sign in or create a profile">
            <LogIn size={16} />
          </Link>
        </div>
      </aside>

      <div className="app-content">
        <header className="topbar">
          <div className="topbar-note">
            <MapPin size={15} className="nav-icon" />
            <span>Delivering to <strong>Brooklyn, NY</strong></span>
          </div>
          <div className="topbar-actions">
            <span className="demo-chip">Sample workspace</span>
            {headerAction}
          </div>
        </header>

        <nav className="mobile-workspaces" aria-label="Choose a dashboard">
          {dashboards.map((dashboard) => {
            const Icon = dashboard.icon;
            return (
              <Link
                key={dashboard.id}
                to={dashboard.to}
                className="workspace-link"
                aria-current={dashboard.id === role ? "page" : undefined}
              >
                <Icon className="nav-icon" size={15} />
                <span>{dashboard.label}</span>
              </Link>
            );
          })}
        </nav>

        <main className="main-content">{children}</main>
        <footer className="page-footer">FoodExpress demo · Sample orders and menu data are not saved after refresh.</footer>
      </div>
    </div>
  );
}

export type { NavItem };