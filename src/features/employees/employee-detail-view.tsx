"use client";

import * as React from "react";
import Link from "next/link";
import { Pencil, CalendarOff, PauseCircle, PlayCircle, Ban, Clock } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { StatCard } from "@/components/ui/stat-card";
import { Notice } from "@/components/ui/notice";
import { Input, Label, Field } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { StatusBadge } from "./employee-status";
import { confirm } from "@/store/use-confirm-store";
import { toast } from "@/store/use-toast-store";
import { orders } from "@/data/orders";
import { formatCurrency } from "@/lib/utils";
import type { Employee, OrderStatus } from "@/data/types";

const TABS = [
  { id: "orders", label: "Orders" },
  { id: "profile", label: "Profile & Preferences" },
  { id: "spend", label: "Spend" },
];

const STATUS_TONE: Record<OrderStatus, "success" | "info" | "neutral" | "danger"> = {
  draft: "neutral",
  confirmed: "info",
  on_the_way: "info",
  delivered: "success",
  cancelled: "danger",
};

export function EmployeeDetailView({ employee }: { employee: Employee }) {
  const [tab, setTab] = React.useState("orders");
  const employeeOrders = orders.filter((o) => o.employee === employee.name);

  async function handleDeactivate() {
    const ok = await confirm({
      title: `Deactivate ${employee.name}?`,
      description:
        "They'll be removed from the meal program and any future orders will be cancelled. You can re-invite them later.",
      confirmLabel: "Deactivate",
      tone: "danger",
    });
    if (ok) toast.success(`${employee.name} deactivated`, "Future orders have been cancelled.");
  }

  async function handlePause() {
    const ok = await confirm({
      title: `Pause ${employee.name}?`,
      description: "Ordering is paused until you unpause them. Existing confirmed orders are kept.",
      confirmLabel: "Pause employee",
      tone: "warning",
    });
    if (ok) toast.success(`${employee.name} paused`, "They won't be able to order until unpaused.");
  }

  async function handleUnpause() {
    const ok = await confirm({
      title: `Unpause ${employee.name}?`,
      description: "They'll be able to order again, and any automatic orders will resume.",
      confirmLabel: "Unpause employee",
    });
    if (ok) toast.success(`${employee.name} unpaused`, "Ordering has resumed for this employee.");
  }

  async function handleCancelOrder(orderId: string) {
    const ok = await confirm({
      title: `Cancel order #${orderId}?`,
      description: "This cancels the order on the employee's behalf. They'll be notified by email.",
      confirmLabel: "Cancel order",
      tone: "danger",
    });
    if (ok) toast.success(`Order #${orderId} cancelled`, "The employee has been notified.");
  }

  function handleRequestTime(orderId: string) {
    toast.info(
      "Delivery time request sent",
      `SFK will confirm a new delivery time for order #${orderId} shortly.`,
    );
  }

  return (
    <div className="space-y-5">
      <Breadcrumb items={[{ label: "Employees", href: "/employees" }, { label: employee.name }]} />

      {/* Identity header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Avatar name={employee.name} size="lg" />
        <div>
          <h2 className="text-xl font-bold tracking-tight">{employee.name}</h2>
          <p className="text-[13px] text-muted-foreground">
            {employee.email} · {employee.role}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <StatusBadge status={employee.status} note={employee.statusNote} />
            <Badge tone={employee.payLater ? "success" : "neutral"}>
              Pay Later: {employee.payLater ? "Yes" : "No"}
            </Badge>
            <Badge tone={employee.autoOrder ? "info" : "neutral"}>
              Auto-Order: {employee.autoOrder ? "On" : "Off"}
            </Badge>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 sm:ml-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.info("Edit details", "Editing opens the employee's profile form.")}
          >
            <Pencil className="size-4" /> Edit
          </Button>
          <Button asChild variant="warning" size="sm">
            <Link href="/employees/ooo">
              <CalendarOff className="size-4" /> Mark OOO
            </Link>
          </Button>
          {employee.status === "paused" ? (
            <Button variant="success" size="sm" onClick={handleUnpause}>
              <PlayCircle className="size-4" /> Unpause
            </Button>
          ) : (
            <Button variant="ghost" size="sm" onClick={handlePause}>
              <PauseCircle className="size-4" /> Pause
            </Button>
          )}
          <Button variant="danger" size="sm" onClick={handleDeactivate}>
            <Ban className="size-4" /> Deactivate
          </Button>
        </div>
      </div>

      <Tabs tabs={TABS} value={tab} onValueChange={setTab} />

      {tab === "orders" ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[13px] text-muted-foreground">Current &amp; upcoming orders</p>
            <Button asChild variant="outline" size="sm">
              <Link href={`/orders/new?for=${employee.id}`}>Order on Behalf</Link>
            </Button>
          </div>
          <Table>
            <THead>
              <TR>
                <TH>Order ID</TH>
                <TH>Date</TH>
                <TH>Item</TH>
                <TH>Total</TH>
                <TH>Status</TH>
                <TH className="text-right">Actions</TH>
              </TR>
            </THead>
            <TBody>
              {employeeOrders.length === 0 ? (
                <TR>
                  <TD colSpan={6} className="text-center text-muted-foreground">
                    No orders on record.
                  </TD>
                </TR>
              ) : (
                employeeOrders.map((o) => (
                  <TR key={o.id}>
                    <TD className="font-medium nums">#{o.id}</TD>
                    <TD>{o.date}</TD>
                    <TD className="text-muted-foreground">{o.items}</TD>
                    <TD className="nums">{formatCurrency(o.total)}</TD>
                    <TD>
                      <Badge tone={STATUS_TONE[o.status]}>
                        {o.status === "on_the_way" ? "On the Way" : o.status.charAt(0).toUpperCase() + o.status.slice(1)}
                      </Badge>
                    </TD>
                    <TD className="text-right">
                      {o.status === "confirmed" ? (
                        <span className="flex justify-end gap-1.5">
                          <Button asChild variant="ghost" size="sm">
                            <Link href={`/orders/new?edit=${o.id}&for=${employee.id}`}>Edit</Link>
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleRequestTime(o.id)}>
                            <Clock className="size-4" /> New Time
                          </Button>
                          <Button variant="danger" size="sm" onClick={() => handleCancelOrder(o.id)}>
                            Cancel
                          </Button>
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TD>
                  </TR>
                ))
              )}
            </TBody>
          </Table>
        </div>
      ) : null}

      {tab === "profile" ? (
        <div className="max-w-2xl space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field>
              <Label>Dietary Restrictions</Label>
              <Input readOnly value={employee.dietary.length ? employee.dietary.join(", ") : "None"} />
            </Field>
            <Field>
              <Label>Allergens</Label>
              <Input readOnly value={employee.allergens.length ? employee.allergens.join(", ") : "None"} />
            </Field>
          </div>
          <Field>
            <Label>Utensil Preference</Label>
            <Input readOnly value={employee.utensils ? "Yes — include utensils" : "No utensils"} />
          </Field>
          <Notice tone="info">
            Profile fields are editable by the employee in their own account. Delivery address and
            delivery window are set by the company contract.
          </Notice>
        </div>
      ) : null}

      {tab === "spend" ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <StatCard label="Spent (MTD)" value={formatCurrency(employee.spendMtd, { minimumFractionDigits: 0 })} tone="teal" />
          <StatCard label="Company Subsidy Used" value={formatCurrency(employee.subsidyUsedMtd, { minimumFractionDigits: 0 })} />
          <StatCard label="Employee Paid" value={formatCurrency(employee.employeePaidMtd, { minimumFractionDigits: 0 })} />
        </div>
      ) : null}
    </div>
  );
}
