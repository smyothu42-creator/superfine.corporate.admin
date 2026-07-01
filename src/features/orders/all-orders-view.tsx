"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Flag } from "lucide-react";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FilterBar } from "@/components/ui/filter-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { orders } from "@/data/orders";
import { company } from "@/data/company";
import { formatCurrency } from "@/lib/utils";
import type { InvoiceStatus, OrderStatus } from "@/data/types";

const STATUS_META: Record<OrderStatus, { tone: "neutral" | "info" | "success" | "danger"; label: string }> = {
  draft: { tone: "neutral", label: "Draft" },
  confirmed: { tone: "info", label: "Confirmed" },
  on_the_way: { tone: "info", label: "On the Way" },
  delivered: { tone: "success", label: "Delivered" },
  cancelled: { tone: "danger", label: "Cancelled" },
};

const INVOICE_META: Record<InvoiceStatus, { tone: "warning" | "success"; label: string }> = {
  pending: { tone: "warning", label: "Pending" },
  invoiced: { tone: "success", label: "Invoiced" },
  paid: { tone: "success", label: "Paid" },
};

export function AllOrdersView() {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<OrderStatus | "all">("all");
  const [type, setType] = React.useState<"all" | "individual" | "family_style">("all");
  const [location, setLocation] = React.useState("all");

  const rows = orders.filter((o) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.employee.toLowerCase().includes(q) ||
      o.items.toLowerCase().includes(q);
    const matchesStatus = status === "all" || o.status === status;
    const matchesType = type === "all" || o.type === type;
    const matchesLocation = location === "all" || o.location === location;
    return matchesQuery && matchesStatus && matchesType && matchesLocation;
  });

  const hasFilters = query.trim() !== "" || status !== "all" || type !== "all" || location !== "all";

  function clearFilters() {
    setQuery("");
    setStatus("all");
    setType("all");
    setLocation("all");
  }

  return (
    <div className="space-y-4">
      <FilterBar>
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by employee, item, order ID…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={type} onChange={(e) => setType(e.target.value as typeof type)} className="sm:w-40">
          <option value="all">All Types</option>
          <option value="individual">Individual</option>
          <option value="family_style">Family Style</option>
        </Select>
        <Select value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className="sm:w-40">
          <option value="all">All Statuses</option>
          <option value="draft">Draft</option>
          <option value="confirmed">Confirmed</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </Select>
        <Select value={location} onChange={(e) => setLocation(e.target.value)} className="sm:w-44">
          <option value="all">All Locations</option>
          {company.deliveryLocations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </Select>
        <Select className="sm:w-40" defaultValue="week">
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="last">Last Month</option>
        </Select>
      </FilterBar>

      <div className="flex items-center justify-between text-[13px]">
        <p className="text-muted-foreground" aria-live="polite">
          Showing <span className="font-semibold text-foreground nums">{rows.length}</span> of{" "}
          <span className="nums">{orders.length}</span> orders
        </p>
        {hasFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="hidden md:block">
        <Table>
          <THead>
            <TR>
              <TH>Order ID</TH>
              <TH>Employee</TH>
              <TH>Item(s)</TH>
              <TH>Date</TH>
              <TH>Discount</TH>
              <TH>Total</TH>
              <TH>Invoice</TH>
              <TH>Status</TH>
              <TH className="text-right">Actions</TH>
            </TR>
          </THead>
          <TBody>
            {rows.map((o) => (
              <TR key={o.id}>
                <TD className="font-medium nums">#{o.id}</TD>
                <TD>{o.employee}</TD>
                <TD className="max-w-[220px] truncate text-muted-foreground">{o.items}</TD>
                <TD>{o.date}</TD>
                <TD className="nums">
                  {o.discount ? (
                    <span className="text-success">−{formatCurrency(o.discount)}</span>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TD>
                <TD className="nums">{formatCurrency(o.total)}</TD>
                <TD>
                  <Badge tone={INVOICE_META[o.invoice].tone}>{INVOICE_META[o.invoice].label}</Badge>
                </TD>
                <TD>
                  <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
                </TD>
                <TD className="text-right">
                  <span className="flex justify-end gap-1.5">
                    {o.status === "confirmed" || o.status === "draft" ? (
                      <Button variant="ghost" size="sm">Edit</Button>
                    ) : null}
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/orders/flag?order=${o.id}`} aria-label={`Flag issue with ${o.id}`}>
                        <Flag className="size-4" />
                      </Link>
                    </Button>
                  </span>
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-2 md:hidden">
        {rows.map((o) => (
          <div key={o.id} className="rounded-lg border border-border bg-card p-3 shadow-card">
            <div className="flex items-center justify-between">
              <span className="font-medium nums">#{o.id}</span>
              <Badge tone={STATUS_META[o.status].tone}>{STATUS_META[o.status].label}</Badge>
            </div>
            <div className="mt-1 text-[13px]">{o.employee}</div>
            <div className="truncate text-xs text-muted-foreground">{o.items}</div>
            <div className="mt-1.5 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{o.date}</span>
              <span className="font-semibold nums">{formatCurrency(o.total)}</span>
            </div>
          </div>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Search className="size-5" />
          </span>
          <div>
            <p className="font-medium text-foreground">No orders match your filters</p>
            <p className="mt-0.5 text-[13px] text-muted-foreground">Try widening your search or date range.</p>
          </div>
          {hasFilters ? (
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
