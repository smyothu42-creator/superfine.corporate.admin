"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardHeader, CardTitle, CardBody } from "@/components/ui/card";
import { Input, Textarea, Label, Field } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Notice } from "@/components/ui/notice";
import { Button } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { toast } from "@/store/use-toast-store";
import { company } from "@/data/company";

const DIETARY = ["Vegan", "Vegetarian", "Halal", "Gluten-Free", "Nut-Free"];
const MODE_TABS = [
  { id: "single", label: "Single Employee" },
  { id: "bulk", label: "Bulk Import" },
];

export function AddEmployeeForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = React.useState(params.get("mode") === "bulk" ? "bulk" : "single");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = (new FormData(event.currentTarget).get("name") as string) || "The employee";
    // Prototype: persistence is mocked — return to the roster after "sending invite".
    toast.success("Invitation sent", `${name} will get an email to set up their account.`);
    router.push("/employees");
  }

  function handleBulkSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = (new FormData(event.currentTarget).get("bulk") as string) || "";
    const count = raw.split("\n").map((l) => l.trim()).filter(Boolean).length;
    toast.success(
      `${count || "All"} invitations queued`,
      "Each new employee will get an email to set up their account.",
    );
    router.push("/employees");
  }

  return (
    <div className="max-w-3xl space-y-5">
      <Breadcrumb items={[{ label: "Employees", href: "/employees" }, { label: "Add Employee" }]} />

      <Tabs tabs={MODE_TABS} value={mode} onValueChange={setMode} />

      {mode === "bulk" ? (
        <Card>
          <CardHeader>
            <CardTitle>Bulk Import Employees</CardTitle>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleBulkSubmit} className="space-y-4">
              <Field>
                <Label htmlFor="bulk">Paste rows — one per line: Name, Email, Role</Label>
                <Textarea
                  id="bulk"
                  name="bulk"
                  rows={8}
                  className="min-h-[160px] font-mono text-xs"
                  placeholder={"Jamie Fox, jfox@neptunecorp.com, Engineer\nRiya Shah, rshah@neptunecorp.com, Designer"}
                />
              </Field>
              <Notice tone="info">
                Employees can also self-join automatically when they sign up with your{" "}
                <strong>@neptunecorp.com</strong> company email domain. Invitations are emailed on import;{" "}
                <strong>pay-later permission</strong> must be requested from SFK separately.
              </Notice>
              <div className="flex justify-end gap-2">
                <Button asChild variant="outline" type="button">
                  <Link href="/employees">Cancel</Link>
                </Button>
                <Button type="submit" variant="brand">
                  Import &amp; Send Invites
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>
      ) : (
      <Card>
        <CardHeader>
          <CardTitle>Add New Employee</CardTitle>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field>
                <Label htmlFor="name">
                  Full Name <span className="text-danger" aria-hidden>*</span>
                </Label>
                <Input id="name" name="name" placeholder="First Last" required autoFocus />
              </Field>
              <Field>
                <Label htmlFor="email">
                  Company Email <span className="text-danger" aria-hidden>*</span>
                </Label>
                <Input id="email" name="email" type="email" placeholder="employee@neptunecorp.com" required />
              </Field>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field>
                <Label htmlFor="role">Role / Title</Label>
                <Input id="role" placeholder="e.g. Engineer" />
              </Field>
              <Field>
                <Label htmlFor="location">Location</Label>
                <Select id="location">
                  {company.deliveryLocations.map((loc) => (
                    <option key={loc}>{loc}</option>
                  ))}
                </Select>
              </Field>
            </div>

            <Field>
              <Label>Dietary Restrictions (optional)</Label>
              <div className="flex flex-wrap gap-3 pt-1">
                {DIETARY.map((d) => (
                  <Checkbox key={d} label={d} name="dietary" value={d} />
                ))}
              </div>
            </Field>

            <Notice tone="info">
              The employee will receive an email invitation to create their account.{" "}
              <strong>Pay-later permission</strong> must be requested from SFK separately.
            </Notice>

            <div className="flex justify-end gap-2 pt-1">
              <Button asChild variant="outline" type="button">
                <Link href="/employees">Cancel</Link>
              </Button>
              <Button type="submit" variant="brand">
                Add Employee &amp; Send Invite
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
      )}
    </div>
  );
}
