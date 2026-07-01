"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { Input, Textarea, Label, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Notice } from "@/components/ui/notice";
import { Button } from "@/components/ui/button";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { toast } from "@/store/use-toast-store";
import { orders } from "@/data/orders";

const ISSUE_TYPES = [
  "Missing or wrong item",
  "Food quality",
  "Late or early delivery",
  "Delivered to wrong location",
  "Packaging / utensils",
  "Billing / invoice issue",
  "Other",
];

export function FlagIssueView() {
  const router = useRouter();
  const params = useSearchParams();
  const presetOrder = params.get("order") ?? "";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = (new FormData(event.currentTarget).get("order") as string) || "your order";
    toast.success("Issue flagged to SFK", `Ticket opened for ${id}. Your account manager will follow up.`);
    router.push("/orders");
  }

  return (
    <div className="max-w-2xl space-y-5">
      <Breadcrumb items={[{ label: "All Orders", href: "/orders" }, { label: "Flag an Issue" }]} />

      <Notice tone="info">
        Report a problem with any order to Superfine Kitchen. Our team reviews every report and follows up
        by email — no item is too small.
      </Notice>

      <Card>
        <CardHeader>
          <CardTitle>Flag an Order Issue</CardTitle>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field>
                <Label htmlFor="order">Order</Label>
                <Select id="order" name="order" defaultValue={presetOrder}>
                  <option value="">Select an order…</option>
                  {orders.map((o) => (
                    <option key={o.id} value={o.id}>
                      #{o.id} — {o.employee} ({o.date})
                    </option>
                  ))}
                </Select>
              </Field>
              <Field>
                <Label htmlFor="type">Issue Type</Label>
                <Select id="type" name="type">
                  {ISSUE_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </Select>
              </Field>
            </div>

            <Field>
              <Label htmlFor="details">What went wrong?</Label>
              <Textarea
                id="details"
                name="details"
                rows={5}
                required
                placeholder="Describe the issue — items affected, what you'd like us to do, etc."
              />
            </Field>

            <Field>
              <Label htmlFor="contact">Reply-to Email</Label>
              <Input id="contact" name="contact" type="email" defaultValue="admin@neptunecorp.com" />
            </Field>

            <div className="flex justify-end gap-2 pt-1">
              <Button asChild variant="outline" type="button">
                <Link href="/orders">Cancel</Link>
              </Button>
              <Button type="submit" variant="brand">
                Submit to SFK
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
