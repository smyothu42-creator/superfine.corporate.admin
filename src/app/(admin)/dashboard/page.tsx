import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { DashboardView } from "@/features/dashboard/dashboard-view";
import { company } from "@/data/company";

export const metadata: Metadata = { title: "Dashboard — Superfine Kitchen" };

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description={`${company.name} meal program · ${company.location}`}
      />
      <DashboardView />
    </>
  );
}
