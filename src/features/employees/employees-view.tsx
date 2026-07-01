"use client";

import * as React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FilterBar } from "@/components/ui/filter-bar";
import { Notice } from "@/components/ui/notice";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { useEmployeeStore } from "@/store/use-employee-store";
import { StatusBadge, YesNoBadge } from "./employee-status";
import type { EmployeeStatus } from "@/data/types";

const STATUS_OPTIONS: { value: EmployeeStatus | "all"; label: string }[] = [
  { value: "all", label: "All Statuses" },
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "ooo", label: "Out of Office" },
  { value: "deactivated", label: "Deactivated" },
];

export function EmployeesView() {
  const { search, setSearch, statusFilter, setStatusFilter, employees, filtered } = useEmployeeStore();
  const rows = filtered();
  const hasFilters = search.trim() !== "" || statusFilter !== "all";

  function clearFilters() {
    setSearch("");
    setStatusFilter("all");
  }

  return (
    <div className="space-y-4">
      <FilterBar>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, role…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as EmployeeStatus | "all")}
          className="sm:w-48"
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>
      </FilterBar>

      <div className="flex items-center justify-between text-[13px]">
        <p className="text-muted-foreground" aria-live="polite">
          Showing <span className="font-semibold text-foreground nums">{rows.length}</span> of{" "}
          <span className="nums">{employees.length}</span> employees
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

      <Notice tone="info">
        <strong>Pay-later permission</strong> is granted by SFK per individual, not by the corporate
        admin.{" "}
        <Link href="/employees/permissions" className="underline underline-offset-2">
          View who has permission →
        </Link>
      </Notice>

      {/* Desktop table */}
      <div className="hidden md:block">
        <Table>
          <THead>
            <TR>
              <TH>Employee</TH>
              <TH>Email</TH>
              <TH>Role</TH>
              <TH>Pay Later</TH>
              <TH>Auto-Order</TH>
              <TH>Status</TH>
              <TH className="text-right">Actions</TH>
            </TR>
          </THead>
          <TBody>
            {rows.map((e) => (
              <TR key={e.id}>
                <TD>
                  <span className="flex items-center gap-2 font-medium">
                    <Avatar name={e.name} /> {e.name}
                  </span>
                </TD>
                <TD className="text-muted-foreground">{e.email}</TD>
                <TD>{e.role}</TD>
                <TD>
                  <YesNoBadge value={e.payLater} />
                </TD>
                <TD>
                  <YesNoBadge value={e.autoOrder} onLabel="On" offLabel="Off" />
                </TD>
                <TD>
                  <StatusBadge status={e.status} note={e.statusNote} />
                </TD>
                <TD className="text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/employees/${e.id}`}>Manage</Link>
                  </Button>
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </div>

      {/* Mobile cards — reliable name search on a phone (interview requirement) */}
      <div className="space-y-2 md:hidden">
        {rows.map((e) => (
          <Link
            key={e.id}
            href={`/employees/${e.id}`}
            className="flex items-center gap-3 rounded-lg border border-border bg-card p-3 shadow-card"
          >
            <Avatar name={e.name} size="md" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-medium">{e.name}</span>
                <StatusBadge status={e.status} note={e.statusNote} />
              </div>
              <div className="truncate text-xs text-muted-foreground">
                {e.role} · {e.email}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Search className="size-5" />
          </span>
          <div>
            <p className="font-medium text-foreground">No employees match your search</p>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              Try a different name or status filter.
            </p>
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
