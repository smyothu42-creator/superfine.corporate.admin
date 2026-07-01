"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { Input, Label, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Notice } from "@/components/ui/notice";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { confirm } from "@/store/use-confirm-store";
import { toast } from "@/store/use-toast-store";
import { employees } from "@/data/employees";

export function MarkOooForm() {
  const router = useRouter();
  const [scope, setScope] = React.useState<"single" | "company">("single");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const who = scope === "company" ? "the whole company" : "this employee";
    const ok = await confirm({
      title: scope === "company" ? "Mark the whole company OOO?" : "Mark this employee OOO?",
      description: `This cancels all active, automatic, and future orders for ${who} during the OOO period. Orders resume automatically on the return date.`,
      confirmLabel: "Confirm & cancel orders",
      tone: "warning",
    });
    if (!ok) return;
    toast.success("Out of office set", `Orders for ${who} have been paused for the selected dates.`);
    router.push("/employees");
  }

  return (
    <div className="max-w-3xl space-y-5">
      <Breadcrumb items={[{ label: "Employees", href: "/employees" }, { label: "Mark Out of Office" }]} />

      <Card>
        <CardHeader>
          <CardTitle>Mark Out of Office</CardTitle>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Notice tone="warning">
              <strong>Heads up:</strong> Marking OOO cancels all active, auto, and future orders for
              the affected employee(s) during the OOO period. Orders resume automatically on the
              return date.
            </Notice>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field>
                <Label htmlFor="scope">Scope</Label>
                <Select
                  id="scope"
                  value={scope}
                  onChange={(e) => setScope(e.target.value as "single" | "company")}
                >
                  <option value="single">Single Employee</option>
                  <option value="company">Whole Company</option>
                </Select>
              </Field>
              <Field>
                <Label htmlFor="employee">Employee {scope === "company" ? "(n/a)" : ""}</Label>
                <Select id="employee" disabled={scope === "company"}>
                  {employees.map((e) => (
                    <option key={e.id}>{e.name}</option>
                  ))}
                </Select>
              </Field>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field>
                <Label htmlFor="start">OOO Start Date</Label>
                <Input id="start" type="date" required />
              </Field>
              <Field>
                <Label htmlFor="return">Return Date</Label>
                <Input id="return" type="date" required />
                <p className="mt-1 text-2xs text-muted-foreground">
                  Orders automatically resume on return. Auto-orders resume from the rotation bucket.
                </p>
              </Field>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <Button asChild variant="outline" type="button">
                <Link href="/employees">Cancel</Link>
              </Button>
              <Button type="submit" variant="warning">
                Confirm OOO &amp; Cancel Orders
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
