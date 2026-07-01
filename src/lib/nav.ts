import {
  LayoutDashboard,
  UtensilsCrossed,
  Users,
  PlusCircle,
  ClipboardList,
  Wallet,
  Bell,
  UserCog,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Extra path prefixes that should keep this item highlighted. */
  match?: string[];
};

/**
 * Primary navigation — mirrors the Corporate Admin information architecture:
 * Dashboard · Meal Program · Employee Management · Order Management ·
 * Orders & Spend · Notifications.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Meal Program", href: "/meal-program", icon: UtensilsCrossed },
  { label: "Employees", href: "/employees", icon: Users },
  { label: "Place Large Order", href: "/orders/new", icon: PlusCircle },
  { label: "All Orders", href: "/orders", icon: ClipboardList },
  { label: "Spend Report", href: "/spend", icon: Wallet },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Account & Profile", href: "/account", icon: UserCog },
];

/** Compact bottom-bar nav for mobile admin (the 5 highest-traffic tasks). */
export const MOBILE_NAV: NavItem[] = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { label: "Employees", href: "/employees", icon: Users },
  { label: "Order", href: "/orders/new", icon: PlusCircle },
  { label: "Orders", href: "/orders", icon: ClipboardList },
  { label: "Spend", href: "/spend", icon: Wallet },
];

export function isActive(pathname: string, item: NavItem) {
  if (pathname === item.href) return true;
  if (item.href !== "/dashboard" && pathname.startsWith(item.href + "/")) {
    // Don't highlight a parent item when a more specific nav item (e.g.
    // /orders/new) also matches the current path — that item owns the route.
    const moreSpecific = NAV_ITEMS.some(
      (other) =>
        other.href !== item.href &&
        other.href.startsWith(item.href + "/") &&
        (pathname === other.href || pathname.startsWith(other.href + "/")),
    );
    if (!moreSpecific) return true;
  }
  return item.match?.some((m) => pathname.startsWith(m)) ?? false;
}
