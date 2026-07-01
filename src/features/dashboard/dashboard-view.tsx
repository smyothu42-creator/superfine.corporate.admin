import Link from "next/link";
import {
  PlusCircle,
  Users,
  Search,
  UtensilsCrossed,
  ArrowRight,
  ShoppingBag,
  Truck,
  Wallet,
  FileText,
  Recycle,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Notice } from "@/components/ui/notice";
import { Button } from "@/components/ui/button";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { company } from "@/data/company";
import { activeOrders, orders, spendByMonth } from "@/data/orders";
import { employees } from "@/data/employees";
import { formatCurrency } from "@/lib/utils";
import type { OrderStatus } from "@/data/types";

const STATUS_BADGE: Record<OrderStatus, { tone: "success" | "info" | "neutral" | "danger"; label: string }> = {
  draft: { tone: "neutral", label: "Draft" },
  confirmed: { tone: "success", label: "Confirmed" },
  on_the_way: { tone: "info", label: "On the Way" },
  delivered: { tone: "success", label: "Delivered" },
  cancelled: { tone: "danger", label: "Cancelled" },
};

const QUICK_ACTIONS = [
  { label: "Place Large Order", href: "/orders/new", icon: PlusCircle },
  { label: "Manage Employees", href: "/employees", icon: Users },
  { label: "Search All Orders", href: "/orders", icon: Search },
  { label: "View Meal Program", href: "/meal-program", icon: UtensilsCrossed },
];

export function DashboardView() {
  const ordered = employees.filter((e) => e.orderedToday);
  const notOrdered = employees.filter((e) => !e.orderedToday && e.status === "active");
  const totalEligible = 25;
  const pastOrders = orders.filter((o) => o.status === "delivered" || o.status === "cancelled").slice(0, 4);

  return (
    <div className="space-y-5">
      {/* KPI grid */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          pop
          tone="teal"
          icon={<ShoppingBag className="size-5" />}
          label="Ordered Today"
          value={
            <>
              {ordered.length}
              <span className="text-lg font-medium opacity-70">/{totalEligible}</span>
            </>
          }
          sub={`${totalEligible - ordered.length} haven't ordered yet`}
        />
        <StatCard
          pop
          icon={<Truck className="size-5" />}
          label="Active Orders"
          value={activeOrders.length}
          sub="Confirmed for tomorrow"
        />
        <StatCard
          pop
          tone="yellow"
          icon={<Wallet className="size-5" />}
          label="Spend This Month"
          value={formatCurrency(company.spendThisMonth, { minimumFractionDigits: 0 })}
          sub={`Budget: ${formatCurrency(company.monthlyBudget, { minimumFractionDigits: 0 })}`}
        />
        <StatCard
          pop
          tone="coral"
          icon={<FileText className="size-5" />}
          label="Outstanding Invoice"
          value={formatCurrency(company.outstandingInvoice, { minimumFractionDigits: 0 })}
          sub={`Due ${company.invoiceDue}`}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left: orders + activity */}
        <div className="space-y-5 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Today&apos;s Active Orders</CardTitle>
              <Button asChild variant="outline" size="sm">
                <Link href="/orders">
                  View All <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </CardHeader>
            <Table wrapperClassName="rounded-t-none border-t-0">
              <THead>
                <TR>
                  <TH>Employee</TH>
                  <TH>Item</TH>
                  <TH>Delivery</TH>
                  <TH>Status</TH>
                </TR>
              </THead>
              <TBody>
                {activeOrders.map((order) => {
                  const badge = STATUS_BADGE[order.status];
                  return (
                    <TR key={order.id}>
                      <TD className="font-medium">{order.employee}</TD>
                      <TD className="text-muted-foreground">{order.items}</TD>
                      <TD className="nums">{order.deliveryTime ?? "—"}</TD>
                      <TD>
                        <Badge tone={badge.tone}>{badge.label}</Badge>
                      </TD>
                    </TR>
                  );
                })}
                <TR>
                  <TD className="text-muted-foreground" colSpan={4}>
                    + 15 more orders today
                  </TD>
                </TR>
              </TBody>
            </Table>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Employee Ordering Activity</CardTitle>
            </CardHeader>
            <CardBody className="space-y-4">
              <Notice tone="warning">
                {notOrdered.length} employees haven&apos;t ordered today and have no auto-order set up.
                Cutoff is <strong>9:00 PM tonight.</strong>
              </Notice>

              <div>
                <p className="mb-2 text-[13px] font-semibold">Ordered ({ordered.length})</p>
                <div className="flex flex-wrap gap-1.5">
                  {ordered.map((e) => (
                    <Badge key={e.id} tone="success">
                      {e.name}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[13px] font-semibold">Not yet ordered ({notOrdered.length})</p>
                <div className="flex flex-wrap gap-1.5">
                  {notOrdered.map((e) => (
                    <Badge key={e.id} tone="danger">
                      {e.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Past Orders</CardTitle>
              <Button asChild variant="outline" size="sm">
                <Link href="/orders">
                  View All <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </CardHeader>
            <Table wrapperClassName="rounded-t-none border-t-0">
              <THead>
                <TR>
                  <TH>Employee</TH>
                  <TH>Item</TH>
                  <TH>Date</TH>
                  <TH>Status</TH>
                </TR>
              </THead>
              <TBody>
                {pastOrders.map((order) => {
                  const badge = STATUS_BADGE[order.status];
                  return (
                    <TR key={order.id}>
                      <TD className="font-medium">{order.employee}</TD>
                      <TD className="text-muted-foreground">{order.items}</TD>
                      <TD>{order.date}</TD>
                      <TD>
                        <Badge tone={badge.tone}>{badge.label}</Badge>
                      </TD>
                    </TR>
                  );
                })}
              </TBody>
            </Table>
          </Card>
        </div>

        {/* Right: spend summary + quick actions */}
        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Spend Summary</CardTitle>
            </CardHeader>
            <CardBody>
              <ul className="space-y-0">
                {spendByMonth.map((row, i) => (
                  <li
                    key={row.month}
                    className="flex items-center justify-between border-b border-border py-2 text-[13px] last:border-0"
                  >
                    <span className={i === 0 ? "font-medium" : "text-muted-foreground"}>{row.month}</span>
                    <span className="font-semibold nums">{formatCurrency(row.amount, { minimumFractionDigits: 0 })}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" size="sm" block className="mt-4">
                <Link href="/spend">Full Spend Report</Link>
              </Button>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Recycle className="size-4 text-primary" /> Reusable Containers
              </CardTitle>
            </CardHeader>
            <CardBody className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border bg-muted/40 p-3 text-center">
                  <div className="font-display text-2xl font-semibold nums">38</div>
                  <div className="text-2xs text-muted-foreground">Out with employees</div>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-3 text-center">
                  <div className="font-display text-2xl font-semibold nums">12</div>
                  <div className="text-2xs text-muted-foreground">Awaiting return</div>
                </div>
              </div>
              <p className="text-2xs text-muted-foreground">
                Containers are collected on the next delivery. SFK reconciles counts weekly.
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardBody className="space-y-2">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <Button key={action.href} asChild variant="ghost" block className="justify-start">
                    <Link href={action.href}>
                      <Icon className="size-4" />
                      {action.label}
                    </Link>
                  </Button>
                );
              })}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
