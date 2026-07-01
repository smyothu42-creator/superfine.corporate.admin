"use client";

import * as React from "react";
import { Lock } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Notice } from "@/components/ui/notice";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FilterBar } from "@/components/ui/filter-bar";
import { ToggleSwitch } from "@/components/ui/toggle-switch";
import { MenuItemCard } from "@/components/restaurant-card";
import { menu, menuCategories, dietaryFilters } from "@/data/menu";
import { company } from "@/data/company";

function PolicyCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-border p-3 sm:border-b-0 sm:border-r sm:last:border-r-0">
      <div className="text-overline">{label}</div>
      <div className="mt-1 text-[13px] font-medium">{value}</div>
    </div>
  );
}

export function MealProgramView() {
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const [diet, setDiet] = React.useState("all");
  const [menuActive, setMenuActive] = React.useState(true);
  const [categoryOff, setCategoryOff] = React.useState<Record<string, boolean>>({});

  function toggleCategory(cat: string) {
    setCategoryOff((prev) => ({ ...prev, [cat]: !prev[cat] }));
  }

  const filtered = menu.filter((item) => {
    const q = search.trim().toLowerCase();
    const matchesSearch = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
    const matchesCategory = category === "all" || item.category === category;
    const matchesDiet = diet === "all" || (item.tags as string[]).some((t) => t.includes(diet));
    return matchesSearch && matchesCategory && matchesDiet;
  });

  const grouped = menuCategories
    .map((cat) => ({ category: cat, items: filtered.filter((i) => i.category === cat) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="space-y-5">
      <Notice tone="locked">
        Meal program policy is set by Superfine Kitchen. Settings below are{" "}
        <strong>read-only</strong> — contact your SFK account manager to make changes.
      </Notice>

      {/* Read-only contract policy */}
      <Card>
        <CardHeader>
          <CardTitle>Program Policy</CardTitle>
          <span className="inline-flex items-center gap-1 text-2xs text-muted-foreground">
            <Lock className="size-3" /> Contract-locked
          </span>
        </CardHeader>
        <div className="grid grid-cols-1 sm:grid-cols-4">
          <PolicyCell label="Subsidy / Employee / Day" value={`$${company.subsidyPerDay.toFixed(2)}`} />
          <PolicyCell label="Meal Allowance" value={company.mealAllowance} />
          <PolicyCell label="Individual Cut-off" value={company.individualCutoff} />
          <PolicyCell label="Family Style Cut-off" value={company.familyCutoff} />
        </div>
        <div className="grid grid-cols-1 border-t border-border sm:grid-cols-4">
          <PolicyCell label="Delivery Window" value={company.deliveryWindow} />
          <PolicyCell label="Delivery Locations" value={company.deliveryLocations.join(" · ")} />
          <PolicyCell label="Utensils Policy" value={company.utensilsPolicy} />
          <PolicyCell label="Pricing Tier" value={company.pricingTier} />
        </div>
      </Card>

      {/* Menu management */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight">Menu</h2>
          <p className="text-xs text-muted-foreground">
            Turn the whole menu — or a single category (e.g. snacks, beverages) — on or off.
          </p>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-[13px] font-medium">
          {menuActive ? "Menu Active" : "Menu Off"}
          <ToggleSwitch checked={menuActive} onCheckedChange={setMenuActive} aria-label="Toggle menu active" />
        </label>
      </div>

      {!menuActive ? (
        <Notice tone="warning">
          The menu is currently <strong>off</strong> — employees can&apos;t place new orders until you turn it
          back on.
        </Notice>
      ) : null}

      <FilterBar>
        <Input
          placeholder="Search items…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-56"
        />
        <Select value={category} onChange={(e) => setCategory(e.target.value)} className="sm:w-44">
          <option value="all">All Categories</option>
          {menuCategories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
        <Select value={diet} onChange={(e) => setDiet(e.target.value)} className="sm:w-40">
          <option value="all">All Dietary</option>
          {dietaryFilters.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </Select>
      </FilterBar>

      {grouped.length === 0 ? (
        <Card>
          <p className="p-8 text-center text-sm text-muted-foreground">No menu items match your filters.</p>
        </Card>
      ) : (
        grouped.map((group) => {
          const off = !menuActive || categoryOff[group.category];
          return (
            <Card key={group.category}>
              <CardHeader>
                <CardTitle>
                  {group.category}
                  {group.category === "Family Style" ? (
                    <span className="ml-2 text-2xs font-normal text-muted-foreground">72h cutoff</span>
                  ) : null}
                  {categoryOff[group.category] ? (
                    <span className="ml-2 text-2xs font-semibold uppercase tracking-wide text-warning">
                      Off
                    </span>
                  ) : null}
                </CardTitle>
                <label className="flex cursor-pointer items-center gap-2 text-2xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                  {categoryOff[group.category] ? "Off" : "On"}
                  <ToggleSwitch
                    checked={!categoryOff[group.category]}
                    onCheckedChange={() => toggleCategory(group.category)}
                    disabled={!menuActive}
                    aria-label={`Toggle ${group.category} category`}
                  />
                </label>
              </CardHeader>
              <div className="space-y-2 p-2">
                {group.items.map((item) => (
                  <MenuItemCard key={item.id} item={item} detailed disabled={off} />
                ))}
              </div>
            </Card>
          );
        })
      )}
    </div>
  );
}
