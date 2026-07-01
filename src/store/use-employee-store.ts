import { create } from "zustand";
import { employees as seedEmployees } from "@/data/employees";
import type { Employee, EmployeeStatus } from "@/data/types";

/**
 * Employee management store. Seeded with mock data; exposes the self-service
 * actions the interviews flagged as critical (add/remove, pause, OOO) so the
 * admin no longer has to email SFK support for routine changes.
 */
interface EmployeeState {
  employees: Employee[];
  search: string;
  statusFilter: EmployeeStatus | "all";
  setSearch: (search: string) => void;
  setStatusFilter: (status: EmployeeStatus | "all") => void;
  setStatus: (id: string, status: EmployeeStatus, note?: string) => void;
  filtered: () => Employee[];
}

export const useEmployeeStore = create<EmployeeState>((set, get) => ({
  employees: seedEmployees,
  search: "",
  statusFilter: "all",
  setSearch: (search) => set({ search }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setStatus: (id, status, note) =>
    set((s) => ({
      employees: s.employees.map((e) =>
        e.id === id ? { ...e, status, statusNote: note } : e,
      ),
    })),
  filtered: () => {
    const { employees, search, statusFilter } = get();
    const q = search.trim().toLowerCase();
    return employees.filter((e) => {
      const matchesStatus = statusFilter === "all" || e.status === statusFilter;
      const matchesSearch =
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  },
}));
