import type { Metadata } from "next";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { SpendReportView } from "@/features/spend/spend-report-view";

export const metadata: Metadata = { title: "Spend Report — Superfine Kitchen" };

export default function SpendPage() {
  return (
    <>
      <PageHeader
        title="Spend Report"
        description="Track spend by employee, location, and date range across all orders"
        actions={
          <Button variant="outline" size="sm">
            <Download className="size-4" /> Download CSV
          </Button>
        }
      />
      <SpendReportView />
    </>
  );
}
