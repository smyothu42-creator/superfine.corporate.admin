/** Shared domain types for the Corporate Admin product. */

export type EmployeeStatus = "active" | "paused" | "ooo" | "deactivated";
export type OrderStatus = "draft" | "confirmed" | "on_the_way" | "delivered" | "cancelled";
export type InvoiceStatus = "pending" | "invoiced" | "paid";
export type OrderType = "individual" | "family_style";
export type DietaryTag = "Vegan" | "Vegetarian" | "Halal" | "Gluten-Free" | "Nut-Free";

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  location: string;
  status: EmployeeStatus;
  statusNote?: string;
  payLater: boolean;
  autoOrder: boolean;
  dietary: DietaryTag[];
  allergens: string[];
  utensils: boolean;
  orderedToday: boolean;
  spendMtd: number;
  subsidyUsedMtd: number;
  employeePaidMtd: number;
  ordersMtd: number;
}

export interface Nutrition {
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fat: number; // grams
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  allergens: string;
  tags: DietaryTag[] | string[];
  price: number;
  type: OrderType;
  serves?: number;
  /** Full ingredient list (item detail). */
  ingredients?: string;
  /** Nutrition facts / macros (item detail). */
  nutrition?: Nutrition;
  /** Limited-time seasonal item. */
  seasonal?: boolean;
}

export interface Order {
  id: string;
  employee: string;
  items: string;
  type: OrderType;
  date: string;
  deliveryTime?: string;
  total: number;
  status: OrderStatus;
  invoice: InvoiceStatus;
  location: string;
  /** Discount applied to this order (e.g. volume / loyalty), in dollars. */
  discount?: number;
}

/** A corporate admin user — a company can have several. */
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  jobTitle: string;
  /** The primary account holder cannot be removed. */
  primary: boolean;
}

/** A saved delivery address / office location with drop-off details. */
export interface OfficeLocation {
  id: string;
  name: string;
  address: string;
  /** Anything other than the address: floor, desk, dock, etc. */
  deliveryInstructions: string;
  parking: string;
  mapLink: string;
  /** The default address used for new orders. */
  isDefault: boolean;
}

export interface CompanyProfile {
  name: string;
  platform: string;
  location: string;
  adminName: string;
  adminEmail: string;
  adminPhone: string;
  subsidyPerDay: number;
  mealAllowance: string;
  individualCutoff: string;
  familyCutoff: string;
  deliveryWindow: string;
  deliveryLocations: string[];
  utensilsPolicy: string;
  pricingTier: string;
  monthlyBudget: number;
  spendThisMonth: number;
  outstandingInvoice: number;
  invoiceDue: string;
  /** Billing + contract details (Account & Profile). */
  billingAddress: string;
  admins: AdminUser[];
  offices: OfficeLocation[];
  contractStart: string;
  contractRenewal: string;
  contractTier: string;
  utensilPrice: string;
}
