"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, FileDown, UserCheck, Pencil } from "lucide-react";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { Input, Textarea, Label, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Notice } from "@/components/ui/notice";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "@/components/restaurant-card";
import { OrderSteps } from "./order-steps";
import { menu } from "@/data/menu";
import { company } from "@/data/company";
import { getEmployee } from "@/data/employees";
import { useCartStore, type PaymentMethod } from "@/store/use-cart-store";
import { toast } from "@/store/use-toast-store";
import { formatCurrency, cn } from "@/lib/utils";

type Step = "build" | "review" | "placed";

function PaymentOption({
  value,
  current,
  onSelect,
  title,
  subtitle,
}: {
  value: PaymentMethod;
  current: PaymentMethod;
  onSelect: (v: PaymentMethod) => void;
  title: string;
  subtitle: string;
}) {
  const selected = value === current;
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      className={cn(
        "flex items-center gap-3 rounded-md border p-3 text-left text-[13px] transition-colors",
        selected ? "border-primary bg-muted/60" : "border-border bg-card hover:bg-muted/40",
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border",
          selected ? "border-primary" : "border-border",
        )}
      >
        {selected ? <span className="size-2 rounded-full bg-primary" /> : null}
      </span>
      <span>
        <strong>{title}</strong>
        <span className="block text-muted-foreground">{subtitle}</span>
      </span>
    </button>
  );
}

