"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Select } from "@/components/ui/select";
import { FilterBar } from "@/components/ui/filter-bar";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { employees } from "@/data/employees";
import { company } from "@/data/company";

export function OrderingActivityView() {
  const active = employees.filter((e) => e.status === "active");
  const ordered = active.filter((e) => e.orderedToday);
  const notOrdered = active.filter((e) => !e.orderedToday);
  const rate = active.length ? Math.round((ordered.length / active.length) * 100) : 0;

  return (
    <div className="space-y-5">
      <Breadcrumb items={[{ label: "Employees", href: "/employees" }, { label: "Ordering Activity" }]} />

      <FilterBar>
        <Select className="sm:w-44" defaultValue="today">
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="custom">Custom Range</option>
        </Select>
        <Select className="sm:w-44" defaultValue="all">
          <option value="all">All Locations</option>
          {company.deliveryLocations.map((loc) => (
            <option key={loc}>{loc}</option>
          ))}
        </Select>
      </FilterBar>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Ordered" value={ordered.length} tone="teal" sub="of active employees" />
        <StatCard label="Not Yet Ordered" value={notOrdered.length} tone="coral" sub="before cutoff" />
        <StatCard label="Participation" value={`${rate}%`} tone="yellow" sub="today" />
        <StatCard label="Active Employees" value={active.length} sub="eligible to order" />
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CheckCircle2 className="size-4 text-success" /> Ordered ({ordered.length})
            </CardTitle>
          </CardHeader>
          <CardBody className="space-y-2 py-2">
            {ordered.map((e) => (
              <ActivityRow key={e.id} id={e.id} name={e.name} role={e.role} tone="success" label="Ordered" />
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <XCircle className="size-4 text-danger" /> Not Yet Ordered ({notOrdered.length})
            </CardTitle>
          </CardHeader>
          <CardBody className="space-y-2 py-2">
            {notOrdered.map((e) => (
              <ActivityRow
                key={e.id}
                id={e.id}
                name={e.name}
                role={e.role}
                tone="danger"
                label={e.autoOrder ? "Auto-order on" : "No order"}
              />
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function ActivityRow({
  id,
  name,
  role,
  tone,
  label,
}: {
  id: string;
  name: string;
  role: string;
  tone: "success" | "danger";
  label: string;
}) {
  return (
    <Link
      href={`/employees/${id}`}
      className="flex items-center gap-3 rounded-xl border border-border p-2.5 hover:bg-muted/50"
    >
      <Avatar name={name} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-medium">{name}</div>
        <div className="truncate text-xs text-muted-foreground">{role}</div>
      </div>
      <Badge tone={tone}>{label}</Badge>
    </Link>
  );
}
