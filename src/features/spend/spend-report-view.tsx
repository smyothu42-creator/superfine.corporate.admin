"use client";

import * as React from "react";
import { Select } from "@/components/ui/select";
import { FilterBar } from "@/components/ui/filter-bar";
import { StatCard } from "@/components/ui/stat-card";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { Notice } from "@/components/ui/notice";
import { employees } from "@/data/employees";
import { company } from "@/data/company";
import { orders } from "@/data/orders";
import { formatCurrency } from "@/lib/utils";

export function SpendReportView() {
  const totalSpend = company.spendThisMonth;
  const subsidy = 2970;
  const employeePaid = 210;
  const orderCount = 198;
  const discounts = orders.reduce((sum, o) => sum + (o.discount ?? 0), 0);

  const rows = employees
    .filter((e) => e.ordersMtd > 0)
    .sort((a, b) => b.spendMtd - a.spendMtd);

  return (
    <div className="space-y-5">
      <FilterBar>
        <Select className="sm:w-40" defaultValue="month">
          <option value="month">This Month</option>
          <option value="last">Last Month</option>
          <option value="q2">Q2 2026</option>
          <option value="custom">Custom Range</option>
        </Select>
        <Select className="sm:w-44" defaultValue="all">
          <option value="all">All Locations</option>
          {company.deliveryLocations.map((loc) => (
            <option key={loc}>{loc}</option>
          ))}
        </Select>
        <Select className="sm:w-48" defaultValue="all">
          <option value="all">All Employees</option>
          {employees.map((e) => (
            <option key={e.id}>{e.name}</option>
          ))}
        </Select>
      </FilterBar>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatCard label="Total Spend" value={formatCurrency(totalSpend, { minimumFractionDigits: 0 })} sub="Jun 1–12" tone="teal" />
        <StatCard label="Company Subsidy" value={formatCurrency(subsidy, { minimumFractionDigits: 0 })} sub="$15/head coverage" />
        <StatCard label="Employee Paid" value={formatCurrency(employeePaid, { minimumFractionDigits: 0 })} sub="Overage above cap" />
        <StatCard label="Discounts Applied" value={formatCurrency(discounts, { minimumFractionDigits: 0 })} sub="Volume & loyalty" tone="yellow" />
        <StatCard label="Orders This Month" value={orderCount} sub="Individual + Family Style" />
      </div>

      <Notice tone="info">
        Spend is shown net of discounts. Order status — <strong>paid</strong> vs <strong>invoiced</strong> —
        and every applied discount are itemised in{" "}
        <a href="/orders" className="font-semibold underline underline-offset-2">All Orders</a>.
      </Notice>

      <Table>
        <THead>
          <TR>
            <TH>Employee</TH>
            <TH>Orders</TH>
            <TH>Total Spend</TH>
            <TH>Subsidy Used</TH>
            <TH>Employee Paid</TH>
          </TR>
        </THead>
        <TBody>
          {rows.map((e) => (
            <TR key={e.id}>
              <TD className="font-medium">{e.name}</TD>
              <TD className="nums">{e.ordersMtd}</TD>
              <TD className="nums">{formatCurrency(e.spendMtd, { minimumFractionDigits: 0 })}</TD>
              <TD className="nums">{formatCurrency(e.subsidyUsedMtd, { minimumFractionDigits: 0 })}</TD>
              <TD className="nums">{formatCurrency(e.employeePaidMtd, { minimumFractionDigits: 0 })}</TD>
            </TR>
          ))}
          <TR>
            <TD className="font-medium">Corp Admin (bulk)</TD>
            <TD className="nums">3</TD>
            <TD className="nums">{formatCurrency(1240, { minimumFractionDigits: 0 })}</TD>
            <TD className="nums">{formatCurrency(0, { minimumFractionDigits: 0 })}</TD>
            <TD className="text-muted-foreground">{formatCurrency(1240, { minimumFractionDigits: 0 })} (bill later)</TD>
          </TR>
        </TBody>
      </Table>
    </div>
  );
}
