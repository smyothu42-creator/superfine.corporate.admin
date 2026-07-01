import { create } from "zustand";

export interface CartLine {
  id: string;
  name: string;
  price: number;
  qty: number;
  note?: string;
}

export type PaymentMethod = "bill_later" | "pay_now";

/**
 * "Place Large Order" cart. Orders stay as drafts (charge collected at cutoff),
 * mirroring the contract behaviour: "Bill Me Later (default)".
 */
interface CartState {
  lines: CartLine[];
  payment: PaymentMethod;
  addLine: (line: CartLine) => void;
  setQty: (id: string, qty: number) => void;
  removeLine: (id: string) => void;
  setPayment: (payment: PaymentMethod) => void;
  subtotal: () => number;
}

const seedLines: CartLine[] = [
  { id: "bbq-family-style", name: "BBQ Family Style (serves 10)", price: 185, qty: 2, note: "Brisket ×2 · Jackfruit ×2" },
  { id: "quinoa-salad", name: "Quinoa Harvest Salad", price: 14, qty: 5, note: "Individual add-on" },
];

export const useCartStore = create<CartState>((set, get) => ({
  lines: seedLines,
  payment: "bill_later",
  addLine: (line) =>
    set((s) => {
      const existing = s.lines.find((l) => l.id === line.id);
      if (existing) {
        return { lines: s.lines.map((l) => (l.id === line.id ? { ...l, qty: l.qty + line.qty } : l)) };
      }
      return { lines: [...s.lines, line] };
    }),
  setQty: (id, qty) =>
    set((s) => ({
      lines: s.lines.map((l) => (l.id === id ? { ...l, qty: Math.max(0, qty) } : l)).filter((l) => l.qty > 0),
    })),
  removeLine: (id) => set((s) => ({ lines: s.lines.filter((l) => l.id !== id) })),
  setPayment: (payment) => set({ payment }),
  subtotal: () => get().lines.reduce((sum, l) => sum + l.price * l.qty, 0),
}));
