"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, LogOut, User, Bell, ChevronDown } from "lucide-react";
import { NAV_ITEMS, isActive } from "@/lib/nav";
import { company } from "@/data/company";
import { Avatar } from "@/components/ui/avatar";
import { useUiStore } from "@/store/use-ui-store";
import { confirm } from "@/store/use-confirm-store";
import { cn } from "@/lib/utils";

const TITLE_OVERRIDES: Record<string, string> = {
  "/orders/new": "Place Large Order",
  "/employees/add": "Add Employee",
  "/employees/ooo": "Mark Out of Office",
  "/account": "Account & Profile",
};

function deriveTitle(pathname: string) {
  if (TITLE_OVERRIDES[pathname]) return TITLE_OVERRIDES[pathname];
  if (pathname.startsWith("/employees/")) return "Employee Detail";
  const match = NAV_ITEMS.find((item) => isActive(pathname, item));
  return match?.label ?? "Dashboard";
}

/** Sticky top bar: mobile menu trigger, page title, and the profile menu. */
function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const toggleMobileNav = useUiStore((s) => s.toggleMobileNav);
  const title = deriveTitle(pathname);

  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  // Close the dropdown on outside click or Escape.
  React.useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Close the menu whenever the route changes.
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  async function handleLogout() {
    setOpen(false);
    const ok = await confirm({
      title: "Log out of Neptune Corp?",
      description: "You'll need to sign in again with your company email to manage the meal program.",
      confirmLabel: "Log out",
    });
    if (ok) router.push("/login");
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/85 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleMobileNav}
          aria-label="Open navigation"
          className="-ml-1 rounded-full border border-border bg-card p-2 text-foreground hover:bg-muted lg:hidden"
        >
          <Menu className="size-5" />
        </button>
        <h1 className="font-display text-lg font-semibold tracking-tight">{title}</h1>
      </div>

      <div ref={menuRef} className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="Account menu"
          className="flex items-center gap-2.5 rounded-full border border-border bg-card py-1 pl-1 pr-2.5 text-foreground transition-colors hover:bg-muted"
        >
          <Avatar name={company.adminName} className="bg-yellow text-teal-deep" />
          <span className="hidden text-left leading-tight sm:block">
            <span className="block text-[13px] font-semibold">{company.adminName}</span>
            <span className="block text-2xs text-muted-foreground">{company.adminEmail}</span>
          </span>
          <ChevronDown
            className={cn(
              "size-4 text-muted-foreground transition-transform",
              open && "rotate-180",
            )}
          />
        </button>

        {open ? (
          <div
            role="menu"
            className="absolute right-0 top-full z-40 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-card py-1 shadow-lg"
          >
            <div className="border-b border-border px-4 py-2.5 sm:hidden">
              <span className="block text-[13px] font-semibold">{company.adminName}</span>
              <span className="block text-2xs text-muted-foreground">{company.adminEmail}</span>
            </div>
            <Link
              href="/account"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
            >
              <User className="size-4 text-muted-foreground" />
              Profile
            </Link>
            <Link
              href="/notifications"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
            >
              <Bell className="size-4 text-muted-foreground" />
              Notifications
            </Link>
            <div className="my-1 border-t border-border" />
            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-danger transition-colors hover:bg-muted"
            >
              <LogOut className="size-4" />
              Logout
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
}

export { Topbar };
