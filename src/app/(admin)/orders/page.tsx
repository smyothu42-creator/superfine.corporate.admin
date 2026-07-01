import type { Metadata } from "next";
import Link from "next/link";
import { Download, Flag } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { AllOrdersView } from "@/features/orders/all-orders-view";

export const metadata: Metadata = { title: "All Orders — Superfine Kitchen" };

export default function AllOrdersPage() {
  return (
    <>
      <PageHeader
        title="All Company Orders"
        description="Search every order across employees, locations, and dates"
        actions={
          <>
            <Button asChild variant="outline" size="sm">
              <Link href="/orders/flag">
                <Flag className="size-4" /> Flag an Issue
              </Link>
            </Button>
            <Button variant="outline" size="sm">
              <Download className="size-4" /> Export
            </Button>
          </>
        }
      />
      <AllOrdersView />
    </>
  );
}