export function PlaceOrderWizard() {
  const [step, setStep] = React.useState<Step>("build");
  const { lines, setQty, addLine, payment, setPayment, subtotal } = useCartStore();
  const orderable = menu;
  const total = subtotal();

  const params = useSearchParams();
  const onBehalfOf = params.get("for") ? getEmployee(params.get("for")!) : undefined;
  const editingId = params.get("edit");

  function lineFor(id: string) {
    return lines.find((l) => l.id === id)?.qty ?? 0;
  }

  function handleQty(itemId: string, next: number) {
    const item = orderable.find((i) => i.id === itemId);
    if (!item) return;
    const exists = lines.some((l) => l.id === itemId);
    if (exists) {
      setQty(itemId, next);
    } else if (next > 0) {
      addLine({ id: item.id, name: item.name, price: item.price, qty: next });
    }
  }

  if (step === "placed") {
    return (
      <Card>
        <CardBody className="flex flex-col items-center gap-4 py-12 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-success-bg text-success">
            <CheckCircle2 className="size-8" />
          </span>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Order Committed</h2>
            <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-muted-foreground">
              Order <strong>#ORD-2870</strong> has been submitted to Superfine Kitchen. You will be
              charged <strong>{formatCurrency(total)}</strong> on Jun 11 at 9:00 AM (72h before
              delivery). You can edit until then.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild>
              <Link href="/orders">View All Orders</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard">Back to Dashboard</Link>
            </Button>
          </div>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      {editingId ? (
        <Notice tone="warning">
          <Pencil className="inline size-3.5" /> Editing order <strong>#{editingId}</strong>
          {onBehalfOf ? <> for <strong>{onBehalfOf.name}</strong></> : null}. Changes are allowed up to
          72 hours before delivery.
        </Notice>
      ) : onBehalfOf ? (
        <Notice tone="info">
          <UserCheck className="inline size-3.5" /> Placing an order on behalf of{" "}
          <strong>{onBehalfOf.name}</strong> ({onBehalfOf.role}).
          {onBehalfOf.allergens.length ? (
            <> Heads up — allergens on file: <strong>{onBehalfOf.allergens.join(", ")}</strong>.</>
          ) : null}
        </Notice>
      ) : null}

      <Notice tone="info">
        Orders are saved as <strong>Drafts</strong> until you confirm. You can edit any time before
        cutoff — <strong>payment is collected at cutoff, not now.</strong>
      </Notice>

      <OrderSteps current={step === "build" ? 0 : 2} />

      {step === "build" ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Add Items</CardTitle>
              </CardHeader>
              <div className="space-y-2 p-2">
                {orderable.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    detailed
                    quantity={lineFor(item.id)}
                    onQuantityChange={(next) => handleQty(item.id, next)}
                  />
                ))}
              </div>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Delivery Details</CardTitle>
              </CardHeader>
              <CardBody className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field>
                    <Label htmlFor="date">Delivery Date</Label>
                    <Input id="date" type="date" />
                  </Field>
                  <Field>
                    <Label htmlFor="window">Delivery Window</Label>
                    <Select id="window">
                      <option>11:30 AM – 12:00 PM</option>
                      <option>12:00 PM – 12:30 PM</option>
                      <option>12:30 PM – 1:00 PM</option>
                    </Select>
                  </Field>
                </div>
                <Field>
                  <Label htmlFor="location">Delivery Location</Label>
                  <Select id="location">
                    {company.deliveryLocations.map((loc) => (
                      <option key={loc}>{loc}</option>
                    ))}
                  </Select>
                  <p className="mt-1 text-2xs text-muted-foreground">
                    Addresses are contract-locked. Contact SFK to add a new location.
                  </p>
                </Field>
                <Field>
                  <Label htmlFor="service">Service Time (optional)</Label>
                  <Input id="service" type="time" />
                </Field>
                <Field>
                  <Label htmlFor="instructions">Additional Instructions</Label>
                  <Textarea id="instructions" placeholder="Double buffet setup, tent cards, etc." />
                </Field>
                <Field>
                  <Label htmlFor="contact">Primary Contact for This Order</Label>
                  <Input id="contact" defaultValue={`${company.adminName} · ${company.adminPhone}`} />
                </Field>
              </CardBody>
            </Card>
          </div>

          {/* Sticky summary */}
          <div>
            <Card className="lg:sticky lg:top-20">
              <CardHeader>
                <CardTitle>Order Summary (Draft)</CardTitle>
              </CardHeader>
              <CardBody>
                <ul className="space-y-0">
                  {lines.map((l) => (
                    <li
                      key={l.id}
                      className="flex items-center justify-between border-b border-border py-2 text-[13px] last:border-0"
                    >
                      <span className="text-muted-foreground">
                        {l.name} ×{l.qty}
                      </span>
                      <span className="font-medium nums">{formatCurrency(l.price * l.qty)}</span>
                    </li>
                  ))}
                  <li className="flex items-center justify-between py-2 text-[13px]">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span className="font-medium nums">{formatCurrency(0)}</span>
                  </li>
                </ul>
                <div className="mt-1 flex items-center justify-between border-t-2 border-foreground pt-3 text-base font-bold">
                  <span>Draft Total</span>
                  <span className="nums">{formatCurrency(total)}</span>
                </div>

                <Notice tone="info" className="mt-4 text-xs">
                  You will be charged on <strong>Jun 11 at 9:00 AM</strong> (72h before delivery). You
                  can edit this order until then.
                </Notice>

                <div className="mt-4">
                  <p className="text-overline mb-2">Payment</p>
                  <div className="space-y-2">
                    <PaymentOption
                      value="bill_later"
                      current={payment}
                      onSelect={setPayment}
                      title="Bill Me Later"
                      subtitle={`Billed to ${company.name} account`}
                    />
                    <PaymentOption
                      value="pay_now"
                      current={payment}
                      onSelect={setPayment}
                      title="Pay Now"
                      subtitle="Card on file"
                    />
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <Button block onClick={() => setStep("review")} disabled={lines.length === 0}>
                    Review Draft
                  </Button>
                  <Button variant="outline" block>
                    <FileDown className="size-4" /> Export Draft as PDF
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      ) : null}

      {step === "review" ? (
        <Card>
          <CardHeader>
            <CardTitle>Review Draft Order</CardTitle>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="grid grid-cols-2 overflow-hidden rounded-md border border-border sm:grid-cols-4">
              {[
                { label: "Delivery Date", value: "Jun 14, 2026" },
                { label: "Window", value: "12:00 – 12:30 PM" },
                { label: "Location", value: company.deliveryLocations[0] },
                { label: "Payment", value: payment === "bill_later" ? "Bill Me Later" : "Pay Now" },
              ].map((cell) => (
                <div key={cell.label} className="border-b border-r border-border p-3 last:border-r-0">
                  <div className="text-overline">{cell.label}</div>
                  <div className="mt-1 text-[13px] font-medium">{cell.value}</div>
                </div>
              ))}
            </div>

            <ul className="space-y-0">
              {lines.map((l) => (
                <li
                  key={l.id}
                  className="flex items-center justify-between border-b border-border py-2 text-[13px] last:border-0"
                >
                  <span className="text-muted-foreground">
                    {l.name} ×{l.qty}
                  </span>
                  <span className="font-medium nums">{formatCurrency(l.price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between border-t-2 border-foreground pt-3 text-base font-bold">
              <span>Total</span>
              <span className="nums">{formatCurrency(total)}</span>
            </div>

            <Notice tone="info">
              By committing, your order is sent to Superfine Kitchen for confirmation.{" "}
              <strong>You will be charged on Jun 11 at 9:00 AM.</strong> You can still edit until cutoff.
            </Notice>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setStep("build")}>
                ← Back to Edit
              </Button>
              <Button
                variant="success"
                onClick={() => {
                  toast.success("Order committed", "Sent to Superfine Kitchen. You can edit until cutoff.");
                  setStep("placed");
                }}
              >
                Commit Order
              </Button>
            </div>
          </CardBody>
        </Card>
      ) : null}
    </div>
  );
}
