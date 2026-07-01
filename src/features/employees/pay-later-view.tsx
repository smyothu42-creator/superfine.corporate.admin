"use client";

import * as React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { toast } from "@/store/use-toast-store";
import { employees } from "@/data/employees";

export function PayLaterView() {
  const holders = employees.filter((e) => e.payLater);

  return (
    <div className="space-y-5">
      <Breadcrumb items={[{ label: "Employees", href: "/employees" }, { label: "Pay-Later Permission" }]} />

      <Notice tone="locked">
        Pay-later lets a person&apos;s orders be billed to the company instead of their card. It is granted
        by <strong>Superfine Kitchen</strong> per individual — request a change from your SFK account manager.
      </Notice>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="size-4 text-primary" />
            Holds Pay-Later ({holders.length})
          </CardTitle>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.info("Request sent", "Your SFK account manager will follow up about pay-later changes.")}
          >
            Request a change
          </Button>
        </CardHeader>
        <CardBody className="p-0">
          <Table className="border-0 shadow-none">
            <THead>
              <TR>
                <TH>Employee</TH>
                <TH>Email</TH>
                <TH>Role</TH>
                <TH>Pay-Later</TH>
                <TH className="text-right">Actions</TH>
              </TR>
            </THead>
            <TBody>
              {holders.map((e) => (
                <TR key={e.id}>
                  <TD>
                    <span className="flex items-center gap-2 font-medium">
                      <Avatar name={e.name} /> {e.name}
                    </span>
                  </TD>
                  <TD className="text-muted-foreground">{e.email}</TD>
                  <TD>{e.role}</TD>
                  <TD>
                    <Badge tone="success">Granted</Badge>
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
        </CardBody>
      </Card>
    </div>
  );
}
