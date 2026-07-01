import type { Order } from "./types";

export const orders: Order[] = [
  {
    id: "ORD-2870",
    employee: "Corp Admin",
    items: "BBQ Family Style ×2 · Salad ×5",
    type: "family_style",
    date: "Jun 14",
    deliveryTime: "12:00",
    total: 440.0,
    status: "confirmed",
    invoice: "pending",
    location: "HQ Floor 3",
    discount: 44.0,
  },
  {
    id: "ORD-2858",
    employee: "Sarah Chen",
    items: "BBQ Brisket Bowl",
    type: "individual",
    date: "Jun 13",
    deliveryTime: "12:00",
    total: 18.5,
    status: "confirmed",
    invoice: "pending",
    location: "HQ Floor 3",
  },
  {
    id: "ORD-2851",
    employee: "Dana Park",
    items: "Chicken Shawarma Wrap",
    type: "individual",
    date: "Jun 13",
    deliveryTime: "12:00",
    total: 16.0,
    status: "on_the_way",
    invoice: "pending",
    location: "HQ Floor 3",
  },
  {
    id: "ORD-2847",
    employee: "Sarah Chen",
    items: "Quinoa Harvest Salad",
    type: "individual",
    date: "Jun 12",
    deliveryTime: "12:00",
    total: 15.0,
    status: "delivered",
    invoice: "invoiced",
    location: "HQ Floor 3",
  },
  {
    id: "ORD-2830",
    employee: "Neptune Team",
    items: "BBQ Family Style ×1",
    type: "family_style",
    date: "Jun 11",
    total: 320.0,
    status: "delivered",
    invoice: "paid",
    location: "Loading Dock",
    discount: 32.0,
  },
  {
    id: "ORD-2815",
    employee: "James Alvarez",
    items: "Chicken Shawarma Wrap",
    type: "individual",
    date: "Jun 10",
    total: 16.0,
    status: "delivered",
    invoice: "paid",
    location: "HQ Floor 3",
  },
];

/** Today's active orders shown on the dashboard. */
export const activeOrders = orders.filter(
  (o) => o.status === "confirmed" || o.status === "on_the_way",
);

export const spendByMonth = [
  { month: "Jun (to date)", amount: 4380 },
  { month: "May", amount: 5920 },
  { month: "Apr", amount: 5440 },
];
