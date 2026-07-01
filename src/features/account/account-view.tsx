"use client";

import * as React from "react";
import Link from "next/link";
import { Lock, MapPin, Plus, Star, Trash2, ExternalLink, ShieldCheck, Bell } from "lucide-react";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { Input, Textarea, Label, Field } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Notice } from "@/components/ui/notice";
import { Tabs } from "@/components/ui/tabs";
import { Avatar } from "@/components/ui/avatar";
import { ToggleSwitch } from "@/components/ui/toggle-switch";
import { confirm } from "@/store/use-confirm-store";
import { toast } from "@/store/use-toast-store";
import { company } from "@/data/company";

const TABS = [
  { id: "profile", label: "Personal & Admins" },
  { id: "company", label: "Company" },
  { id: "addresses", label: "Saved Addresses" },
  { id: "contract", label: "Contract Terms" },
  { id: "permissions", label: "Permissions" },
];

export function AccountView() {
  const [tab, setTab] = React.useState("profile");
  const primary = company.admins.find((a) => a.primary) ?? company.admins[0];

  function save(label: string) {
    toast.success(`${label} saved`, "Your changes have been updated.");
  }

  async function removeAdmin(name: string) {
    const ok = await confirm({
      title: `Remove ${name}?`,
      description: "They'll lose access to the Corporate Admin account. You can re-invite them later.",
      confirmLabel: "Remove admin",
      tone: "danger",
    });
    if (ok) toast.success(`${name} removed`, "Their admin access has been revoked.");
  }

  return (
    <div className="space-y-5">
      <Tabs tabs={TABS} value={tab} onValueChange={setTab} />

      {/* ---- Personal details + multiple admins ---- */}
      {tab === "profile" ? (
        <div className="max-w-3xl space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Your Details</CardTitle>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={primary.name} />
                </Field>
                <Field>
                  <Label htmlFor="title">Job Title</Label>
                  <Input id="title" defaultValue={primary.jobTitle} />
                </Field>
                <Field>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue={primary.email} />
                </Field>
                <Field>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" defaultValue={primary.phone} />
                </Field>
              </div>
              <Button size="sm" onClick={() => save("Profile")}>
                Save Changes
              </Button>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Company Admins</CardTitle>
              <Button
                size="sm"
                variant="outline"
                onClick={() => toast.info("Invite admin", "An invite link will be emailed to the new admin.")}
              >
                <Plus className="size-4" /> Invite Admin
              </Button>
            </CardHeader>
            <CardBody className="space-y-2 py-2">
              {company.admins.map((admin) => (
                <div
                  key={admin.id}
                  className="flex items-center gap-3 rounded-xl border border-border p-3"
                >
                  <Avatar name={admin.name} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[13px] font-semibold">{admin.name}</span>
                      {admin.primary ? <Badge tone="brand">Primary</Badge> : null}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {admin.jobTitle} · {admin.email}
                    </div>
                  </div>
                  {!admin.primary ? (
                    <Button variant="ghost" size="sm" onClick={() => removeAdmin(admin.name)}>
                      <Trash2 className="size-4" /> Remove
                    </Button>
                  ) : null}
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      ) : null}

      {/* ---- Company details ---- */}
      {tab === "company" ? (
        <div className="max-w-3xl space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Company Details</CardTitle>
            </CardHeader>
            <CardBody className="space-y-4">
              <Field>
                <Label htmlFor="company-name">Company Name</Label>
                <Input id="company-name" defaultValue={company.name} />
              </Field>
              <Field>
                <Label htmlFor="billing">Billing Address</Label>
                <Textarea id="billing" defaultValue={company.billingAddress} />
              </Field>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field>
                  <Label>Office Locations</Label>
                  <Input readOnly value={`${company.offices.length} locations`} />
                </Field>
                <Field>
                  <Label>Platform</Label>
                  <Input readOnly value={company.platform} />
                </Field>
              </div>
              <Notice tone="info">
                Manage individual office locations and delivery instructions in the{" "}
                <button
                  type="button"
                  className="font-semibold underline underline-offset-2"
                  onClick={() => setTab("addresses")}
                >
                  Saved Addresses
                </button>{" "}
                tab.
              </Notice>
              <Button size="sm" onClick={() => save("Company details")}>
                Save Changes
              </Button>
            </CardBody>
          </Card>
        </div>
      ) : null}

      {/* ---- Saved addresses ---- */}
      {tab === "addresses" ? (
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] text-muted-foreground">
              Delivery goes through Superfine Kitchen — set a default address and drop-off details.
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => toast.info("Add address", "A new office location form would open here.")}
            >
              <Plus className="size-4" /> Add Address
            </Button>
          </div>

          {company.offices.map((office) => (
            <Card key={office.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <MapPin className="size-4 text-primary" />
                  {office.name}
                  {office.isDefault ? <Badge tone="yellow">Default</Badge> : null}
                </CardTitle>
                {!office.isDefault ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => toast.success("Default updated", `${office.name} is now the default address.`)}
                  >
                    <Star className="size-4" /> Set Default
                  </Button>
                ) : null}
              </CardHeader>
              <CardBody className="space-y-3 text-[13px]">
                <div>
                  <div className="text-overline">Address</div>
                  <div className="mt-0.5">{office.address}</div>
                </div>
                <div>
                  <div className="text-overline">Delivery Instructions</div>
                  <div className="mt-0.5 text-muted-foreground">{office.deliveryInstructions}</div>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <div className="text-overline">Parking</div>
                    <div className="mt-0.5 text-muted-foreground">{office.parking}</div>
                  </div>
                  <div>
                    <div className="text-overline">Map</div>
                    <a
                      href={office.mapLink}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 font-medium text-primary hover:underline"
                    >
                      Open map link <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      ) : null}

      {/* ---- Contract terms (read only) ---- */}
      {tab === "contract" ? (
        <div className="max-w-3xl space-y-4">
          <Notice tone="locked">
            Contract terms are set by Superfine Kitchen and are <strong>read-only</strong>. Contact your
            SFK account manager to make changes.
          </Notice>
          <Card>
            <CardHeader>
              <CardTitle>Contract Terms</CardTitle>
              <span className="inline-flex items-center gap-1 text-2xs text-muted-foreground">
                <Lock className="size-3" /> Contract-locked
              </span>
            </CardHeader>
            <CardBody className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Term label="Contract Tier" value={company.contractTier} />
              <Term label="Pricing Tier" value={company.pricingTier} />
              <Term label="Contract Start" value={company.contractStart} />
              <Term label="Renewal Date" value={company.contractRenewal} />
              <Term label="Subsidy / Employee / Day" value={`$${company.subsidyPerDay.toFixed(2)}`} />
              <Term label="Meal Allowance" value={company.mealAllowance} />
              <Term label="Utensils Policy" value={company.utensilsPolicy} />
              <Term label="Utensils Price" value={company.utensilPrice} />
            </CardBody>
          </Card>
        </div>
      ) : null}

      {/* ---- Permissions ---- */}
      {tab === "permissions" ? (
        <div className="max-w-3xl space-y-4">
          <Notice tone="info">
            These are company-wide defaults set when your meal program was created. Some permissions can be
            granted to individual employees — others are managed by SFK.
          </Notice>
          <Card>
            <CardHeader>
              <CardTitle>Company Permissions</CardTitle>
            </CardHeader>
            <CardBody className="py-1">
              <PermissionRow
                icon={<ShieldCheck className="size-4 text-primary" />}
                title="Pay later (bill the company)"
                desc="Orders are billed to the company rather than charged to an employee card. Default for the program."
                defaultOn
              />
              <PermissionRow
                title="Place orders outside the delivery window"
                desc="Allow late / off-window orders. May be charged a fee set by SFK per your contract."
                defaultOn={false}
              />
              <PermissionRow
                title="Let employees be granted pay-later"
                desc="Allow this permission to be extended to individual corporate employees."
                defaultOn
              />
            </CardBody>
          </Card>
          <Notice tone="locked">
            Pay-later for a specific person is granted by SFK per individual.{" "}
            <Link href="/employees/permissions" className="font-semibold underline underline-offset-2">
              View who holds pay-later →
            </Link>
          </Notice>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Bell className="size-4 text-primary" /> Notification Preferences
              </CardTitle>
              <Button asChild size="sm" variant="ghost">
                <Link href="/notifications">Manage</Link>
              </Button>
            </CardHeader>
            <CardBody className="text-[13px] text-muted-foreground">
              Choose what you&apos;re alerted about and whether it arrives by email or text in the
              Notifications area.
            </CardBody>
          </Card>
        </div>
      ) : null}
    </div>
  );
}

function Term({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-muted/40 p-3">
      <div className="text-overline">{label}</div>
      <div className="mt-1 text-[13px] font-medium">{value}</div>
    </div>
  );
}

function PermissionRow({
  icon,
  title,
  desc,
  defaultOn,
}: {
  icon?: React.ReactNode;
  title: string;
  desc: string;
  defaultOn: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-0">
      <div className="flex items-start gap-2">
        {icon ? <span className="mt-0.5">{icon}</span> : null}
        <div>
          <div className="text-[13px] font-medium">{title}</div>
          <div className="text-xs text-muted-foreground">{desc}</div>
        </div>
      </div>
      <ToggleSwitch defaultChecked={defaultOn} aria-label={`Toggle ${title}`} />
    </div>
  );
}
