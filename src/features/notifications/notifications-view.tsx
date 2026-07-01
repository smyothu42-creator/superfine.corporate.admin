"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { Input, Label, Field } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Notice } from "@/components/ui/notice";
import { toast } from "@/store/use-toast-store";
import { company } from "@/data/company";

interface Pref {
  id: string;
  title: string;
  desc: string;
  email: boolean;
  text: boolean;
}

const INITIAL: Pref[] = [
  {
    id: "order-confirmation",
    title: "Order confirmation",
    desc: "When an order is placed — order placed, confirmed, delivered status updates",
    email: true,
    text: true,
  },
  {
    id: "cancellation-change",
    title: "Cancellation or change confirmation",
    desc: "When an order is cancelled or edited by an employee or admin",
    email: true,
    text: false,
  },
  {
    id: "day-before",
    title: "Day-before delivery notice",
    desc: "“You have an order coming in tomorrow” — sent 24h before",
    email: true,
    text: true,
  },
  {
    id: "no-order-reminder",
    title: "Daily reminder — no order placed",
    desc: "If no order is placed and auto-order is off, before the daily cutoff",
    email: true,
    text: false,
  },
  {
    id: "over-budget",
    title: "Employee ordering over budget",
    desc: "Flags orders above the daily subsidy cap",
    email: true,
    text: false,
  },
  {
    id: "payment",
    title: "Payment receipt / failure",
    desc: "Invoice charged or a payment fails",
    email: true,
    text: false,
  },
  {
    id: "weekly-specials",
    title: "Weekly specials",
    desc: "Upcoming menu highlights from the kitchen",
    email: false,
    text: false,
  },
];

export function NotificationsView() {
  const [prefs, setPrefs] = React.useState<Pref[]>(INITIAL);

  function toggle(id: string, channel: "email" | "text") {
    setPrefs((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [channel]: !p[channel] } : p)),
    );
  }

  return (
    <div className="max-w-3xl space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Company Admin Notifications</CardTitle>
          <span className="text-2xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
            Email · Text
          </span>
        </CardHeader>
        <CardBody className="py-1">
          <ul>
            {prefs.map((pref) => (
              <li
                key={pref.id}
                className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-0"
              >
                <div className="min-w-0">
                  <div className="text-[13px] font-medium">{pref.title}</div>
                  <div className="text-xs text-muted-foreground">{pref.desc}</div>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <Checkbox
                    label="Email"
                    checked={pref.email}
                    onChange={() => toggle(pref.id, "email")}
                    aria-label={`${pref.title} via email`}
                  />
                  <Checkbox
                    label="Text"
                    checked={pref.text}
                    onChange={() => toggle(pref.id, "text")}
                    aria-label={`${pref.title} via text`}
                  />
                </div>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Where We Send Alerts</CardTitle>
        </CardHeader>
        <CardBody className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue={company.adminEmail} />
            </Field>
            <Field>
              <Label htmlFor="sms">Mobile Number (Text)</Label>
              <Input id="sms" type="tel" defaultValue={company.adminPhone} />
            </Field>
          </div>
          <Notice tone="info">
            Pick a channel per alert above. Order status alerts use the predefined steps:{" "}
            <strong>order placed → confirmed → delivered</strong>.
          </Notice>
          <Button
            size="sm"
            onClick={() => toast.success("Preferences saved", "Your notification settings have been updated.")}
          >
            Save Changes
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
